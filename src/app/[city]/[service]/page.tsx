import type { Metadata } from "next";
import { AdSlot } from "@/components/ad-slot";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CostGuide } from "@/components/cost-guide";
import { Disclosure } from "@/components/disclosure";
import { FaqList } from "@/components/faq-list";
import { HeroSplit } from "@/components/hero-split";
import { HowToChoose } from "@/components/how-to-choose";
import {
  NearbyCityLinks,
  RelatedServiceLinks,
} from "@/components/internal-links";
import { JsonLd } from "@/components/json-ld";
import { ListingsBlock } from "@/components/listings-block";
import { QuoteFormLoader } from "@/components/quote-form-loader";
import { TrustStrip } from "@/components/trust-strip";
import {
  cities,
  cityPath,
  getCity,
  getService,
  lockedH1,
  MIN_INDEXABLE_LISTINGS,
  plainTitle,
  pageTitle,
  servicePath,
  services,
  site,
} from "@/config/site";
import {
  costGuideCopy,
  faqs,
  howToChoose,
  introParagraphs,
  metaDescription,
} from "@/lib/content";
import { getListings } from "@/lib/listings";
import {
  faqPageSchema,
  listingsItemListSchema,
  publisherLocalBusiness,
  servicePageBreadcrumbs,
} from "@/lib/schema";
import { shareMeta } from "@/lib/share-meta";
import {
  SeasonalSection,
  seasonalCostGuide,
  seasonalDescription,
  seasonalFaqs,
  seasonalIntro,
  seasonalTitle,
} from "@/seasonal";

export const dynamicParams = false;

export function generateStaticParams() {
  return cities.flatMap((city) =>
    services.map((service) => ({
      city: city.slug,
      service: service.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string; service: string }>;
}): Promise<Metadata> {
  const { city: citySlug, service: serviceSlug } = await params;
  const city = getCity(citySlug);
  const service = getService(serviceSlug);
  if (!city || !service) return {};

  const thin =
    getListings(city.slug, service.slug).length < MIN_INDEXABLE_LISTINGS;
  const title = thin
    ? plainTitle(service, city)
    : seasonalTitle(city, service) ?? pageTitle(service, city);
  const description =
    seasonalDescription(city, service) ?? metaDescription(city, service);
  return {
    title,
    ...(thin ? { robots: { index: false, follow: true } } : {}),
    description,
    alternates: { canonical: servicePath(city, service) },
    ...shareMeta(title, description, servicePath(city, service)),
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ city: string; service: string }>;
}) {
  const { city: citySlug, service: serviceSlug } = await params;
  const city = getCity(citySlug);
  const service = getService(serviceSlug);
  if (!city || !service) notFound();

  const listingsForHeading = getListings(city.slug, service.slug);
  const heading =
    listingsForHeading.length < MIN_INDEXABLE_LISTINGS
      ? plainTitle(service, city)
      : lockedH1(service, city);
  const blockIntro = seasonalIntro(city, service);
  const intro = blockIntro
    ? [blockIntro, ...introParagraphs(city, service)]
    : introParagraphs(city, service);
  const choose = howToChoose(city, service);
  const cost = seasonalCostGuide(city, service) ?? costGuideCopy(city);
  const questions = seasonalFaqs(city, service, faqs(city, service));
  const listings = getListings(city.slug, service.slug);
  const empty = listings.length === 0;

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
          servicePageBreadcrumbs(city, service),
          listingsItemListSchema(city, service, listings),
        ].filter(Boolean)}
      />

      <Breadcrumbs
        items={[
          { href: "/", label: "Home" },
          { href: cityPath(city), label: `${city.name}, ${city.stateAbbr}` },
          { href: servicePath(city, service), label: service.name },
        ]}
      />

      <div className="mt-4">
        <HeroSplit form={<QuoteFormLoader city={city} service={service} />}>
          <p className="type-label font-medium text-primary">
            {city.name}, {city.stateAbbr}
          </p>
          <h1 className="mt-2 font-heading tracking-tight text-balance">
            {heading}
          </h1>
          <p className="mt-3 rounded-md border border-border bg-muted/60 px-3 py-2 text-sm">
            {site.disclosure}
          </p>
          <Disclosure className="mt-3" />
          {intro.map((paragraph) => (
            <p key={paragraph} className="mt-4">
              {paragraph}
            </p>
          ))}
        </HeroSplit>
      </div>

      <TrustStrip className="mt-10" />

      {empty ? <ListingsBlock listings={listings} /> : null}

      <HowToChoose content={choose} />
      <CostGuide content={cost} />
      <SeasonalSection city={city} service={service} />
      <FaqList faqs={questions} />
      {empty ? null : <ListingsBlock listings={listings} />}
      <AdSlot />
      <RelatedServiceLinks city={city} current={service} />
      <NearbyCityLinks city={city} serviceSlug={service.slug} />
    </article>
  );
}
