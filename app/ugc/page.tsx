import type { Metadata } from "next";
import UgcPortfolio from "@/components/UgcPortfolio";

export const metadata: Metadata = {
  title: "UGC Portfolio | Zae Smiles",
  description: "UGC ads with real ad stats: 47 paid ads for YHWH Timepieces, hook rates, watch time and CTR. Send a brief.",
};

export default function UgcPage() {
  return <UgcPortfolio />;
}
