import { Sheet } from "@/components/sheet/primitives";
import BriefButton from "@/components/brief/brief-button";
import ContactLinks from "@/components/contact-links";
import type { ProjectType } from "@/hooks/use-brief";

/**
 * The closing sheet on inner pages: canary trace, one action. Routes to the
 * brief on /contact with the project type preset.
 */
export default function ClosingBrief({
  number,
  title,
  body,
  from,
  type = null,
}: {
  number: string;
  title: string;
  body: string;
  from: string;
  type?: ProjectType | null;
}) {
  return (
    <Sheet number={number} title="Brief" tone="trace" labelledBy={`${from}-close`}>
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <h2 id={`${from}-close`} className="drawing-title text-[clamp(2.25rem,5vw,4.5rem)]">
            {title}
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed">{body}</p>
        </div>
        <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
          <BriefButton from={from} type={type} />
          <ContactLinks from={from} />
        </div>
      </div>
    </Sheet>
  );
}
