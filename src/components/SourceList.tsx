import type { GuideSource } from "@/lib/guide-data";

/** "Sources & credits" block for the third-party-compiled guide pages. */
export function SourceList(_props: { sources: GuideSource[]; children?: React.ReactNode }) {
  return null;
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
