"use client";

import { SITE } from "@/lib/site";
import { WhatsAppIcon, whatsappHref } from "@/components/navbar";
import { track } from "@/lib/track";

/** WhatsApp + email, tracked. */
export default function ContactLinks({ from }: { from: string }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("whatsapp_click", { from })}
        className="inline-flex items-center gap-2 hover:underline"
      >
        <WhatsAppIcon className="size-4" /> {SITE.phoneDisplay}
      </a>
      <a href={`mailto:${SITE.email}`} onClick={() => track("email_click", { from })} className="hover:underline">
        {SITE.email}
      </a>
    </div>
  );
}
