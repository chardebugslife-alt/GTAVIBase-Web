import { editorial } from "@/lib/site";

/** Opinionated "our take" block: reasoning from the facts on the page, kept
 *  visually distinct from the reference material around it. */
export function Analysis({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <section
      aria-label="Our analysis"
      className="mt-14 border-l-4 border-pink bg-surface p-6 sm:p-8"
    >
      <p className="eyebrow-sm text-pink">Our analysis</p>
      <h2 className="mt-2 font-display text-3xl">{heading}</h2>
      <div className="mt-4 max-w-3xl space-y-4 text-lg leading-relaxed text-secondary">
        {children}
      </div>
      <p className="mt-5 text-sm text-muted">
        Opinion from the {editorial.author} team, reasoned from the facts above
        rather than from hands-on play.
      </p>
    </section>
  );
}
