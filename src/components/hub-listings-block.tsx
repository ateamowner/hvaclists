import Link from "next/link";
import { site } from "@/config/site";
import { companyLeadParams, leadAttrs } from "@/lib/tracking";
import { profileForListing, profilePath } from "@/lib/company-profiles";
import type { Listing } from "@/types/listing";

const TIER_LABEL: Record<Listing["tier"], string> = {
  featured: "Featured (paid placement)",
  exclusive: "Exclusive (paid placement)",
  standard: "Listing",
};

/** BBB profile first, Google Business profile only when no BBB profile was verified. Never the company website. */
export function hubDirectoryProfile(
  listing: Listing
): { url: string; label: string } | null {
  if (listing.bbb_profile) {
    return { url: listing.bbb_profile, label: `View ${listing.name} on BBB` };
  }
  if (listing.google_profile) {
    return {
      url: listing.google_profile,
      label: `View ${listing.name} on Google`,
    };
  }
  return null;
}

/**
 * City hub listing cards. Outbound links go only to the company's BBB or Google
 * Business profile; the only other link is the internal profile page on this site.
 */
export function HubListingsBlock({
  listings,
  heading,
}: {
  listings: Listing[];
  heading: string;
}) {
  if (!listings.length) return null;
  return (
    <section id="listings" className="mt-10">
      <h2 className="font-heading text-xl font-semibold sm:text-2xl">{heading}</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        {site.name} does not invent company names, phone numbers, or licenses.
        Each company below is already listed on a {site.name} service page for
        this city. Featured spots are paid and labeled.{" "}
        <Link href="/how-we-list/" className="underline underline-offset-2">
          How we list companies
        </Link>
      </p>
      <ul className="mt-4 space-y-3">
        {listings.map((listing) => {
          const profile = hubDirectoryProfile(listing);
          const internal = profileForListing(listing.name);
          return (
            <li
              key={listing.name}
              className="rounded-[14px] border border-border bg-card p-4 shadow-[0_12px_32px_rgba(19,32,43,.10)]"
            >
              <div className="flex flex-wrap items-center gap-2">
                {listing.tier !== "standard" ? (
                  <span
                    className={
                      listing.tier === "featured"
                        ? "rounded-full bg-accent px-2 py-0.5 text-xs font-semibold text-accent-foreground"
                        : "rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground"
                    }
                  >
                    {TIER_LABEL[listing.tier]}
                  </span>
                ) : (
                  <span className="text-xs font-medium text-muted-foreground">
                    {TIER_LABEL.standard}
                  </span>
                )}
              </div>
              <h3 className="mt-2 font-heading text-lg font-semibold">
                {profile ? (
                  <a
                    href={profile.url}
                    className="hover:underline"
                    rel="nofollow noopener"
                    target="_blank"
                    {...leadAttrs("lead_profile", companyLeadParams(listing.name, listing.city_slug))}
                  >
                    {listing.name}
                  </a>
                ) : (
                  listing.name
                )}
              </h3>
              {listing.blurb ? (
                <p className="mt-1 text-sm text-muted-foreground">{listing.blurb}</p>
              ) : null}
              <dl className="mt-3 grid gap-1 text-sm">
                {listing.areas_served.length > 0 ? (
                  <div>
                    <dt className="inline font-medium">Areas served: </dt>
                    <dd className="inline">{listing.areas_served.join(", ")}</dd>
                  </div>
                ) : null}
                {listing.phone ? (
                  <div>
                    <dt className="inline font-medium">Phone: </dt>
                    <dd className="inline">
                      <a
                        href={`tel:${listing.phone.replace(/\D/g, "")}`}
                        className="underline"
                        {...leadAttrs("lead_call", companyLeadParams(listing.name, listing.city_slug))}
                      >
                        {listing.phone}
                      </a>
                    </dd>
                  </div>
                ) : null}
                {listing.license_id ? (
                  <div>
                    <dt className="inline font-medium">License: </dt>
                    <dd className="inline">{listing.license_id}</dd>
                  </div>
                ) : null}
              </dl>
              {profile ? (
                <p className="mt-3">
                  <a
                    href={profile.url}
                    className="text-sm font-medium underline underline-offset-2"
                    rel="nofollow noopener"
                    target="_blank"
                    {...leadAttrs("lead_profile", companyLeadParams(listing.name, listing.city_slug))}
                  >
                    {profile.label}
                  </a>
                </p>
              ) : null}
              {internal ? (
                <p className="mt-3">
                  <a
                    href={profilePath(internal)}
                    className="text-sm font-medium underline underline-offset-2"
                  >
                    {`${listing.name.replace(/, Inc\.$/, "")} profile: licenses, services, areas`}
                  </a>
                </p>
              ) : null}
              <p className="mt-3">
                <a
                  href="#quote"
                  className="text-sm font-medium underline-offset-2 hover:underline"
                >
                  Request a quote and mention this listing
                </a>
              </p>
            </li>
          );
        })}
      </ul>
      <p className="mt-4 text-xs leading-5 text-muted-foreground">
        {site.name} does not copy star ratings or review counts. When a
        company has a BBB or Google Business profile we could verify, the
        card links to that profile.
      </p>
    </section>
  );
}
