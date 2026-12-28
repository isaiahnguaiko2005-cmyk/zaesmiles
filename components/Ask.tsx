"use client";

import Image from "next/image";
import { useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";
type Mode = "Podcast" | "Advice";

const MODES: Record<
  Mode,
  {
    eyebrow: string;
    heading: string;
    intro: string;
    placeholder: string;
    button: string;
    successNote: string;
  }
> = {
  Podcast: {
    eyebrow: "Zae Talks: Life in Your 20s",
    heading: "Ask the Podcast",
    intro:
      "Zae Talks is my podcast about friends, people and figuring out your 20s. Send me a real question and I might answer it in an episode.",
    placeholder: "What do you want me to talk about?",
    button: "Submit Podcast Question",
    successNote: "I might answer it in an episode. Thanks for asking.",
  },
  Advice: {
    eyebrow: "Ask Me Anything",
    heading: "Ask for Advice",
    intro:
      "Stuck on something with a friend, a crush or a group you want to join? Tell me what's going on. I read every one and answer the best in my content and in the Discord.",
    placeholder: "What are you actually stuck on right now?",
    button: "Send My Question",
    successNote:
      "I read every one. I answer the best in my content and the Discord, so join it for the fastest help.",
  },
};

export default function Ask() {
  const [mode, setMode] = useState<Mode>("Podcast");
  const [question, setQuestion] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const copy = MODES[mode];

  function switchMode(next: Mode) {
    if (next === mode) return;
    setMode(next);
    setStatus("idle");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (question.trim().length < 3) return;

    setStatus("submitting");
    try {
      const res = await fetch("/api/podcast-questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, name, type: mode }),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setQuestion("");
      setName("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="ask"
      className="py-24 lg:py-32"
      style={{ backgroundColor: "var(--cream)" }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Copy */}
          <div>
            <span
              className="font-outfit text-xs uppercase tracking-widest font-medium block mb-4"
              style={{ color: "var(--gold-deep)" }}
            >
              {copy.eyebrow}
            </span>
            <h1
              className="font-cormorant font-semibold mb-6"
              style={{
                color: "var(--ink)",
                fontSize: "clamp(2rem, 5vw, 3rem)",
                lineHeight: 1.1,
              }}
            >
              {copy.heading}
            </h1>
            <p
              className="font-outfit font-light leading-relaxed"
              style={{ color: "rgba(12,15,20,0.7)", fontSize: "1rem" }}
            >
              {copy.intro}
            </p>
            <Image
              src="/zae-talks-cover.webp"
              alt="Zae Talks podcast cover"
              width={900}
              height={900}
              unoptimized
              className="mt-8 h-auto w-40 sm:w-56 lg:mt-10 lg:w-full lg:max-w-[380px]"
            />
          </div>

          {/* Form */}
          <div
            className="p-8 lg:p-10"
            style={{
              backgroundColor: "var(--ink)",
              border: "1px solid var(--gold)",
            }}
          >
            {/* Mode toggle */}
            <div
              className="flex mb-6 p-1"
              role="tablist"
              aria-label="Question type"
              style={{ border: "1px solid rgba(245,240,232,0.2)" }}
            >
              {(["Podcast", "Advice"] as Mode[]).map((m) => {
                const active = m === mode;
                return (
                  <button
                    key={m}
                    role="tab"
                    aria-selected={active}
                    onClick={() => switchMode(m)}
                    type="button"
                    className="flex-1 font-outfit text-sm font-medium uppercase tracking-wide transition-colors duration-200 active:scale-[0.97]"
                    style={{
                      backgroundColor: active ? "var(--gold)" : "transparent",
                      color: active ? "var(--ink)" : "rgba(245,240,232,0.6)",
                      padding: "10px 12px",
                      minHeight: "44px",
                    }}
                  >
                    {m === "Podcast" ? "Podcast Question" : "Advice Question"}
                  </button>
                );
              })}
            </div>

            {status === "success" ? (
              <div className="py-8 text-center">
                <div
                  className="font-cormorant font-semibold text-2xl mb-3"
                  style={{ color: "var(--gold)" }}
                >
                  Question sent.
                </div>
                <p
                  className="font-outfit font-light text-sm"
                  style={{ color: "rgba(245,240,232,0.7)" }}
                >
                  {copy.successNote}
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  type="button"
                  className="link-gold mt-6 font-outfit text-sm font-medium uppercase tracking-wide min-h-[44px]"
                >
                  Submit another question&nbsp;&rarr;
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <label
                  htmlFor="ask-question"
                  className="font-outfit text-xs uppercase tracking-widest font-medium block mb-2"
                  style={{ color: "var(--gold)" }}
                >
                  Your Question
                </label>
                <textarea
                  id="ask-question"
                  required
                  minLength={3}
                  maxLength={2000}
                  rows={4}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder={copy.placeholder}
                  className="field-dark w-full font-outfit font-light text-base sm:text-sm p-4 mb-4"
                  style={{ resize: "vertical" }}
                />

                <label
                  htmlFor="ask-name"
                  className="font-outfit text-xs uppercase tracking-widest font-medium block mb-2"
                  style={{ color: "var(--gold)" }}
                >
                  Name or Handle (Optional)
                </label>
                <input
                  id="ask-name"
                  type="text"
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="So I can shout you out"
                  autoComplete="nickname"
                  className="field-dark w-full font-outfit font-light text-base sm:text-sm p-4 mb-6"
                />

                {status === "error" && (
                  <p
                    className="font-outfit text-sm mb-4"
                    style={{ color: "#e0796b" }}
                    role="alert"
                  >
                    Something went wrong. Try again.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting" || question.trim().length < 3}
                  className="btn btn-gold w-full gap-2"
                >
                  {status === "submitting" && (
                    <svg
                      className="animate-spin"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity="0.25" />
                      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  )}
                  {status === "submitting" ? "Sending…" : copy.button}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
