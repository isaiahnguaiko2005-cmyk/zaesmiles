import type { Metadata } from "next";
import Products from "@/components/Products";

export const metadata: Metadata = {
  title: "Products — Zae Smiles",
  description: "The Mitch Protocol, my full system for turning people you meet into real friends, and UNMONITORED, a book and 90-day system.",
};

export default function ProductsPage() {
  return <Products />;
}
