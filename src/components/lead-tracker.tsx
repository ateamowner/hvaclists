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

/** lead_* event name to the link_type of the `company_click` event. */
const COMPANY_LINK_TYPE: Record<string, string> = {
  lead_call: "phone",
  lead_website: "website",
  lead_profile: "profile",
};

/**
 * Also sends `company_click` for links that belong to a listed company
 * (generic page-level links use company "none" and are skipped).
 * Observes only: never calls preventDefault, so navigation is not blocked.
 */
function fireCompanyClick(name: string, params: Record<string, string>) {
  const linkType = COMPANY_LINK_TYPE[name];
  if (!linkType || params.company_slug === "none") return;
  fire("company_click", {
    company: params.company_slug,
    link_type: linkType,
    city_page: params.page_path,
    directory: window.location.hostname.replace(/^www\./i, ""),
  });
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
      const params = readParams(el);
      fire(name, params);
      fireCompanyClick(name, params);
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
