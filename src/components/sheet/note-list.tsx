/** Numbered "general notes": questions with their answers always visible. */
export default function NoteList({
  notes,
  columns = 1,
}: {
  notes: { question: string; answer: string }[];
  columns?: 1 | 2;
}) {
  return (
    <ol className={columns === 2 ? "grid gap-x-12 border-t-[1.5px] rule-ink md:grid-cols-2" : "border-t-[1.5px] rule-ink"}>
      {notes.map((n, i) => (
        <li key={n.question} className="grid grid-cols-[2.25rem_1fr] gap-x-3 border-b rule-hair py-6">
          <span aria-hidden className="font-display text-lg font-extrabold text-muted-foreground">
            {i + 1}.
          </span>
          <div>
            <h3 className="font-display text-xl font-bold leading-snug">{n.question}</h3>
            <p className="mt-2 max-w-[62ch] leading-relaxed text-muted-foreground">{n.answer}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
