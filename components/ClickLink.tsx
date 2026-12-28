"use client";

import type { AnchorHTMLAttributes } from "react";
import { countClick } from "@/lib/clicks";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; click: string };

/** A link whose clicks are counted. Links to other sites open in a new tab. */
export default function ClickLink({ click, href, children, ...rest }: Props) {
  const external = /^https?:/.test(href);
  return (
    <a
      {...rest}
      href={href}
      onClick={() => countClick(click)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}
