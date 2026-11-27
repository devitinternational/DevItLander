"use client";

import { useStartBrief, type ProjectType } from "@/hooks/use-brief";
import { ArrowRight } from "@/components/sheet/icons";
import { cn } from "@/lib/utils";

/** A "start a brief" button for server-rendered pages. */
export default function BriefButton({
  from,
  type = null,
  label = "Start your brief",
  variant = "ink",
  className,
}: {
  from: string;
  type?: ProjectType | null;
  label?: string;
  variant?: "ink" | "trace" | "line";
  className?: string;
}) {
  const startBrief = useStartBrief();
  return (
    <button type="button" onClick={() => startBrief(from, type)} className={cn("btn", `btn-${variant}`, className)}>
      {label}
      <ArrowRight />
    </button>
  );
}
