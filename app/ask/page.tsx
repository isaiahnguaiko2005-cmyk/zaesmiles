import type { Metadata } from "next";
import Ask from "@/components/Ask";

export const metadata: Metadata = {
  title: "Ask Mitch — Zae Smiles",
  description: "Send a question for my podcast, Zae Talks: Life in Your 20s, or ask me for advice.",
};

export default function AskPage() {
  return <Ask />;
}
