"use client";

import { useEffect } from "react";

type Gtag = (...args: unknown[]) => void;

function readParams(el: HTMLElement): Record<string, string> {
  return {
    company_slug: el.dataset.companySlug || "none",
    company_name: el.dataset.companyName || "none",
    city: el.dataset.city || "none",
    niche: el.dataset.niche || "",
    page_path:
      typeof window !== "undefined" ? window.location.pathname : "",
  };
}

function fire(eventName: string, params: Record<string, string>) {
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag !== "function") return;
  gtag("event", eventName, { ...params, transport_type: "beacon" });
}

/**
 * Delegates clicks and form submits from data-lead-* attributes.
 * Safe to mount only when a GA4 measurement ID is present.
 */
export function LeadTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const el = target.closest<HTMLElement>("[data-lead-event]");
      if (!el) return;
      const name = el.dataset.leadEvent;
      if (!name) return;
      fire(name, readParams(el));
    }

    function onSubmit(event: Event) {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      const name = form.getAttribute("data-lead-form");
      if (!name) return;
      fire(name, readParams(form));
    }

    document.addEventListener("click", onClick);
    document.addEventListener("submit", onSubmit, true);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("submit", onSubmit, true);
    };
  }, []);

  return null;
}
