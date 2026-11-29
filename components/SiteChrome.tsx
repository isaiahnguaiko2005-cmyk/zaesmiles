"use client";

import { usePathname } from "next/navigation";

// Pages that carry their own header/footer and should not show the main site chrome.
const STANDALONE = ["/ugc"];

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname && STANDALONE.some((p) => pathname === p || pathname.startsWith(p + "/"))) return null;
  return <>{children}</>;
}
