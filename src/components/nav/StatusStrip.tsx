"use client";

import { site } from "@/content/site";
import { formatClock, getCountdown, useNow } from "@/lib/countdown";

/** White strip under the nav pill: Ibadan clock · Enrolling now · Early Bird countdown. */
export function StatusStrip() {
  const now = useNow(1000);
  const countdown = now === null ? null : getCountdown(now);

  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-5 pt-3 pb-2.5 text-black md:px-7">
      <div className="flex flex-col leading-tight">
        <span className="font-mono text-[10px] tracking-[0.08em] text-grey-dark uppercase">{site.nav.strip.left}</span>
        <span className="font-mono text-[12px] font-medium tabular-nums" suppressHydrationWarning>
          {now === null ? "--:--:--" : formatClock(now)}
          <span className="ml-1 text-grey-dark">WAT</span>
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="pulse-dot" aria-hidden />
        <span className="font-mono text-[11px] font-medium tracking-[0.06em] uppercase">{site.nav.strip.centre}</span>
      </div>
      <div className="flex flex-col items-end leading-tight">
        <span className="font-mono text-[10px] tracking-[0.08em] text-grey-dark uppercase">
          {countdown?.label ?? site.nav.strip.right}
        </span>
        <span className="font-mono text-[12px] font-medium tabular-nums">{countdown?.text ?? "--d --h --m"}</span>
      </div>
    </div>
  );
}
