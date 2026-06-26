import { Plus } from "lucide-react";

/**
 * Accessible FAQ list built on native <details>/<summary>. Answers stay in the
 * DOM even when collapsed, which is exactly what crawlers and AI answer engines
 * read — pairs with the FAQPage JSON-LD emitted alongside it.
 */
export default function FaqList({
  faqs,
}: {
  faqs: { question: string; answer: string; category?: string }[];
}) {
  return (
    <div className="rounded-2xl border border-border/50 bg-card/40 divide-y divide-border/40 px-6 md:px-10">
      {faqs.map((faq, i) => (
        <details key={i} className="group py-2" name="faq">
          <summary className="flex items-center justify-between gap-4 py-5 cursor-pointer list-none">
            <h3 className="font-display font-semibold text-base md:text-lg text-foreground group-open:text-[#fcbd1c] transition-colors">
              {faq.question}
            </h3>
            <span className="shrink-0 w-7 h-7 rounded-md border border-border/60 flex items-center justify-center transition-transform duration-200 group-open:rotate-45 group-open:border-[#fcbd1c]/40">
              <Plus className="w-3.5 h-3.5 text-[#fcbd1c]" />
            </span>
          </summary>
          <p className="pb-6 pr-10 text-[#ECECEC]/85 leading-relaxed text-sm md:text-base">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
