"""Builds data/ugc-stats.json from the YHWH ad ledger (latest snapshot per ad).

Run:  python scripts/build-ugc-data.py
Source: ~/goal-tracker/reports/daily/ad-ledger.json (updated by the daily UGC task).
Each portfolio clip maps to one or more ledger submission ids (prefixes are fine);
clips with several submissions get impression-weighted stats.
"""
import json
from pathlib import Path

LEDGER = Path.home() / "goal-tracker/reports/daily/ad-ledger.json"
OUT = Path(__file__).resolve().parent.parent / "data/ugc-stats.json"

CLIPS = {
    "yhwh-unboxing": ["c4f54156"],
    "yhwh-gift": ["04c4c4af"],
    "yhwh-church": ["ade1bd94"],
    "yhwh-buy-church": ["2ab1ddec"],
    "yhwh-rolex": ["d3c1fe0f"],
    "yhwh-reminder": ["8268223c"],
    "yhwh-not-a-watch": ["ac951e42"],
    "yhwh-silver-talk": ["1cd76752", "9c223afb"],
    "yhwh-gold-talk": ["bee84139", "083af71f"],
}


def latest(sub):
    snaps = sub.get("snapshots") or {}
    return snaps[sorted(snaps)[-1]] if snaps else None


def combine(snaps):
    imp = sum(s.get("impressions") or 0 for s in snaps)
    clicks = sum(s.get("linkClicks") or 0 for s in snaps)
    w = lambda k: sum((s.get(k) or 0) * (s.get("impressions") or 0) for s in snaps) / imp if imp else 0
    return {
        "impressions": int(imp),
        "hookRate": round(w("thumbstopRate"), 1),
        "watchPct": round(w("avgWatchPercent"), 1),
        "ctr": round(clicks / imp * 100, 2) if imp else 0,
        "clicks": int(clicks),
        "ads": len(snaps),
    }


def main():
    subs = json.loads(LEDGER.read_text(encoding="utf-8"))["submissions"]
    all_snaps = [s for s in (latest(v) for v in subs.values()) if s]
    clips = {}
    for clip, prefixes in CLIPS.items():
        snaps = [latest(v) for k, v in subs.items() if any(k.startswith(p) for p in prefixes)]
        snaps = [s for s in snaps if s]
        if len(snaps) != len(prefixes):
            raise SystemExit(f"{clip}: expected {len(prefixes)} ledger entries, found {len(snaps)}")
        clips[clip] = combine(snaps)
    total = combine(all_snaps)
    best = {
        "hookRate": max(s.get("thumbstopRate") or 0 for s in all_snaps if (s.get("impressions") or 0) >= 300),
        "watchPct": max(s.get("avgWatchPercent") or 0 for s in all_snaps if (s.get("impressions") or 0) >= 300),
        "ctr": max(s.get("linkCtr") or 0 for s in all_snaps if (s.get("impressions") or 0) >= 300),
    }
    by_angle = {}
    for v in subs.values():
        s = latest(v)
        if s:
            by_angle.setdefault(v.get("angle") or "other", []).append(s)
    angles = sorted(
        ({"angle": a, **combine(ss)} for a, ss in by_angle.items()),
        key=lambda r: r["impressions"], reverse=True,
    )
    snapshot_dates = sorted({d for v in subs.values() for d in (v.get("snapshots") or {})})
    OUT.write_text(json.dumps({
        "asOf": snapshot_dates[-1],
        "total": total,
        "bestAt300Impressions": best,
        "angles": angles,
        "clips": clips,
    }, indent=2) + "\n", encoding="utf-8")
    print(f"wrote {OUT} ({len(clips)} clips, {total['ads']} ads, {total['impressions']} impressions)")


if __name__ == "__main__":
    main()
