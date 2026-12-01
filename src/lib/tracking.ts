/**
 * Per-company lead tracking helpers for Google Analytics 4.
 * The gtag loader is gated on NEXT_PUBLIC_GA_ID and is a no-op when unset.
 */

export const GA_MEASUREMENT_ID = (() => {
  const raw = process.env.NEXT_PUBLIC_GA_ID ?? "";
  return /^G-[A-Z0-9]+$/.test(raw) ? raw : "";
})();

/** Directory niche used as the GA4 `niche` event parameter. */
export const NICHE = "hvac";

export type LeadEventName =
  | "lead_call"
  | "lead_website"
  | "lead_profile"
  | "lead_form_submit";

export type LeadParams = {
  company_slug: string;
  company_name: string;
  city: string;
  niche: string;
};

/** Stable slug from a company name. Generic page-level events use "none". */
export function companySlug(name: string): string {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || "none";
}

export function genericLeadParams(city = "none"): LeadParams {
  return {
    company_slug: "none",
    company_name: "none",
    city: city || "none",
    niche: NICHE,
  };
}

export function companyLeadParams(
  name: string,
  city: string,
): LeadParams {
  return {
    company_slug: companySlug(name),
    company_name: name,
    city: city || "none",
    niche: NICHE,
  };
}

/** True when the URL is the company's own site, not a BBB or Google profile. */
export function isCompanyWebsite(url: string): boolean {
  try {
    const host = new URL(url).hostname.replace(/^www\./i, "").toLowerCase();
    if (!host) return false;
    if (host === "bbb.org" || host.endsWith(".bbb.org")) return false;
    if (
      host === "google.com" ||
      host.endsWith(".google.com") ||
      host === "goo.gl" ||
      host.endsWith(".goo.gl") ||
      host === "g.page" ||
      host.endsWith(".g.page")
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function isDirectoryProfile(url: string): boolean {
  try {
    const host = new URL(url).hostname.replace(/^www\./i, "").toLowerCase();
    if (host === "bbb.org" || host.endsWith(".bbb.org")) return true;
    if (
      host === "google.com" ||
      host.endsWith(".google.com") ||
      host === "goo.gl" ||
      host.endsWith(".goo.gl") ||
      host === "g.page" ||
      host.endsWith(".g.page")
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

/**
 * Add directory UTM tags to an outbound company website URL.
 * Existing utm_source, utm_medium, utm_campaign, or utm_content values are left in place.
 */
export function withDirectoryUtm(
  url: string,
  opts: { domain: string; citySlug: string; companySlug: string },
): string {
  try {
    const parsed = new URL(url);
    if (!/^https?:$/.test(parsed.protocol)) return url;
    if (!parsed.searchParams.has("utm_source")) {
      parsed.searchParams.set("utm_source", opts.domain);
    }
    if (!parsed.searchParams.has("utm_medium")) {
      parsed.searchParams.set("utm_medium", "directory");
    }
    if (!parsed.searchParams.has("utm_campaign")) {
      parsed.searchParams.set("utm_campaign", opts.citySlug || "site");
    }
    if (!parsed.searchParams.has("utm_content")) {
      parsed.searchParams.set("utm_content", opts.companySlug);
    }
    return parsed.toString();
  } catch {
    return url;
  }
}

/** Data attributes read by LeadTracker (click and submit delegation). */
export function leadAttrs(
  event: LeadEventName,
  params: LeadParams,
): Record<string, string> {
  return {
    "data-lead-event": event,
    "data-company-slug": params.company_slug,
    "data-company-name": params.company_name,
    "data-city": params.city,
    "data-niche": params.niche,
  };
}

export function formLeadAttrs(params: LeadParams): Record<string, string> {
  return {
    "data-lead-form": "lead_form_submit",
    "data-company-slug": params.company_slug,
    "data-company-name": params.company_name,
    "data-city": params.city,
    "data-niche": params.niche,
  };
}
