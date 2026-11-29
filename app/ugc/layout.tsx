import "./ugc.css";
import { Bricolage_Grotesque } from "next/font/google";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-ugc",
  display: "swap",
});

export default function UgcLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${bricolage.variable} ugc-root`}>{children}</div>;
}
