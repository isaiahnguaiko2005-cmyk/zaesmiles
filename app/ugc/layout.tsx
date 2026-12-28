import "./ugc.css";
import localFont from "next/font/local";

const bricolage = localFont({
  src: "../fonts/bricolage-grotesque-latin.woff2",
  weight: "200 800",
  variable: "--font-ugc",
  display: "swap",
});

export default function UgcLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${bricolage.variable} ugc-root`}>{children}</div>;
}
