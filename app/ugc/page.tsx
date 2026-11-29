import type { Metadata } from "next";
import UgcPortfolio from "@/components/UgcPortfolio";

export const metadata: Metadata = {
  title: "UGC and Brand Deals | Zae Smiles",
  description: "UGC ads with real ad stats: 47 paid ads for YHWH Timepieces, hook rates, watch time and CTR. Plus sponsored posts and audience stats. Get a quote.",
};

export default function UgcPage() {
  return <UgcPortfolio />;
}
