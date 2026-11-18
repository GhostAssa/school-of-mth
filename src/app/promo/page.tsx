import type { Metadata } from "next";
import { Suspense } from "react";
import { PromoRenderer } from "./PromoRenderer";

export const metadata: Metadata = {
  title: "Promo screens — School of MTH",
  robots: { index: false, follow: false },
};

/**
 * Promo-screen renderer (IMAGERY.md §7). `/promo` shows all four panels;
 * `/promo?panel=N` shows one at 1080×1920 for scripts/export-promo.mjs to screenshot.
 */
export default function PromoPage() {
  return (
    <main className="min-h-screen bg-panel">
      <Suspense fallback={null}>
        <PromoRenderer />
      </Suspense>
    </main>
  );
}
