import type { Metadata } from "next";
import { AdSlot } from "@/components/ad-slot";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { Disclosure } from "@/components/disclosure";
import { FaqList } from "@/components/faq-list";
import { HeroSplit } from "@/components/hero-split";
import { NearbyCityLinks } from "@/components/internal-links";
import { HubListingsBlock } from "@/components/hub-listings-block";
import { JsonLd } from "@/components/json-ld";
import { QuoteFormLoader } from "@/components/quote-form-loader";
import { TrustStrip } from "@/components/trust-strip";
import {
  cities,
  cityPath,
  getCity,
  getService,
  servicePath,
  services,
  site,
  hubTitle,
} from "@/config/site";
import { profileForListing, profilePath } from "@/lib/company-profiles";
import { hubFaqs, hubIntro, serviceCardBlurb } from "@/lib/content";
import { getCityCompanies } from "@/lib/listings";
import {
  faqPageSchema,
  hubBreadcrumbs,
  hubListingsItemListSchema,
  publisherLocalBusiness,
} from "@/lib/schema";
import { shareMeta } from "@/lib/share-meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = getCity(citySlug);
  if (!city) return {};

  const title = hubTitle(city);
  const description = `${site.name} directory hub for ${city.name}. Open AC repair, furnace, HVAC installation, and emergency pages. Not a contractor.`;
  return {
    title,
    description,
    alternates: { canonical: cityPath(city) },
    ...shareMeta(title, description, cityPath(city)),
  };
}

export default async function CityHubPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: citySlug } = await params;
  const city = getCity(citySlug);
  if (!city) notFound();

  const acRepair = getService("ac-repair");
  const questions = hubFaqs(city);
  const intro = hubIntro(city);
  // Dayton hub only: unique verified companies already listed on Dayton service pages.
  const hubListings =
    city.slug === "dayton-oh"
      ? getCityCompanies(
          city.slug,
          services.map((service) => service.slug)
        )
      : [];
  const itemList = hubListingsItemListSchema(city, hubListings, (listing) => {
    const profile = profileForListing(listing.name);
    return profile ? profilePath(profile) : null;
  });

  return (
    <article className="relative isolate mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-screen -translate-x-1/2 opacity-80"
      />
      <JsonLd
        data={[
          publisherLocalBusiness(city),
          faqPageSchema(questions),
          hubBreadcrumbs(city),
          ...(itemList ? [itemList] : []),
        ]}
      />
      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: cityPath(city), label: `${city.name}, ${city.stateAbbr}` },
        ]}
      />

      <div className="mt-4">
        <HeroSplit
          form={
            acRepair ? (
              <QuoteFormLoader city={city} service={acRepair} />
            ) : null
          }
        >
          <p className="type-label font-medium text-primary">{city.state}</p>
          <h1 className="mt-2 font-heading tracking-tight">
            {`HVAC in ${city.name}, ${city.stateAbbr}`}
          </h1>
          {intro.map((paragraph) => (
            <p key={paragraph} className="mt-4">
              {paragraph}
            </p>
          ))}
          {city.slug === "dayton-oh" ? (
            <p className="mt-4">
              Comparing companies? See our{" "}
              <Link href="/best-hvac-companies-dayton-oh-2027/" className="underline">
                best HVAC companies in Dayton for 2027
              </Link>{" "}
              list, every one checked against the city registry.
            </p>
          ) : null}
          <Disclosure className="mt-4" />
        </HeroSplit>
      </div>

      <TrustStrip className="mt-10" />

      <HubListingsBlock
        listings={hubListings}
        heading={`HVAC companies in ${city.name}`}
      />

      <h2 className="mt-10 font-heading text-xl font-semibold">
        {`Services in ${city.name}`}
      </h2>
      <ul className="mt-3 grid gap-3">
        {services.map((service) => (
          <li key={service.slug}>
            <Link
              href={servicePath(city, service)}
              className="block rounded-[14px] border border-border bg-card px-4 py-3 hover:border-primary"
            >
              <span className="font-medium">
                Best {service.name} in {city.name}, {site.year}
              </span>
              <span className="mt-1 block text-sm text-muted-foreground">
                {serviceCardBlurb(city, service)}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <FaqList faqs={questions} />
      <AdSlot />
          <NearbyCityLinks city={city} />
    </article>
  );
}
