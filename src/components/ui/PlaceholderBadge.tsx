/**
 * Dev-only marker on unconfirmed content (CLAUDE.md §4 step 2).
 * `process.env.NODE_ENV` is inlined at build time, so production renders nothing.
 */
export function PlaceholderBadge({ show = true, className = "" }: { show?: boolean; className?: string }) {
  if (process.env.NODE_ENV === "production" || !show) return null;
  return (
    <span
      title="Placeholder content — replace in src/content/site.ts"
      className={`pointer-events-none inline-flex h-5 items-center rounded-full border border-dashed border-current px-2 align-middle font-mono text-[9px] uppercase tracking-[0.08em] opacity-70 ${className}`}
    >
      placeholder
    </span>
  );
}
