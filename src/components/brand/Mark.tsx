/** The School of MTH mark: a radical sign drawn as one stroke that doubles as a tick. */
export function Mark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path
        d="M14 58 L30 80 L58 16 L90 16"
        fill="none"
        stroke="var(--blue)"
        strokeWidth={12}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
