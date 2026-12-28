import type { Metadata } from "next";
import Ask from "@/components/Ask";

export const metadata: Metadata = {
  title: "Ask Mitch — Zae Smiles",
  description: "Ask me a real question about people, friends or conversation.",
};

export default function AskPage() {
  return <Ask />;
}
