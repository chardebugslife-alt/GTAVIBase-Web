import Link from "@/components/SiteLink";
import { mainNav, guideNav, siteConfig, gameFacts, socialLinks } from "@/lib/site";
import { cmpEnabled } from "@/lib/ads";
import { PrivacySettingsLink } from "@/components/PrivacySettingsLink";

/**
 * The one site-wide footer, rendered once by the root layout (`app/layout.tsx`).
 * Pages never render their own: add or change footer links here, or in the nav
 * lists in `lib/site.ts` it reads from.
 *
 * Layout. The link groups are sized to sit side by side, so the footer reflows
 * by column count instead of stacking into one long list:
 * - phones: 2 columns (Explore | Guides, then Follow + Site | Quick facts)
 * - tablets (md, 768px+): 4 columns under a full-width brand row
 * - desktop (lg, 1024px+): 5 columns with the brand block first
 */

/** Off-site profiles only — the site's own URL is already the canonical one. */
const profiles = socialLinks.filter((social) => social.sameAs);

const siteLinks = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
];

const facts = [
  { label: "Release", value: gameFacts.releaseDateLabel },
  { label: "Developer", value: gameFacts.developer },
  { label: "Setting", value: "Vice City, Leonida" },
  { label: "Platforms", value: "PS5 & Xbox Series X|S" },
];

// `inline-block py-1` gives each link a taller tap target on touch screens
// without spreading the list out visually.
const footerLink =
  "inline-block py-1 text-foreground transition-colors hover:text-accent-deep";
const listClass = "mt-4 grid gap-1 text-[15px] leading-snug";

function ColumnHeading({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2 id={id} className={`eyebrow-sm text-faint ${className}`}>
      {children}
    </h2>
  );
}

function LinkColumn({
  id,
  title,
  links,
}: {
  id: string;
  title: string;
  links: readonly { href: string; label: string }[];
}) {
  return (
    <nav aria-labelledby={id} className="min-w-0">
      <ColumnHeading id={id}>{title}</ColumnHeading>
      <ul className={listClass}>
        {links.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className={footerLink}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="mt-30 border-t border-foreground bg-background">
      <div className="mx-auto grid max-w-[1120px] grid-cols-2 gap-x-6 gap-y-10 px-5 pb-14 pt-12 sm:px-7 md:grid-cols-4 md:gap-x-8 lg:grid-cols-[minmax(0,1.4fr)_repeat(4,minmax(0,1fr))] lg:pb-18 lg:pt-14">
        <div className="col-span-2 md:col-span-4 lg:col-span-1">
          <Link
            href="/"
            aria-label={`${siteConfig.name} home`}
            className="inline-flex items-baseline gap-1.5"
          >
            <span className="text-[19px] font-semibold leading-none tracking-[-0.03em]">
              GTA&nbsp;VI
            </span>
            <span className="serif text-[19px] italic leading-none text-accent">
              Base
            </span>
          </Link>
          <p className="serif mt-4 max-w-[34ch] text-base leading-relaxed text-tertiary">
            {siteConfig.tagline}. Independent and fan-run.
          </p>
        </div>

        <LinkColumn id="footer-explore" title="Explore" links={mainNav} />
        <LinkColumn id="footer-guides" title="Guides" links={guideNav} />

        <div className="min-w-0">
          <ColumnHeading>Follow</ColumnHeading>
          <ul className={listClass}>
            {profiles.map((social) => (
              <li key={social.href}>
                <a
                  href={social.href}
                  // `me` ties these profiles to this site as one entity.
                  rel="noopener noreferrer me"
                  target="_blank"
                  className={footerLink}
                >
                  {social.label}
                </a>
              </li>
            ))}
          </ul>

          <nav aria-labelledby="footer-site" className="mt-8">
            <ColumnHeading id="footer-site">Site</ColumnHeading>
            <ul className={listClass}>
              {siteLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={footerLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
              {/* Only shown once a consent message exists to reopen — otherwise
                  the control would do nothing when clicked. */}
              {cmpEnabled && (
                <li>
                  <PrivacySettingsLink className={`${footerLink} text-left`} />
                </li>
              )}
            </ul>
          </nav>
        </div>

        <div className="min-w-0">
          <ColumnHeading>Quick facts</ColumnHeading>
          <dl className="mt-4 grid gap-3 text-[15px] leading-snug">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="text-[13px] text-faint">{fact.label}</dt>
                <dd className="text-tertiary">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto max-w-[1120px] px-5 py-7 text-[13px] leading-relaxed text-faint sm:px-7">
          <p>
            GTA VI Base is an unofficial fan site and is not affiliated with,
            endorsed by, or sponsored by Rockstar Games or Take-Two Interactive.
            &ldquo;Grand Theft Auto,&rdquo; &ldquo;GTA,&rdquo; &ldquo;Vice
            City&rdquo; and all related marks, logos and characters are
            trademarks of their respective owners. Official screenshots and
            artwork belong to Rockstar Games and illustrate our guides and
            commentary alongside our own in-game captures; official trailers are
            embedded from Rockstar Games&rsquo; own channel. If you
            own material shown here and have a concern, please{" "}
            <Link href="/contact" className="text-tertiary hover:text-accent-deep">
              contact us
            </Link>
            .
          </p>
          <p className="mt-3">
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
