import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Renders the blog's tiny inline markup: **bold**, *italic* and [label](href).
 * Site-relative hrefs ("/…") become client-side links; everything else opens
 * in a new tab. Deliberately minimal, so the content stays plain strings.
 */
const TOKEN = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)|\*(.+?)\*/g;

export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;

  for (const m of text.matchAll(TOKEN)) {
    const index = m.index ?? 0;
    if (index > last) out.push(text.slice(last, index));

    if (m[1] !== undefined) {
      out.push(
        <strong key={key++} className="font-semibold text-foreground">
          <RichText text={m[1]} />
        </strong>,
      );
    } else if (m[2] !== undefined && m[3] !== undefined) {
      const href = m[3];
      const className = "text-accent-deep underline underline-offset-4";
      out.push(
        href.startsWith("/") ? (
          <Link key={key++} href={href} className={className}>
            {m[2]}
          </Link>
        ) : (
          <a
            key={key++}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={className}
          >
            {m[2]}
          </a>
        ),
      );
    } else if (m[4] !== undefined) {
      out.push(<em key={key++}>{m[4]}</em>);
    }
    last = index + m[0].length;
  }

  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
