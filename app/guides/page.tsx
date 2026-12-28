import type { Metadata } from "next";
import FreeGuides from "@/components/FreeGuides";

export const metadata: Metadata = {
  title: "Free Guides — Zae Smiles",
  description: "Free guides on starting conversations, making friends and dating. No email needed.",
};

export default function GuidesPage() {
  return <FreeGuides />;
}
