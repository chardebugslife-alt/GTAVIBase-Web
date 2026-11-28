"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { headerNav } from "@/lib/site";

/**
 * Mobile navigation: a hamburger toggle (hidden on lg+) that slides a side
 * drawer in from the right with every nav link plus the primary CTA. Closes on
 * route change, backdrop tap, Escape or the close button, and locks body scroll
 * while open.
 */
export function MobileNav() {
  const pathname = usePathname();
  // The route the panel was opened on. It counts as open only while that is
  // still the current route, so tapping a link closes it as a consequence of
  // navigating rather than via an effect that re-renders after the fact.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;

  // Escape to close + prevent background scroll while the panel is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenedAt(null);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpenedAt(pathname)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 text-white transition-colors hover:bg-white/10"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden
        >
          <path d="M4 7h16" />
          <path d="M4 12h16" />
          <path d="M4 17h16" />
        </svg>
      </button>

      {/* Backdrop: tap to close. */}
      <div
        aria-hidden
        onClick={() => setOpenedAt(null)}
        className={`fixed inset-0 z-[60] bg-black/60 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* Side drawer, sliding in from the right. */}
      <aside
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={`fixed inset-y-0 right-0 z-[70] flex w-[80vw] max-w-[320px] flex-col bg-[#111] shadow-[-12px_0_32px_-12px_rgba(0,0,0,0.6)] transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 px-5">
          <span className="text-[13px] font-bold uppercase tracking-wider text-white/60">
            Menu
          </span>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpenedAt(null)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 text-white transition-colors hover:bg-white/10"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-3">
          <ul className="flex flex-col">
            {[{ href: "/", label: "Home" }, ...headerNav].map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`block border-b border-white/10 px-1 py-3.5 text-base font-bold uppercase tracking-wide transition-colors hover:bg-white/5 ${
                      active ? "text-accent" : "text-[#ddd]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="shrink-0 border-t border-white/10 p-5">
          <Link
            href="/login"
            className="block rounded-full bg-gradient-to-b from-[#ff3da5] to-accent px-4 py-3.5 text-center text-sm font-bold text-white"
          >
            Login
          </Link>
        </div>
      </aside>
    </div>
  );
}
