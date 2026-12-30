"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export default function AdSenseFooterSlot() {
  const pushedRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined" || pushedRef.current) return;
    pushedRef.current = true;

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // ignore if adblocker or duplicate push
    }
  }, []);

  return (
    <aside
      aria-label="Sponsored"
      className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-4 print:hidden"
    >
      <div className="rounded-lg bg-white/70 border border-[#E5E5EA] px-4 py-2.5 overflow-hidden">
        <p className="text-[9px] uppercase tracking-widest text-[#94A3B8] mb-1 select-none">
          Sponsored
        </p>
        <ins
          className="adsbygoogle"
          style={{
            display: "block",
            width: "100%",
            minHeight: "60px",
            maxHeight: "96px",
            overflow: "hidden",
          }}
          data-ad-client="ca-pub-1681916260628500"
          data-ad-slot="2640241286"
          data-ad-format="horizontal"
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
}
