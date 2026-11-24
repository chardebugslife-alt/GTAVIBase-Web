import type { GuideSource } from "@/lib/guide-data";

/** "Sources & credits" block for the third-party-compiled guide pages. */
export function SourceList({
  sources,
  checked,
  children,
}: {
  sources: GuideSource[];
  checked: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="mt-16 border-t border-line pt-8">
      <h2 className="font-display text-xl text-foreground">Sources &amp; credits</h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
        Rockstar Games has not published this information, so it is compiled from
        the launch coverage below and rewritten in our own words. We keep only
        what at least two sources agree on, and cross-checked it on {checked}.
        {children}
      </p>
      <ul className="mt-3 space-y-1 text-sm text-muted">
        {sources.map((s) => (
          <li key={s.url}>
            <a
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-pink hover:underline"
            >
              {s.title}
            </a>{" "}
            &mdash; {s.publisher}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Banner shown above any page whose content can spoil the story. */
export function SpoilerNotice({ children }: { children: React.ReactNode }) {
  return (
    <p
      role="note"
      className="mt-6 max-w-3xl border border-accent bg-accent-wash p-4 text-sm leading-relaxed text-foreground"
    >
      <strong>Spoiler warning.</strong> {children}
    </p>
  );
}
