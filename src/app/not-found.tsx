import type { Metadata } from "next";
import Link from "@/components/SiteLink";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl">Page not found</h1>
      <p className="mt-4 text-muted">
        That page doesn&rsquo;t exist or has moved. Try one of our most-read GTA 6 guides.
      </p>
      <ul className="mt-6 flex flex-wrap justify-center gap-3">
        {[
          ["/", "Home"],
          ["/release-date", "Release date"],
          ["/map", "Interactive map"],
          ["/money", "Money methods"],
          ["/news", "News"],
          ["/faq", "FAQ"],
        ].map(([href, label]) => (
          <li key={href}>
            <Link href={href} className="underline">{label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
