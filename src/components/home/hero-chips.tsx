"use client";

import { PROJECT_TYPES, useStartBrief } from "@/hooks/use-brief";

/** Step 1 of the brief, live in the hero's title block. The only client island in the cover sheet. */
export default function HeroChips() {
  const startBrief = useStartBrief();
  return (
    <div className="flex flex-wrap gap-2 p-4">
      {PROJECT_TYPES.map((t) => (
        <button key={t.id} type="button" className="chip" onClick={() => startBrief("hero_chip", t.id)}>
          {t.label}
        </button>
      ))}
    </div>
  );
}
