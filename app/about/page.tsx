import type { Metadata } from "next";
import About from "@/components/About";
import StoryTimeline from "@/components/StoryTimeline";
import Project300K from "@/components/Project300K";
import JaguarFType from "@/components/JaguarFType";

export const metadata: Metadata = {
  title: "About Mitch — Zae Smiles",
  description: "How I got here: thousands of hours of practicing with people and studying the psychology behind it.",
};

export default function AboutPage() {
  return (
    <>
      <About />
      <StoryTimeline />
      <Project300K />
      <JaguarFType />
    </>
  );
}
