/**
 * Hand-drawn line icons (IMAGERY.md §4): 24px grid, 1.5px stroke, round caps, currentColor.
 * No icon library, so the set stays consistent with the reference's sparse line work.
 */
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Base({ size = 24, children, ...rest }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      focusable={false}
      {...rest}
    >
      {children}
    </svg>
  );
}

/* Problem */
export const BookIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z" />
    <path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3" />
    <path d="M10.2 8.4a1.9 1.9 0 1 1 2.6 1.8c-.5.2-.8.6-.8 1.1v.5" />
    <path d="M12 14h.01" />
  </Base>
);
export const ClockBoltIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M20.5 12A8.5 8.5 0 1 0 12 20.5" />
    <path d="M12 7v5l2.5 1.5" />
    <path d="M19 14l-2.5 4h3l-2.5 4" />
  </Base>
);
export const BubbleQuestionIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4A2.5 2.5 0 0 1 4 13.5z" />
    <path d="M10.2 7.6a1.9 1.9 0 1 1 2.6 1.8c-.5.2-.8.6-.8 1.1v.4" />
    <path d="M12 13h.01" />
  </Base>
);
export const TrendDownIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M3 3v18h18" />
    <path d="M7 7l4 5 3-2.5 5 6.5" />
    <path d="M15 16h4v-4" />
  </Base>
);

/* Courses */
export const SquaredIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M3 10l7 9" />
    <path d="M10 10l-7 9" />
    <path d="M14 6.5a2 2 0 1 1 3.4 1.5L14 11.5h4" />
  </Base>
);
export const IntegralIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M15.5 4.5A2 2 0 0 0 12 5.5l-1 13a2 2 0 0 1-3.5 1" />
  </Base>
);
export const PapersTickIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M8 3h9l3 3v12H8z" />
    <path d="M5 6v15h11" />
    <path d="M11 12l2 2 4-4.5" />
  </Base>
);
export const ChatIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M3.5 6A2.5 2.5 0 0 1 6 3.5h9A2.5 2.5 0 0 1 17.5 6v5A2.5 2.5 0 0 1 15 13.5H9l-4 3.5v-3.6A2.5 2.5 0 0 1 3.5 11z" />
    <path d="M20.5 9.5V15a2.5 2.5 0 0 1-2.5 2.5v3l-3.5-3h-3.5" />
  </Base>
);

/* UI */
export const ChevronsIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M6 7l5 5-5 5" />
    <path d="M13 7l5 5-5 5" />
  </Base>
);
export const PlusIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </Base>
);
export const MenuIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M4 8h16" />
    <path d="M4 16h16" />
  </Base>
);
export const CloseIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M6 6l12 12" />
    <path d="M18 6L6 18" />
  </Base>
);
export const WhatsAppIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z" />
    <path d="M9 8.2c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.7 1.6c.1.3 0 .5-.1.7l-.5.6c-.1.2-.1.4 0 .6.6 1 1.5 1.9 2.6 2.5.2.1.4.1.6-.1l.6-.6c.2-.2.4-.2.7-.1l1.6.7c.3.1.4.3.4.5v.5c0 .4-.2.7-.6.9-.7.4-1.6.5-2.7.1-2.3-.9-4.1-2.7-5-5-.4-1-.3-1.9.1-2.6z" />
  </Base>
);
export const PhoneIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M5 3.5h3.5l1.7 4.3-2.2 1.4a11 11 0 0 0 6.8 6.8l1.4-2.2 4.3 1.7V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.1 1.5 1.5 0 0 1 5 3.5z" />
  </Base>
);
export const DownloadIcon = (p: IconProps) => (
  <Base {...p}>
    <path d="M12 4v11" />
    <path d="M7 10.5l5 5 5-5" />
    <path d="M5 20h14" />
  </Base>
);
