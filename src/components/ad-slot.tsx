"use client";

import { useEffect, useRef } from "react";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * One light display unit, for use below listings and FAQ near the page
 * bottom. Renders nothing until NEXT_PUBLIC_ADSENSE_CLIENT and
 * NEXT_PUBLIC_ADSENSE_SLOT are set at build time. Do not invent IDs.
 */
export function AdSlot() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT;
  const pushed = useRef(false);

  useEffect(() => {
    if (!client || !slot || pushed.current) return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      pushed.current = true;
    } catch {
      // Script absent or blocked; leave the page unchanged.
    }
  }, [client, slot]);

  if (!client || !slot) return null;

  return (
    <aside
      className="mt-10 border-t border-border pt-8"
      aria-label="Advertisement"
    >
      <p className="mb-3 text-xs uppercase tracking-wide text-muted-foreground">
        Advertisement
      </p>
      <ins
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
