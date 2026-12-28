"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { countClick } from "@/lib/clicks";
import { LAUNCH_LABEL, LAUNCH_TIME_LABEL } from "@/lib/launch";

type Status = "idle" | "sending" | "done" | "error";

export default function WaitlistForm({
  source = "products",
  focusOnHash = false,
  look = "site",
}: {
  source?: string;
  focusOnHash?: boolean;
  /** "home" matches the rounder home page and shows the label above the box. */
  look?: "site" | "home";
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const home = look === "home";

  // A link ending in #join (or #waitlist, on the home page) lands with the email box ready to type in.
  useEffect(() => {
    if (!focusOnHash) return;
    const focusBox = () => {
      if (["#join", "#waitlist"].includes(window.location.hash)) {
        inputRef.current?.focus({ preventScroll: true });
      }
    };
    focusBox();
    window.addEventListener("hashchange", focusBox);
    return () => window.removeEventListener("hashchange", focusBox);
  }, [focusOnHash]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, source, website: trap }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Try again.");
      setStatus("done");
      countClick("waitlist-joined");
      setMessage(
        `You're on the list. Your founding-price link arrives by email on ${LAUNCH_LABEL} at ${LAUNCH_TIME_LABEL}. Check your spam or promotions folder for a confirmation email and mark it "not spam" so it reaches you.`
      );
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Something went wrong. Try again.");
    }
  }

  if (status === "done") {
    return (
      <p
        role="status"
        className="font-outfit text-sm font-medium"
        style={{ color: "var(--gold)" }}
      >
        {message}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="flex flex-col gap-2">
        <label htmlFor={`waitlist-email-${source}`} className={home ? "text-[15px] font-medium" : "sr-only"}>
          {home ? "Your email" : "Email address"}
        </label>
        <input
          id={`waitlist-email-${source}`}
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          ref={inputRef}
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          spellCheck={false}
          aria-invalid={status === "error" || undefined}
          aria-describedby={status === "error" ? `waitlist-error-${source}` : undefined}
          className={home ? "home-field" : "field-dark flex-1 font-outfit text-base sm:text-sm px-4"}
          style={home ? undefined : { minHeight: "48px" }}
        />
        {/* honeypot: real visitors never see or fill this */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={trap}
          onChange={(e) => setTrap(e.target.value)}
          style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className={home ? "home-btn home-btn-gold mt-2" : "btn btn-gold"}
        >
          {status === "sending" ? "Joining…" : "Join the waitlist"}
        </button>
      </div>
      <p
        className={home ? "home-muted text-[13px] leading-normal mt-3" : "font-outfit font-light text-xs mt-2"}
        style={home ? undefined : { color: "rgba(245,240,232,0.45)" }}
      >
        By joining you agree to get emails about The Mitch Protocol and related free guides. Unsubscribe anytime.
      </p>
      {status === "error" && (
        <p id={`waitlist-error-${source}`} role="alert" className="font-outfit text-xs mt-2" style={{ color: "#e8a598" }}>
          {message}
        </p>
      )}
    </form>
  );
}
