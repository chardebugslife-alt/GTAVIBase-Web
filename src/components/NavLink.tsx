"use client";

import type { ReactNode } from "react";
import Link from "@/components/SiteLink";
import { usePathname } from "next/navigation";

/**
 * A primary-nav link that marks the current section with the concept's accent
 * underline. Split out as a client component so the header itself stays on the
 * server.
 */
export function NavLink({
  href,
  children,
  variant = "main",
}: {
  href: string;
  children: ReactNode;
  /** "main" = top bar tab, "sub" = second-row tab. */
  variant?: "main" | "sub";
}) {
  const pathname = usePathname();
  const active =
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const base =
    "whitespace-nowrap font-bold uppercase leading-none transition-colors";
  const look =
    variant === "main"
      ? `px-2.5 py-3 text-[13px] tracking-wide xl:px-3.5 ${
          active ? "bg-accent text-white" : "text-[#ddd] hover:text-white"
        }`
      : `px-3 py-2.5 text-xs tracking-wide ${
          active ? "bg-white text-[#111]" : "text-[#bbb] hover:text-white"
        }`;

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`${base} ${look}`}
    >
      {children}
    </Link>
  );
}
