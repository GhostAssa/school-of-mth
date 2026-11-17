import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  surface?: "light" | "dark";
  className?: string;
};

/** 24px radius, 32px padding. Hover: lift 4px + 1px blue border at 40%. */
export function Card({ children, surface = "light", className = "" }: Props) {
  const tone =
    surface === "light" ? "bg-paper-2 text-black border-black/[0.08]" : "bg-ink-2 text-white border-line";
  return (
    <div
      className={`group relative rounded-[24px] border p-6 transition-[transform,border-color] duration-500 ease-[var(--ease)] hover:-translate-y-1 hover:border-blue/40 md:p-8 ${tone} ${className}`}
    >
      {children}
    </div>
  );
}
