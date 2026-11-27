/** Drawn icons in the sheet's pen weight (1.75 at 16px). */
type P = { className?: string };

export function ArrowRight({ className = "size-4" }: P) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square">
      <path d="M2 8h11M9 4l4 4-4 4" />
    </svg>
  );
}

export function ArrowUpRight({ className = "size-4" }: P) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square">
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
    </svg>
  );
}

export function Check({ className = "size-4" }: P) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
      <path d="M3 8.5l3.2 3L13 4.5" />
    </svg>
  );
}

export function ArrowLeft({ className = "size-4" }: P) {
  return (
    <svg aria-hidden viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square">
      <path d="M14 8H3M7 4L3 8l4 4" />
    </svg>
  );
}
