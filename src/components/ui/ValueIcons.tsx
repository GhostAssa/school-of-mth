/**
 * Duotone value icons (IMAGERY.md §5): 24px grid, shown at 40px. A 1.5px --ink main stroke
 * plus one small --blue-bright accent shape.
 */

const base = {
  width: 40,
  height: 40,
  viewBox: "0 0 24 24",
  fill: "none",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/** Explains the why: a lightbulb whose filament is a small "?". */
function WhyIcon() {
  return (
    <svg {...base}>
      <path
        stroke="var(--ink)"
        d="M9 17.5h6M9.8 20.5h4.4M8.6 15.2A6.5 6.5 0 1 1 15.4 15.2c-.5.4-.8 1-.8 1.6v.7H9.4v-.7c0-.6-.3-1.2-.8-1.6Z"
      />
      <path stroke="var(--blue-bright)" d="M10.4 8.6a1.7 1.7 0 1 1 2.4 1.6c-.5.3-.8.7-.8 1.3v.5M12 13.9v.1" />
    </svg>
  );
}

/** Knows the exam: an exam sheet with three lines and a tick. */
function ExamIcon() {
  return (
    <svg {...base}>
      <path stroke="var(--ink)" d="M6.5 3h8l3.5 3.5V20a1 1 0 0 1-1 1h-10.5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM14.5 3v3.5H18M8 9.5h4M8 12.5h7M8 15.5h3" />
      <path stroke="var(--blue-bright)" d="M13 17.6l1.6 1.6 3.2-3.6" />
    </svg>
  );
}

/** No question is too basic: a raised hand with a small speech bubble. */
function HandIcon() {
  return (
    <svg {...base}>
      <path
        stroke="var(--ink)"
        d="M8 21v-1.4c-1.3-1-2.5-2.8-3-4.3l-.6-1.9a1 1 0 0 1 1.8-.8L7.5 14V7a1 1 0 0 1 2 0v4.5V5.5a1 1 0 0 1 2 0v6V6.5a1 1 0 0 1 2 0v5.5V8.5a1 1 0 0 1 2 0V15c0 2-1 3.6-2.5 4.6V21"
      />
      <path stroke="var(--blue-bright)" d="M17.5 2.5h3.5a1 1 0 0 1 1 1v2.5a1 1 0 0 1-1 1h-1.6L18 8.4V7h-.5a1 1 0 0 1-1-1V3.5a1 1 0 0 1 1-1Z" />
    </svg>
  );
}

export const VALUE_ICONS = { why: WhyIcon, exam: ExamIcon, hand: HandIcon };
