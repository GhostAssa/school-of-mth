"use client";

import { useSearchParams } from "next/navigation";
import { PromoPanel } from "@/components/promo/PromoPanel";

const ALL = [1, 2, 3, 4] as const;

export function PromoRenderer() {
  const n = Number(useSearchParams().get("panel"));
  if (ALL.includes(n as 1)) return <PromoPanel n={n as 1 | 2 | 3 | 4} />;
  return (
    <div className="flex flex-wrap gap-10 p-10">
      {ALL.map((i) => (
        <a key={i} href={`/promo?panel=${i}`} className="block origin-top-left" style={{ zoom: 0.3 }}>
          <PromoPanel n={i} />
        </a>
      ))}
    </div>
  );
}
