type Faq = { question: string; answer: string };

/**
 * FAQ list, always expanded and laid out in two even columns from tablet up
 * (one on phones). Cards sit in aligned rows and stretch to equal height.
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
    <div className={`grid gap-4 sm:grid-cols-2 ${className}`}>
      {items.map((f) => (
        <div
          key={f.question}
          className="border border-line bg-surface p-5"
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
