import type { Metadata } from "next";
import About from "@/components/About";
import StoryTimeline from "@/components/StoryTimeline";

export const metadata: Metadata = {
  title: "About Mitch — Zae Smiles",
  description: "How I got here: thousands of hours of practicing with people and studying the psychology behind it.",
};

export default function AboutPage() {
  return (
    <>
      <About />
      <StoryTimeline />
    </>
  );
}
