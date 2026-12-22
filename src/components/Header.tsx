import Link from "@/components/SiteLink";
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

        {/* No account system exists, so there is no Login link: a dead /login
            (404) in the primary nav of every page reads as an unfinished site. */}
        <div className="ml-auto flex items-center gap-3 lg:ml-0">
          <MobileNav />
        </div>
      </nav>
    </header>
  );
}
