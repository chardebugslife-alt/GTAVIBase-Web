type Faq = { question: string; answer: string };

/**
 * FAQ list, always expanded and laid out in columns (two on tablet and up) so
 * long lists don't stack into one tall column. Cards fill column by column.
 */
export function FaqGrid({
  items,
  heading: Heading = "h3",
  className = "",
}: {
  items: readonly Faq[];
  heading?: "h2" | "h3";
  className?: string;
}) {
  return (
    <div className={`gap-4 sm:columns-2 ${className}`}>
      {items.map((f) => (
        <div
          key={f.question}
          className="mb-4 break-inside-avoid border border-line bg-surface p-5"
        >
          <Heading className="font-semibold leading-snug text-foreground">
            {f.question}
          </Heading>
          <p className="mt-2 text-[15px] leading-relaxed text-muted">{f.answer}</p>
        </div>
      ))}
    </div>
  );
}
