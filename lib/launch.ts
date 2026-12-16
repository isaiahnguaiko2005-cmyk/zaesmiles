// Single source of truth for the Mitch Protocol launch. Change values here and
// every countdown, price and "% off" label on the site follows.

/** Launch moment: Wed Dec 23, 2026, 9:00 AM Eastern (EST, UTC-5). Moved from Dec 16 on 2026-12-16. */
export const LAUNCH_AT = "2026-12-23T09:00:00-05:00";
export const LAUNCH_LABEL = "Dec 23";
export const LAUNCH_TIME_LABEL = "9:00 AM Eastern";

/**
 * Pre-launch rule: the waitlist price is never shown publicly. It is revealed
 * only in the Dec 23 launch emails. Flip to true when the cart opens.
 */
export const PRICE_PUBLIC = false;

export const FOUNDING_PRICE = 24;
export const REGULAR_PRICE = 32;
export const FOUNDING_PERCENT_OFF = Math.round(
  ((REGULAR_PRICE - FOUNDING_PRICE) / REGULAR_PRICE) * 100
);

/** How long waitlist members have to claim the founding price after launch. */
export const FOUNDING_WINDOW_DAYS = 7;

export const WAITLIST_PATH = "/waitlist";
/** Deep link that opens the waitlist page with the email box focused. */
export const WAITLIST_JOIN_PATH = "/waitlist#join";

/** Short list for compact surfaces (Products card). */
export const PROTOCOL_INCLUDES = [
  "The moves: OPEN, HOLD, PIVOT, SPARK and BRIDGE",
  "Exact scenarios and full dialogues, including the ones that went badly",
  "Texting, first hangouts and growing the friendship",
  "A rep schedule, a custom scenario template and a phone cheat sheet",
  "How to stop needing the name",
];

/** Full breakdown for the waitlist page. */
export const PROTOCOL_PARTS: { title: string; items: string[] }[] = [
  {
    title: "The moves",
    items: [
      "OPEN, HOLD and PIVOT: the core moves for starting a conversation and keeping it going",
      "SPARK by subject, with a warmth dial and examples across six kinds of topics: siblings, hometown, music, skills, people you admire, recent wins",
      "BRIDGE, for turning a good conversation into a real connection, with romantic and friendship versions",
    ],
  },
  {
    title: "The rooms",
    items: [
      "Exact scenarios: someone you're attracted to, a group mid-conversation, a boss, a party where you know one person, a cold room, being watched",
      "Full dialogues, line by line, including the ones that went badly",
      "Calibration in depth, including nervous vs uninterested",
      "What to do after something lands wrong, how to take a no, and how to repair",
    ],
  },
  {
    title: "After the first conversation",
    items: [
      "Texting: your first text, keeping a thread alive, reviving a dead one",
      "First hangouts and growing a friendship, step by step",
      "Emotional listening: advice vs venting, and becoming someone people trust",
      "Maintenance, reading the decline, and a way out of it",
      "Reconnecting with friends you've drifted from",
    ],
  },
  {
    title: "The reps",
    items: [
      "A rep schedule that turns it into default behavior",
      "A custom scenario template for your real life",
      "A one-page phone cheat sheet",
      "How to stop needing the name",
    ],
  },
];

/** One-line explanations of the Protocol's own terms. Full teaching stays in the paid guide. */
export const PROTOCOL_TERMS: { name: string; line: string }[] = [
  {
    name: "Mitch",
    line: "The version of you that isn't second-guessing, and the name that lets you step into it on purpose.",
  },
  { name: "OPEN", line: "Say the first thing: name something you can both see and add one small opinion." },
  { name: "HOLD", line: "Stay one more beat after a flat answer, then read what comes back." },
  { name: "PIVOT", line: "Move from the room to the person with a question only they can answer." },
  { name: "SPARK", line: "A five-step loop for following their energy and keeping a conversation alive." },
  { name: "Warmth dial", line: "How warm and personal you go, and how fast, matched to how they respond." },
  {
    name: "BRIDGE",
    line: "Turn a good conversation into a plan: a callback, a specific time and an easy way to say no.",
  },
  {
    name: "Reading the room",
    line: "Sort every response as open, unclear or closed, so you know whether to continue, hold or leave.",
  },
];
