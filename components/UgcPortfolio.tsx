"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ugcClips, ugcStats, audience, instagram, sponsoredOffers, NEEDS, UGC_EMAIL, UGC_INSTAGRAM, type Need, type UgcClip, type UgcFormat } from "@/data/ugc";

const fmt = (n: number) => n.toLocaleString("en-US");
const total = ugcStats.total;
const asOf = new Date(ugcStats.asOf + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
const igAsOf = new Date(instagram.asOf + "T12:00:00").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
const FILTERS:("All" | UgcFormat)[] = ["All", "Talking", "Voiceover", "Lifestyle"];
const HERO_ID = "yhwh-gold-talk";

const ANGLE_LABELS: Record<string, string> = {
  meaning: "Meaning: “this isn’t a watch, it’s a reminder”",
  "builds churches": "Mission: “it helps build churches”",
  "looks expensive / not a Rolex": "Looks expensive: “is that a Rolex?”",
  gift: "Gift: “wives, this is the gift…”",
  "risk reversal": "Risk reversal: warranty and returns",
  "urgency/offer": "Offer: Black Friday sale",
};

const steps = [
  { t: "Research", d: "I pull your live ads and your competitors' best ones before writing a word." },
  { t: "Scripts", d: "Each video gets 2 to 3 hooks, written from what's already working in your niche." },
  { t: "Film and edit", d: "Shot in natural light, captions burned in, sized for Reels, TikTok and Meta ads." },
  { t: "Re-cut from data", d: "Send me the ad numbers. I find where viewers drop off and cut new versions." },
];

// The page has two tabs: UGC (videos for the brand's own ads) and Sponsorships (posts on Mitch's pages).
type Mode = "ugc" | "sponsored";
const TABS: { id: Mode; label: string }[] = [
  { id: "ugc", label: "UGC" },
  { id: "sponsored", label: "Sponsorships" },
];
const SPONSORED_NEED: Need = "A sponsored post on your page";

const sponsoredFaqs = [
  { q: "What does it cost?", a: "Rates depend on the placement and how long it stays up. Fill in the form or DM me and I'll send a quote, usually the same day." },
  { q: "Want videos for your own ads instead?", a: "That's UGC. Switch to the UGC tab at the top to see the ads I've made and their stats." },
];

const faqs = [
  { q: "What does it cost?", a: "Rates depend on how many videos you need and how you'll use them (organic, paid ads, whitelisting). Fill in the form or DM me and I'll send a quote, usually the same day." },
  { q: "Can you run as paid ads or from your handle?", a: "Yes. Paid-ad usage is quoted by length, usually 30, 60 or 90 days. Whitelisting and Spark codes are available too." },
  { q: "How fast is turnaround?", a: "Usually 5 to 7 days after the product arrives. Rush is possible." },
  { q: "Do you run dedicated accounts for apps?", a: "Yes. I can run a dedicated TikTok or Instagram account for your app (Canvas UGC) with 1 to 2 posts a day." },
  { q: "Where do the stats come from?", a: `Meta ad reports through Trybe for ${total.ads} YHWH Timepieces ads, as of ${asOf}. “Watched” is the average share of each video people viewed. The Instagram numbers come from Instagram's own insights for my last 90 days.` },
];

function Retention({ watch, played }: { watch: number; played?: number }) {
  return (
    <div className="ugc-ret" role="img" aria-label={`Viewers watched ${watch}% of this video on average`}>
      <div className="ugc-ret-fill" style={{ width: `${played ?? 0}%` }} />
      <div className="ugc-ret-tick" style={{ left: `${watch}%` }} />
    </div>
  );
}

function ClipCard({ clip, playingId, onPlay }: { clip: UgcClip; playingId: string | null; onPlay: React.Dispatch<React.SetStateAction<string | null>> }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [played, setPlayed] = useState(0);
  const s = ugcStats.clips[clip.id];
  const playing = playingId === clip.id;

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (playing) {
      v.pause();
      onPlay(null);
      return;
    }
    document.querySelectorAll<HTMLVideoElement>("video[data-ugc]").forEach((o) => o !== v && o.pause());
    v.muted = false;
    v.play().catch(() => {});
    onPlay(clip.id);
  };

  return (
    <article className="flex flex-col h-full rounded-[20px] overflow-hidden" style={{ background: "var(--u-card)" }}>
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? "Pause" : "Play"} video: ${clip.title}`}
        className="relative block w-full"
        style={{ aspectRatio: "9 / 16", background: "var(--u-night)" }}
      >
        <video
          ref={ref}
          data-ugc
          src={`/ugc/videos/${clip.id}.mp4`}
          poster={`/ugc/posters/${clip.id}.jpg`}
          preload="none"
          playsInline
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration) setPlayed((v.currentTime / v.duration) * 100);
          }}
          onEnded={() => onPlay(null)}
          onPause={() => onPlay((cur) => (cur === clip.id ? null : cur))}
          className="absolute inset-0 w-full h-full object-cover"
        />
        {!playing && (
          <span className="absolute inset-0 flex items-end justify-start p-3">
            <span className="flex items-center gap-2 rounded-full pl-2 pr-3 py-1.5 text-sm font-semibold" style={{ background: "rgba(255,255,255,0.94)", color: "var(--u-ink)" }}>
              <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor" /></svg>
              Play with sound
            </span>
          </span>
        )}
      </button>
      <div className="p-4 flex flex-col gap-3 flex-1">
        {s ? (
          <div>
            <Retention watch={s.watchPct} played={played} />
            <p className="text-sm mt-2" style={{ color: "var(--u-muted)" }}>
              Viewers watched <strong style={{ color: "var(--u-ink)" }}>{s.watchPct}%</strong> on average
            </p>
          </div>
        ) : (
          <p className="text-sm" style={{ color: "var(--u-muted)" }}>No ad data shared for this one</p>
        )}
        <h3 className="font-semibold leading-snug" style={{ fontSize: "1.02rem" }}>&ldquo;{clip.title}&rdquo;</h3>
        <p className="text-sm leading-relaxed" style={{ color: "var(--u-muted)" }}>{clip.why}</p>
        <p className="text-sm mt-auto pt-2" style={{ color: "var(--u-muted)", borderTop: "1px solid var(--u-line)" }}>
          {clip.brand}, {clip.format.toLowerCase()}, {clip.angle} angle
          {s && <> <br />{fmt(s.impressions)} impressions, {s.ctr}% click-through</>}
        </p>
      </div>
    </article>
  );
}

// A labelled horizontal bar for audience shares, drawn on the same track as the retention bars.
function Share({ label, pct }: { label: string; pct: number }) {
  return (
    <li className="grid grid-cols-[7.5rem_1fr_3rem] items-center gap-3 text-sm">
      <span>{label}</span>
      <span className="ugc-ret" style={{ height: 8 }} aria-hidden>
        <span className="ugc-ret-fill" style={{ width: `${pct}%` }} />
      </span>
      <span className="text-right font-semibold">{pct}%</span>
    </li>
  );
}

function Split({ platform, men, women }: { platform: string; men: number; women?: number }) {
  const w = women ?? Math.round((100 - men) * 10) / 10;
  const rest = Math.max(0, Math.round((100 - men - w) * 10) / 10);
  return (
    <li>
      <div className="flex justify-between text-sm mb-2">
        <span className="font-semibold">{platform}</span>
        <span style={{ color: "var(--u-muted)" }}>{men}% men, {w}% women{rest > 0 ? `, ${rest}% not listed` : ""}</span>
      </div>
      <div className="flex h-2 rounded-full overflow-hidden" style={{ background: "var(--u-line)" }} aria-hidden>
        <span style={{ width: `${men}%`, background: "var(--u-cobalt)" }} />
        <span style={{ width: `${w}%`, background: "var(--u-sun)" }} />
      </div>
    </li>
  );
}

// Defined outside QuoteForm so inputs keep focus between renders.
function L({ children, wide }: { children: React.ReactNode; wide?: boolean }) {
  return <label className={`block ${wide ? "sm:col-span-2" : ""}`}>{children}</label>;
}
function T({ children }: { children: React.ReactNode }) {
  return <span className="block text-sm font-semibold mb-1.5">{children}</span>;
}

function QuoteForm({ need, setNeed }: { need: Need; setNeed: (n: Need) => void }) {
  const [f, setF] = useState({
    name: "", email: "", brand: "", site: "", product: "", videos: "1",
    usage: "Organic only", duration: "Not sure yet", whitelisting: "Not sure yet",
    deadline: "", budget: "Not sure yet", notes: "",
  });
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const paid = f.usage !== "Organic only";
  const href = useMemo(() => {
    const body = [
      `Looking for: ${need}`, `Name: ${f.name}`, `Email: ${f.email}`, `Brand: ${f.brand}`, `Website: ${f.site}`, `Product: ${f.product}`,
      `Number of videos: ${f.videos}`, `Usage: ${f.usage}${paid ? ` (${f.duration})` : ""}`, `Whitelisting: ${f.whitelisting}`,
      `Deadline: ${f.deadline || "Flexible"}`, `Budget range: ${f.budget}`, "", f.notes,
    ].join("\n");
    return `mailto:${UGC_EMAIL}?subject=${encodeURIComponent(`${need === "A sponsored post on your page" ? "Sponsored post" : "UGC"} quote request: ${f.brand || "new brand"}`)}&body=${encodeURIComponent(body)}`;
  }, [f, paid, need]);

  return (
    <form onSubmit={(e) => { e.preventDefault(); window.location.href = href; }} className="grid sm:grid-cols-2 gap-4">
      <L wide><T>What do you need?</T>
        <select className="ugc-input" value={need} onChange={(e) => setNeed(e.target.value as Need)}>
          {NEEDS.map((n) => <option key={n}>{n}</option>)}
        </select></L>
      <L><T>Your name</T><input required className="ugc-input" value={f.name} onChange={set("name")} autoComplete="name" /></L>
      <L><T>Your email</T><input required type="email" className="ugc-input" value={f.email} onChange={set("email")} autoComplete="email" /></L>
      <L><T>Brand</T><input required className="ugc-input" value={f.brand} onChange={set("brand")} autoComplete="organization" /></L>
      <L><T>Website</T><input type="url" placeholder="https://" className="ugc-input" value={f.site} onChange={set("site")} /></L>
      <L wide><T>Product</T><input placeholder="What should the videos feature?" className="ugc-input" value={f.product} onChange={set("product")} /></L>
      <L><T>Number of videos</T>
        <select className="ugc-input" value={f.videos} onChange={set("videos")}>
          <option>1</option><option>2 to 3</option><option>4 to 10</option><option>10+ a month</option><option>Dedicated app account</option>
        </select></L>
      <L><T>Usage</T>
        <select className="ugc-input" value={f.usage} onChange={set("usage")}>
          <option>Organic only</option><option>Paid ads</option><option>Not sure yet</option>
        </select></L>
      {paid && (
        <L><T>How long will the ads run?</T>
          <select className="ugc-input" value={f.duration} onChange={set("duration")}>
            <option>30 days</option><option>60 days</option><option>90 days</option><option>6 months+</option><option>Not sure yet</option>
          </select></L>
      )}
      <L><T>Whitelisting?</T>
        <select className="ugc-input" value={f.whitelisting} onChange={set("whitelisting")}>
          <option>No</option><option>Yes, ads from my handle</option><option>Not sure yet</option>
        </select></L>
      <L><T>Deadline</T><input type="date" className="ugc-input" value={f.deadline} onChange={set("deadline")} /></L>
      <L><T>Budget range</T>
        <select className="ugc-input" value={f.budget} onChange={set("budget")}>
          <option>Under $500</option><option>$500 to $1,500</option><option>$1,500 to $5,000</option><option>$5,000+</option><option>Not sure yet</option>
        </select></L>
      <L wide><T>Anything else</T><textarea rows={3} className="ugc-input" value={f.notes} onChange={set("notes")} /></L>
      <div className="sm:col-span-2 flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
        <button type="submit" className="ugc-btn ugc-btn-solid">Request a quote</button>
        <span className="text-sm" style={{ color: "var(--u-muted)" }}>Opens your email app with this filled in.</span>
      </div>
    </form>
  );
}

export default function UgcPortfolio() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [heroPlayed, setHeroPlayed] = useState(0);
  const [need, setNeed] = useState<Need>(NEEDS[0]);
  const [mode, setMode] = useState<Mode>("ugc");
  const clips = filter === "All" ? ugcClips : ugcClips.filter((c) => c.format === filter);

  // /ugc#sponsored (and the old /partnerships redirect) opens the Sponsorships tab.
  useEffect(() => {
    // Only "#sponsored" picks a tab; in-page anchors like #quote leave the current tab alone.
    const sync = () => {
      if (window.location.hash !== "#sponsored") return;
      setMode("sponsored");
      setNeed(SPONSORED_NEED);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const switchTo = (m: Mode) => {
    if (m === mode) return;
    setMode(m);
    setNeed(m === "sponsored" ? SPONSORED_NEED : NEEDS[0]);
    document.querySelectorAll<HTMLVideoElement>("video[data-ugc]").forEach((v) => v.pause());
    history.replaceState(null, "", m === "sponsored" ? "#sponsored" : window.location.pathname);
    window.scrollTo({ top: 0 });
  };

  const brands = (
    <section aria-label="Brands I've made content for" className="ugc-wrap pb-16 md:pb-20">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-6" style={{ borderTop: "1px solid var(--u-line)" }}>
        <span className="text-sm" style={{ color: "var(--u-muted)" }}>Content for</span>
        <span className="font-bold tracking-tight">YHWH Timepieces</span>
        {[
          { name: "OLOV", logo: "/logos/olov-trimmer.jpg" },
          { name: "Based Bodyworks", logo: "/logos/based-bodyworks.jpg" },
          { name: "Crispy Halal", logo: "/logos/crispy-halal.png" },
        ].map((b) => (
          <span key={b.name} className="flex items-center gap-2.5 font-bold tracking-tight">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={b.logo} alt="" width={32} height={32} className="rounded-full object-cover" style={{ width: 32, height: 32 }} />
            {b.name}
          </span>
        ))}
      </div>
    </section>
  );
  const hero = ugcStats.clips[HERO_ID];
  const unboxing = ugcStats.clips["yhwh-unboxing"];
  const angles = ugcStats.angles.filter((a) => a.impressions >= 250 && ANGLE_LABELS[a.angle]).sort((a, b) => b.watchPct - a.watchPct);

  return (
    <div className="ugc-page">
      {/* Way back to the main site. Always shown, since brands often land here from a direct link. */}
      <nav aria-label="Site" className="ugc-wrap" style={{ paddingTop: "1rem" }}>
        <a href="/" className="ugc-btn ugc-btn-ghost ugc-back">
          <span aria-hidden="true">&larr;</span> Back to main website
        </a>
      </nav>

      {/* Header */}
      <header className="ugc-wrap flex flex-wrap items-center justify-between gap-x-4 gap-y-3 pt-5 pb-8 sm:py-5">
        <span className="order-1 font-bold text-lg tracking-tight">Isaiah Nguaiko <span style={{ color: "var(--u-muted)", fontWeight: 500 }}>Portfolio</span></span>
        <div role="tablist" aria-label="What are you reaching out for?" className="ugc-tabs order-3 w-full justify-center sm:order-2 sm:w-auto">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={mode === t.id}
              aria-controls={`panel-${t.id}`}
              tabIndex={mode === t.id ? 0 : -1}
              onClick={() => switchTo(t.id)}
              onKeyDown={(e) => {
                if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
                e.preventDefault();
                const next = TABS[(TABS.findIndex((x) => x.id === mode) + 1) % TABS.length].id;
                switchTo(next);
                document.getElementById(`tab-${next}`)?.focus();
              }}
              className="ugc-tab flex-1 sm:flex-none"
            >
              {t.label}
            </button>
          ))}
        </div>
        <a href="#quote" className="order-2 sm:order-3 ugc-btn ugc-btn-solid" style={{ minHeight: 44, padding: "0 1.1rem", fontSize: ".95rem" }}>Get a quote</a>
      </header>

      {mode === "ugc" ? (
      <div id="panel-ugc" role="tabpanel" aria-labelledby="tab-ugc">
      {/* Hero */}
      <section id="top" className="ugc-wrap grid md:grid-cols-[1.25fr_1fr] gap-10 md:gap-16 items-center pt-6 pb-16 md:pt-12 md:pb-24">
        <div>
          <h1 className="font-extrabold tracking-tight" style={{ fontSize: "clamp(2.5rem, 7vw, 4.75rem)", lineHeight: 0.98, letterSpacing: "-0.03em" }}>
            UGC ads people keep watching.
          </h1>
          <p className="mt-6 text-lg leading-relaxed max-w-[34rem]" style={{ color: "var(--u-muted)" }}>
            I&rsquo;m a 21-year-old male creator. I&rsquo;ve made {total.ads} paid ads for YHWH Timepieces, and viewers watched {total.watchPct}% of each one on average.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <a href="#quote" className="ugc-btn ugc-btn-solid">Get a quote</a>
            <a href="#work" className="ugc-btn ugc-btn-ghost">Watch the work</a>
          </div>
          <p className="mt-8 text-sm leading-relaxed" style={{ color: "var(--u-muted)" }}>
            My own pages are where I test hooks. My last {instagram.reels} Instagram reels reached {fmt(instagram.avgReach)} accounts each on average, with {instagram.engagement}% engagement, and the top one hit {instagram.topReelViews} views. One TikTok reached 4.2M.{" "}
            <a href="#sponsored" onClick={(e) => { e.preventDefault(); switchTo("sponsored"); }} className="underline">See my page stats</a> (last 90 days, as of {igAsOf}).
          </p>
        </div>

        <figure className="w-full max-w-[20rem] justify-self-center md:justify-self-end">
          <div className="rounded-[34px] p-2.5" style={{ background: "var(--u-ink)" }}>
            <div className="relative rounded-[26px] overflow-hidden" style={{ aspectRatio: "9 / 16", background: "var(--u-night)" }}>
              <video
                src={`/ugc/videos/${HERO_ID}.mp4`}
                poster={`/ugc/posters/${HERO_ID}.jpg`}
                autoPlay muted loop playsInline preload="metadata"
                onTimeUpdate={(e) => {
                  const v = e.currentTarget;
                  if (v.duration) setHeroPlayed((v.currentTime / v.duration) * 100);
                }}
                aria-label="Talking-head ad for YHWH Timepieces, playing without sound"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
          <figcaption className="mt-5">
            <Retention watch={hero.watchPct} played={heroPlayed} />
            <div className="flex justify-between gap-3 mt-2 text-sm" style={{ color: "var(--u-muted)" }}>
              <span>Average viewer stayed to the yellow mark</span>
              <strong style={{ color: "var(--u-ink)" }}>{hero.watchPct}%</strong>
            </div>
          </figcaption>
        </figure>
      </section>

      {brands}

      {/* Work */}
      <section id="work" className="scroll-mt-4 pb-20 md:pb-28">
        <div className="ugc-wrap">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">
            <div className="max-w-[36rem]">
              <h2 className="font-bold tracking-tight" style={{ fontSize: "clamp(1.9rem, 4.5vw, 3rem)", lineHeight: 1.05 }}>The work</h2>
              <p className="mt-3 leading-relaxed" style={{ color: "var(--u-muted)" }}>
                Every YHWH video here ran as a paid Meta ad. The bar under each one fills as it plays, and the yellow mark is where the average viewer stopped watching.
              </p>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter videos by format">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={filter === f}
                  className="rounded-full px-4 min-h-[40px] text-sm font-semibold transition-colors"
                  style={filter === f
                    ? { background: "var(--u-ink)", color: "#fff", border: "2px solid var(--u-ink)" }
                    : { background: "transparent", color: "var(--u-ink)", border: "2px solid var(--u-line)" }}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 min-[440px]:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {clips.map((c) => <ClipCard key={c.id} clip={c} playingId={playingId} onPlay={setPlayingId} />)}
          </div>
        </div>
      </section>

      {/* Case study */}
      <section className="py-20 md:py-28" style={{ background: "var(--u-ink)", color: "#fff" }}>
        <div className="ugc-wrap grid md:grid-cols-2 gap-12 md:gap-16">
          <div>
            <h2 className="font-bold tracking-tight" style={{ fontSize: "clamp(1.9rem, 4.5vw, 3rem)", lineHeight: 1.05 }}>What 47 ads for one brand taught me</h2>
            <div className="mt-6 space-y-4 leading-relaxed max-w-[34rem]" style={{ color: "rgba(255,255,255,0.75)", fontSize: "1.05rem" }}>
              <p>YHWH Timepieces sells watches with a Bible verse engraved on the dial. In November I wrote, filmed and edited {total.ads} ads for them, testing six angles with several hooks each.</p>
              <p>My first one, a silent unboxing, reached {fmt(unboxing.impressions)} impressions and held {unboxing.watchPct}% average watched. YHWH&rsquo;s top 24 creator ads on Trybe sit at 50 to 61%.</p>
              <p>Each day I pulled the numbers, found the line where viewers dropped off, and cut new versions. That&rsquo;s the part brands usually have to do themselves.</p>
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-6">Average watched, by angle</h3>
            <ul className="space-y-5">
              {angles.map((a) => (
                <li key={a.angle}>
                  <div className="flex justify-between gap-4 text-sm mb-2">
                    <span>{ANGLE_LABELS[a.angle]}</span>
                    <strong>{a.watchPct}%</strong>
                  </div>
                  <div className="ugc-ret" style={{ background: "rgba(255,255,255,0.15)" }}>
                    <div className="ugc-ret-fill" style={{ width: `${a.watchPct}%`, background: "var(--u-sun)" }} />
                  </div>
                  <div className="text-xs mt-1.5" style={{ color: "rgba(255,255,255,0.55)" }}>
                    {a.ads} {a.ads === 1 ? "ad" : "ads"}, {fmt(a.impressions)} impressions, {a.ctr}% click-through
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Process + app accounts */}
      <section className="ugc-wrap py-20 md:py-28">
        <h2 className="font-bold tracking-tight max-w-[36rem]" style={{ fontSize: "clamp(1.9rem, 4.5vw, 3rem)", lineHeight: 1.05 }}>How a batch gets made</h2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {steps.map((s, i) => (
            <li key={s.t} className="rounded-[20px] p-6" style={{ background: "var(--u-card)" }}>
              <span className="block font-extrabold" style={{ color: "var(--u-cobalt)", fontSize: "1.6rem", lineHeight: 1 }}>{i + 1}</span>
              <span className="block font-semibold mt-3">{s.t}</span>
              <span className="block text-sm leading-relaxed mt-2" style={{ color: "var(--u-muted)" }}>{s.d}</span>
            </li>
          ))}
        </ol>
        <div className="mt-6 rounded-[20px] p-6 md:p-8 grid md:grid-cols-[1fr_auto] gap-5 items-center" style={{ border: "2px solid var(--u-ink)" }}>
          <div>
            <h3 className="font-bold text-xl">Have an app? I&rsquo;ll run its account.</h3>
            <p className="mt-2 leading-relaxed max-w-[40rem]" style={{ color: "var(--u-muted)" }}>
              A dedicated TikTok or Instagram account for your app, with 1 to 2 posts a day in my niche: making friends, college life and the gym.
            </p>
          </div>
          <a href="#quote" onClick={() => setNeed("An app account")} className="ugc-btn ugc-btn-ghost">Ask about app accounts</a>
        </div>
      </section>

      </div>
      ) : (
      <div id="panel-sponsored" role="tabpanel" aria-labelledby="tab-sponsored">
      {/* Sponsored posts on Mitch's own pages (the old media kit) */}
      <section id="sponsored" className="scroll-mt-4 pt-6 pb-16 md:pt-12 md:pb-24">
        <div className="ugc-wrap grid lg:grid-cols-[1fr_1.05fr] gap-x-16 gap-y-10">
          <div>
            <h1 className="font-extrabold tracking-tight max-w-[34rem]" style={{ fontSize: "clamp(2.3rem, 6vw, 4rem)", lineHeight: 1, letterSpacing: "-0.03em" }}>Want a post on my own page?</h1>
            <p className="mt-4 leading-relaxed max-w-[34rem]" style={{ color: "var(--u-muted)", fontSize: "1.05rem" }}>
              On my own accounts I make short videos about social anxiety, dating and conversation, backed by research. On Instagram I have{" "}
              <strong style={{ color: "var(--u-ink)" }}>{instagram.followers} followers</strong>, and my last {instagram.reels} reels reached{" "}
              <strong style={{ color: "var(--u-ink)" }}>{fmt(instagram.avgReach)} accounts each</strong> on average, with{" "}
              <strong style={{ color: "var(--u-ink)" }}>{fmt(instagram.avgLikes)} likes</strong> and{" "}
              <strong style={{ color: "var(--u-ink)" }}>{instagram.engagement}% engagement</strong>. On TikTok I have {audience.tiktokFollowers} followers, and one video reached {audience.tiktokTop} views.
            </p>
            <ul className="mt-8">
              {sponsoredOffers.map((o) => (
                <li key={o.t} className="py-4 flex flex-col sm:flex-row sm:items-center gap-x-6 gap-y-2" style={{ borderTop: "1px solid var(--u-line)" }}>
                  <div className="flex-1">
                    <span className="block font-semibold">{o.t}</span>
                    <span className="block text-sm mt-1" style={{ color: "var(--u-muted)" }}>{o.d}</span>
                  </div>
                  <a href="#quote" onClick={() => setNeed("A sponsored post on your page")} className="text-sm font-semibold underline underline-offset-4" style={{ color: "var(--u-cobalt)" }}>
                    Ask about this
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[20px] p-6 md:p-8 self-start" style={{ background: "var(--u-card)" }}>
            <h3 className="font-bold text-xl">Who watches</h3>
            <p className="text-sm mt-1" style={{ color: "var(--u-muted)" }}>Instagram&rsquo;s own insights, last 90 days, as of {igAsOf}. TikTok split from TikTok insights.</p>
            <h4 className="font-semibold mt-6 mb-3">Age, Instagram</h4>
            <ul className="space-y-2.5">{audience.age.map((a) => <Share key={a.label} {...a} />)}</ul>
            <h4 className="font-semibold mt-7 mb-3">Men and women</h4>
            <ul className="space-y-4">{audience.gender.map((g) => <Split key={g.platform} {...g} />)}</ul>
            <h4 className="font-semibold mt-7 mb-3">Top countries, Instagram</h4>
            <ul className="space-y-2.5">{audience.countries.map((c) => <Share key={c.label} {...c} />)}</ul>
          </div>
        </div>
      </section>
      {brands}
      </div>
      )}

      {/* Quote */}
      <section id="quote" className="scroll-mt-4 py-20 md:py-28" style={{ background: "var(--u-card)" }}>
        <div className="ugc-wrap grid lg:grid-cols-[1fr_1.2fr] gap-x-16 gap-y-10 lg:items-start">
          <div>
            <h2 className="font-bold tracking-tight" style={{ fontSize: "clamp(1.9rem, 4.5vw, 3rem)", lineHeight: 1.05 }}>Get a quote</h2>
            <p className="mt-4 leading-relaxed max-w-[30rem]" style={{ color: "var(--u-muted)" }}>
              Rates depend on deliverables and usage, for UGC and for posts on my page. Tell me what you need, or DM{" "}
              <a href={UGC_INSTAGRAM} target="_blank" rel="noopener noreferrer" className="underline font-semibold" style={{ color: "var(--u-ink)" }}>@zae.smiles</a>.
            </p>
          </div>
          <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2"><QuoteForm need={need} setNeed={setNeed} /></div>
          <div className="space-y-2">
              {(mode === "sponsored" ? sponsoredFaqs : faqs).map((f) => (
                <details key={f.q} className="group rounded-2xl px-5 py-4" style={{ background: "var(--u-paper)" }}>
                  <summary className="font-semibold cursor-pointer list-none flex justify-between gap-4">
                    {f.q}<span aria-hidden className="transition-transform group-open:rotate-45" style={{ color: "var(--u-cobalt)" }}>+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed" style={{ color: "var(--u-muted)" }}>{f.a}</p>
                </details>
              ))}
          </div>
        </div>
      </section>

      <footer className="ugc-wrap py-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-sm" style={{ color: "var(--u-muted)" }}>
        <span>Email <a className="underline font-semibold" style={{ color: "var(--u-ink)" }} href={`mailto:${UGC_EMAIL}`}>{UGC_EMAIL}</a> or DM <a className="underline font-semibold" style={{ color: "var(--u-ink)" }} href={UGC_INSTAGRAM} target="_blank" rel="noopener noreferrer">@zae.smiles</a></span>
        <a href="/" className="underline">zaesmiles.com</a>
      </footer>
    </div>
  );
}
