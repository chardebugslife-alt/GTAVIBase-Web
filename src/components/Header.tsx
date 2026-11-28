import Link from "next/link";
import { headerNav } from "@/lib/site";
import { MobileNav } from "@/components/MobileNav";
import { NavLink } from "@/components/NavLink";

/**
 * Single-row dark header: logo, section links and CTA, pinned on scroll.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-[#111] text-white">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-[1120px] items-center gap-4 px-5 sm:px-7"
      >
        <Link href="/" className="flex shrink-0 items-baseline gap-1.5">
          <span className="text-[20px] font-extrabold uppercase leading-none tracking-[-0.02em] text-white">
            GTA&nbsp;VI
          </span>
          <span className="serif text-[20px] italic leading-none text-accent">
            Base
          </span>
        </Link>

        <ul className="hidden min-w-0 flex-1 items-center lg:flex">
          {headerNav.map((item) => (
            <li key={item.href}>
              <NavLink href={item.href}>{item.label}</NavLink>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          <Link
            href="/login"
            className="hidden whitespace-nowrap rounded-full bg-gradient-to-b from-[#ff3da5] to-accent px-4 py-2.5 text-[13px] font-bold leading-none text-white shadow-[0_4px_14px_rgba(230,0,126,0.35)] transition-opacity hover:opacity-90 sm:inline-flex"
          >
            Login
          </Link>
          <MobileNav />
        </div>
      </nav>
    </header>
  );
}
