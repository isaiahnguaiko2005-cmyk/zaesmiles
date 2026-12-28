import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";
import SiteChrome from "@/components/SiteChrome";

// Live site URL. Link previews (og:image etc.) are built from this, so it must be a
// domain that actually resolves. Swap to the custom domain once one is bought.
const SITE_URL = "https://zaesmiles.vercel.app";

// Fonts live in the repo instead of coming from Google at build time: a Vercel build
// failed because Google answered with a font address Next.js could not read.
const cormorant = localFont({
  src: "./fonts/cormorant-garamond-latin.woff2",
  weight: "300 700",
  variable: "--font-cormorant",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const outfit = localFont({
  src: "./fonts/outfit-latin.woff2",
  weight: "100 900",
  variable: "--font-outfit",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0C0F14",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Mitch (@zae.smiles)",
  description:
    "I teach you how to turn people you meet into real friends. Get the free conversation formula, no email needed.",
  openGraph: {
    title: "Mitch (@zae.smiles)",
    description:
      "I teach you how to turn people you meet into real friends. Get the free conversation formula, no email needed.",
    url: SITE_URL,
    siteName: "Zae Smiles",
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${outfit.variable}`}>
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:text-sm font-outfit"
          style={{ backgroundColor: "var(--gold)", color: "var(--ink)" }}
        >
          Skip to main content
        </a>
        <SiteChrome><Nav /></SiteChrome>
        <main id="main-content" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteChrome>
          <Footer />
          <StickyCTA />
        </SiteChrome>
        <Analytics />
      </body>
    </html>
  );
}
