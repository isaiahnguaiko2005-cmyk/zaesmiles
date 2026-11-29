// Portfolio clips for /ugc. Video + poster live in public/ugc/{videos,posters}/<id>.
// Stats come from data/ugc-stats.json (python scripts/build-ugc-data.py), keyed by the same id.
// To add a clip: compress it to 720p, add an entry here, and if it ran as an ad,
// map its ledger id in the script's CLIPS table.
import stats from "./ugc-stats.json";

export type UgcFormat = "Talking" | "Voiceover" | "Lifestyle";

export interface UgcClip {
  id: string;
  brand: string;
  format: UgcFormat;
  angle: string;
  title: string; // the opening line
  why: string; // one line on why it works
}

export const ugcClips: UgcClip[] = [
  { id: "yhwh-gold-talk", brand: "YHWH Timepieces", format: "Talking", angle: "fake-out", title: "I need to get rid of this watch.", why: "Sounds like a complaint, then answers every buying objection on the way to the real reason." },
  { id: "yhwh-gift", brand: "YHWH Timepieces", format: "Voiceover", angle: "gift", title: "Wives, this is the gift your husband will actually wear.", why: "Names the buyer in the first word. Got the most link clicks of all 47 ads." },
  { id: "yhwh-silver-talk", brand: "YHWH Timepieces", format: "Talking", angle: "identity", title: "If you love Jesus and watches, look at this watch.", why: "Calls out two interests at once, so the right viewer knows it's for them." },
  { id: "yhwh-buy-church", brand: "YHWH Timepieces", format: "Voiceover", angle: "mission", title: "Buy a watch and you're helping build a church.", why: "Leads with what the purchase does, not what the product is." },
  { id: "yhwh-not-a-watch", brand: "YHWH Timepieces", format: "Voiceover", angle: "meaning", title: "This isn't a watch, it's a reminder.", why: "Short and personal. Best watch % of any ad over 300 impressions." },
  { id: "yhwh-rolex", brand: "YHWH Timepieces", format: "Voiceover", angle: "looks expensive", title: "People keep asking me if this is a Rolex.", why: "Social proof as a story: other people noticed the watch first." },
  { id: "yhwh-church", brand: "YHWH Timepieces", format: "Voiceover", angle: "mission", title: "This watch is helping build a church.", why: "Same mission angle, shorter hook. Ran to over 1,000 impressions." },
  { id: "yhwh-reminder", brand: "YHWH Timepieces", format: "Voiceover", angle: "meaning", title: "My favorite reminder, John 3:16.", why: "Opens on the verse itself, which is the product's whole point." },
  { id: "based-bodyworks", brand: "Based Bodyworks", format: "Lifestyle", angle: "routine", title: "My shower routine, with Based Bodyworks.", why: "The product shows up inside a real routine instead of a pitch." },
];

export type ClipStats = { impressions: number; hookRate: number; watchPct: number; ctr: number; clicks: number; ads: number };

export const ugcStats = stats as {
  asOf: string;
  total: ClipStats;
  bestAt300Impressions: { hookRate: number; watchPct: number; ctr: number };
  angles: (ClipStats & { angle: string })[];
  clips: Record<string, ClipStats>;
};

export const UGC_EMAIL = "isaiahnguaiko6@gmail.com";
export const UGC_INSTAGRAM = "https://instagram.com/zae.smiles";
