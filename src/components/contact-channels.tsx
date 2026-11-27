"use client";

import { SITE } from "@/lib/site";
import { WhatsAppIcon, whatsappHref } from "@/components/navbar";
import { track } from "@/lib/track";

/** Direct channels, for visitors who'd rather not fill in the brief. */
export default function ContactChannels() {
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <h2 id="channels-title" className="drawing-title text-[clamp(1.75rem,3.4vw,2.75rem)] lg:col-span-4">
        Or reach us directly
      </h2>
      <dl className="grid border-t-[1.5px] rule-ink sm:grid-cols-2 lg:col-span-8">
        <div className="border-b rule-hair py-5 sm:border-r sm:pr-5">
          <dt className="annot text-[10px] text-muted-foreground">WhatsApp</dt>
          <dd className="mt-2">
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" onClick={() => track("whatsapp_click", { from: "contact" })} className="inline-flex items-center gap-2 font-display text-lg font-bold hover:underline">
              <WhatsAppIcon className="size-5" /> {SITE.phoneDisplay}
            </a>
          </dd>
        </div>
        <div className="border-b rule-hair py-5 sm:pl-5">
          <dt className="annot text-[10px] text-muted-foreground">Email</dt>
          <dd className="mt-2">
            <a href={`mailto:${SITE.email}`} onClick={() => track("email_click", { from: "contact" })} className="break-all font-display text-lg font-bold hover:underline">
              {SITE.email}
            </a>
          </dd>
        </div>
        <div className="border-b rule-hair py-5 sm:border-r sm:pr-5">
          <dt className="annot text-[10px] text-muted-foreground">Based in</dt>
          <dd className="mt-2 font-display text-lg font-bold">Kuala Lumpur, Malaysia</dd>
        </div>
        <div className="border-b rule-hair py-5 sm:pl-5">
          <dt className="annot text-[10px] text-muted-foreground">Reply time</dt>
          <dd className="mt-2 font-display text-lg font-bold">Within 24 hours</dd>
        </div>
      </dl>
    </div>
  );
}
