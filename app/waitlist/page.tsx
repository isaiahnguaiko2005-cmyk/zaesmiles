import type { Metadata } from "next";
import Link from "next/link";
import LaunchCountdown from "@/components/LaunchCountdown";
import FoundingPrice from "@/components/FoundingPrice";
import WaitlistForm from "@/components/WaitlistForm";
import {
  FOUNDING_WINDOW_DAYS,
  LAUNCH_LABEL,
  PROTOCOL_PARTS,
  PROTOCOL_TERMS,
  PRICE_PUBLIC,
  REGULAR_PRICE,
} from "@/lib/launch";

export const metadata: Metadata = {
  title: "Mitch Protocol Waitlist — Zae Smiles",
  description:
    "Join the waitlist for The Mitch Protocol and get early access plus the founding price.",
  openGraph: {
    title: "The Mitch Protocol Waitlist — Zae Smiles",
    description:
      "The complete system for stepping into your most socially confident self. Join the waitlist for early access and the founding price.",
    url: "/waitlist",
  },
};

function Check() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="mt-0.5 shrink-0"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function WaitlistPage() {
  return (
    <section
      className="relative pt-32 pb-24 lg:pt-40 lg:pb-32"
      style={{ backgroundColor: "var(--ink)" }}
    >
      <div className="max-w-3xl mx-auto px-6 text-center">
        <span
          className="font-outfit text-xs uppercase tracking-widest font-medium block mb-4"
          style={{ color: "var(--gold)" }}
        >
          Waitlist open &middot; launches {LAUNCH_LABEL}
        </span>
        <h1
          className="font-cormorant font-semibold mb-5"
          style={{
            color: "var(--cream)",
            fontSize: "clamp(2.5rem, 7vw, 4.5rem)",
            lineHeight: 1.05,
          }}
        >
          The Mitch Protocol
        </h1>
        <p
          className="font-outfit font-light leading-relaxed mx-auto mb-10"
          style={{ color: "rgba(245,240,232,0.75)", fontSize: "1.0625rem", maxWidth: "36rem" }}
        >
          The version of you that talks easily already exists. The Mitch Protocol is the complete
          system for stepping into your most socially confident and adaptable self, Mitch, in any
          room, until Mitch is just you.
        </p>

        <div className="mb-6">
          <LaunchCountdown />
        </div>
        <p
          className="font-outfit font-light leading-relaxed mx-auto mb-12"
          style={{ color: "rgba(245,240,232,0.6)", fontSize: "0.9375rem", maxWidth: "34rem" }}
        >
          Why {LAUNCH_LABEL}: I&apos;m going deeper on the method and the psychology behind it, and
          adding what early beta testers asked for. The waitlist still gets it first.
        </p>

        <div
          id="join"
          className="premium-glow text-left p-6 sm:p-10 scroll-mt-28"
          style={{
            backgroundColor: "var(--ink2)",
            border: "1px solid var(--gold)",
          }}
        >
          <div className="mb-6 text-center">
            <FoundingPrice size="lg" />
            <p
              className="font-outfit font-light text-sm mt-3"
              style={{ color: "rgba(245,240,232,0.6)" }}
            >
              {PRICE_PUBLIC
                ? <>Waitlist members get {FOUNDING_WINDOW_DAYS} days from launch to claim the founding price. Your link arrives by email on launch day. After that it&apos;s ${REGULAR_PRICE}.</>
                : <>The waitlist gets it first, at a price that isn&apos;t posted anywhere. Your link and the price arrive by email on launch day, and it only lasts a few days.</>}
            </p>
          </div>

          <h2
            className="font-outfit text-sm font-medium mb-3"
            style={{ color: "var(--cream)" }}
          >
            Join the waitlist for early access and the founding price.
          </h2>
          <WaitlistForm source="waitlist-page" focusOnHash />
        </div>

        <div className="mt-16 text-left">
          <h2
            className="font-cormorant font-semibold text-3xl mb-3 text-center"
            style={{ color: "var(--cream)" }}
          >
            The pieces, in plain language
          </h2>
          <p
            className="font-outfit font-light text-center mx-auto mb-8"
            style={{ color: "rgba(245,240,232,0.7)", maxWidth: "34rem", fontSize: "1rem" }}
          >
            Here&apos;s what each term means, in one line.
          </p>
          <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
            {PROTOCOL_TERMS.map((term) => (
              <div
                key={term.name}
                className="pl-4"
                style={{ borderLeft: "2px solid var(--gold)" }}
              >
                <dt
                  className="font-cormorant font-semibold text-2xl"
                  style={{ color: "var(--gold)" }}
                >
                  {term.name}
                </dt>
                <dd
                  className="font-outfit font-light leading-relaxed"
                  style={{ color: "rgba(245,240,232,0.8)", fontSize: "0.9375rem" }}
                >
                  {term.line}
                </dd>
              </div>
            ))}
          </dl>
          <p
            className="font-outfit font-light text-sm text-center mt-8"
            style={{ color: "rgba(245,240,232,0.6)" }}
          >
            Want the five moves in full first? The free{" "}
            <Link href="/guides" className="story-link" style={{ color: "var(--gold)" }}>
              Mitch Effect guide
            </Link>{" "}
            covers them.
          </p>
        </div>

        <div className="mt-14 text-left max-w-2xl mx-auto">
          <h2
            className="font-cormorant font-semibold text-3xl mb-8 text-center"
            style={{ color: "var(--cream)" }}
          >
            What&apos;s inside
          </h2>
          <div className="space-y-8">
            {PROTOCOL_PARTS.map((part) => (
              <section key={part.title} aria-labelledby={`part-${part.title}`}>
                <h3
                  id={`part-${part.title}`}
                  className="font-outfit text-xs uppercase tracking-widest font-medium mb-4"
                  style={{ color: "var(--gold)" }}
                >
                  {part.title}
                </h3>
                <ul className="space-y-3">
                  {part.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 font-outfit font-light text-sm leading-relaxed"
                      style={{ color: "rgba(245,240,232,0.8)" }}
                    >
                      <span style={{ color: "var(--gold)" }}>
                        <Check />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>

        <p className="font-outfit font-light text-sm mt-12" style={{ color: "rgba(245,240,232,0.5)" }}>
          Want something to start with now?{" "}
          <Link href="/guides" className="story-link" style={{ color: "var(--gold)" }}>
            Read the free guides
          </Link>
        </p>
      </div>
    </section>
  );
}
