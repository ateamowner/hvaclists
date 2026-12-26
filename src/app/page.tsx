import type { Metadata } from "next";
import { AdSlot } from "@/components/ad-slot";
import { CitySearchGrid } from "@/components/city-search-grid";
import { Disclosure } from "@/components/disclosure";
import { FaqList } from "@/components/faq-list";
import { ForProsBand } from "@/components/for-pros-band";
import { HeroSplit } from "@/components/hero-split";
import { JsonLd } from "@/components/json-ld";
import { QuoteFormLoader } from "@/components/quote-form-loader";
import { TrustStrip } from "@/components/trust-strip";
import {
  cities,
  liveCitySlugs,
  servicePath,
  services,
  site,
} from "@/config/site";
import { homeFaqs } from "@/lib/content";
import {
  faqPageSchema,
  organizationSchema,
  websiteSchema,
} from "@/lib/schema";
import { shareMeta } from "@/lib/share-meta";
import { HeroArt } from "@/theme/hero-art";
import { IdentityLine } from "@/components/identity-line";
import Link from "next/link";

const title = `Best HVAC Companies in Dayton & Miami Valley | ${site.name}`;
const description =
  site.description;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  ...shareMeta(title, description, "/"),
};

export default function HomePage() {
  const live = cities.filter((city) => liveCitySlugs.includes(city.slug));
  const questions = homeFaqs();

  return (
    <div className="w-full">
      <JsonLd
        data={[
          websiteSchema(),
          organizationSchema(),
          faqPageSchema(questions),
        ]}
      />
      <div className="relative isolate overflow-hidden">
        <HeroArt />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
        <HeroSplit form={<QuoteFormLoader />}>
          <h1 className="font-heading tracking-tight text-balance">
            AC out? Start with a real local request.
          </h1>
          <p className="type-serif mt-5 max-w-xl text-[22px] leading-[1.25] text-foreground/90 sm:text-[26px]">
            {site.name} is a directory, not a contractor. Paid spots are labeled.
          </p>
          <Disclosure className="mt-3 max-w-2xl" />
        </HeroSplit>
        </div>
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6">
      <TrustStrip className="mt-10" />

      <section id="about-this-directory" className="mt-10 max-w-3xl">
        <IdentityLine />
        <p className="mt-3 text-base leading-7">
          Comparing Dayton HVAC companies?{" "}
          <Link href="/best-hvac-companies-dayton-oh-2027/" className="underline">
            Best HVAC companies in Dayton, OH (2027)
          </Link>{" "}
          lists every company we checked, A to Z. Full method:{" "}
          <Link href="/how-we-list/" className="underline">
            how we list companies
          </Link>
          .
        </p>
      </section>

      <section id="cities" className="mt-14">
        <h2 className="font-heading text-2xl font-semibold">Cities</h2>
        <p className="mt-2 max-w-2xl text-base text-muted-foreground">
          Live markets only. Search by city name, we do not invent listings.
        </p>
        <div className="mt-6">
          <CitySearchGrid
            cities={live.map((city) => ({
              slug: city.slug,
              name: city.name,
              stateAbbr: city.stateAbbr,
              href: servicePath(city, "ac-repair"),
            }))}
          />
        </div>
      </section>

      <ForProsBand />

      <FaqList faqs={questions} />

      <section className="mt-14">
        <h2 className="font-heading text-2xl font-semibold">
          What is on a city page
        </h2>
        <ol className="mt-4 grid gap-3 md:grid-cols-2">
          {[
            `A locked H1: Best {Service} in {City}, ${site.year}`,
            "A disclosure that this is a directory and paid spots are labeled",
            "How to choose: license, local jobs, written scope, reviews with addresses, who shows up, warranty, emergency vs planned",
            "National cost ranges cited to Angi, not a local survey",
            "Five FAQs that match the on-page questions in FAQPage JSON-LD",
            "Listings from a data file, or an empty state with the quote form plus a Featured and For Pros path, no invented companies",
          ].map((item) => (
            <li
              key={item}
              className="rounded-[14px] border border-border bg-card px-4 py-3 text-sm leading-6"
            >
              {item}
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14">
        <h2 className="font-heading text-2xl font-semibold">Services we index</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {services.map((service) => (
            <li key={service.slug}>
              <span className="font-medium">{service.name}.</span>{" "}
              <span className="text-muted-foreground">{service.blurb}</span>
            </li>
          ))}
        </ul>
      </section>
      <AdSlot />
      </div>
    </div>
  );
}
