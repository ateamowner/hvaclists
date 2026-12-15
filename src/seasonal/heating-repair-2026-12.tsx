import Link from "next/link";
import { servicePath, site, type City } from "@/config/site";
import type { Faq } from "@/lib/content";
import { getListings } from "@/lib/listings";

/**
 * Winter heating block for the top /<city>/ac-repair/ pages (12/9 visibility
 * audit: these pages earn the clicks, but December demand is furnace and
 * heating repair). Drafted 2026-12-09 by Directory Publisher.
 *
 * Names only companies already listed on the same city's /furnace/ page
 * (data/listings.json, each with a City of Dayton heating registration and a
 * cited source). Company names link to BBB only. No new prices or ratings.
 * Tipp City and Miamisburg also get a CTR title, meta and intro (798 and 255
 * impressions, 0 clicks).
 */

type Ctr = { title: string; description: string; intro: string };

const ctr: Record<string, Ctr> = {
  "tipp-city-oh": {
    title: `Best HVAC Repair in Tipp City, OH: AC & Furnace (${site.year})`,
    description:
      "AC or furnace not working in Tipp City, OH? Compare McAfee, Korrect and Butler, each on the City of Dayton heating contractor list, with phones and sources.",
    intro:
      "Short version: for heating or cooling repair in Tipp City, three companies are listed on this page today, McAfee Heating & Air, Korrect Plumbing, Heating & Air Conditioning, and Butler Heating & Air Conditioning. Each lists Tipp City in its service area and is on the City of Dayton Registered Heating Contractors list. In winter, see the furnace and heating section below.",
  },
  "miamisburg-oh": {
    title: `Best HVAC Repair in Miamisburg, OH: AC & Furnace (${site.year})`,
    description:
      "AC or furnace not working in Miamisburg, OH? Compare McAfee, Korrect and Butler, each on the City of Dayton heating contractor list, with phones and sources.",
    intro:
      "Short version: for heating or cooling repair in Miamisburg, three companies are listed on this page today, McAfee Heating & Air, Korrect Plumbing, Heating & Air Conditioning, and Butler Heating & Air Conditioning. Each lists Miamisburg in its service area and is on the City of Dayton Registered Heating Contractors list. In winter, see the furnace and heating section below.",
  },
};

export function title(city: City): string | undefined {
  return ctr[city.slug]?.title;
}

export function description(city: City): string | undefined {
  return ctr[city.slug]?.description;
}

export function intro(city: City): string | undefined {
  return ctr[city.slug]?.intro;
}

function furnaceListings(city: City) {
  return getListings(city.slug, "furnace");
}

function joinAnd(names: string[]): string {
  if (names.length <= 1) return names[0] ?? "";
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
}

export function Section({ city }: { city: City }) {
  const listed = furnaceListings(city);
  const korrect = listed.some((item) => item.name.startsWith("Korrect"));
  return (
    <section id="heating-repair" className="mt-10">
      <h2 className="font-heading text-xl font-semibold sm:text-2xl">
        {`Furnace or heating repair in ${city.name} this winter`}
      </h2>
      <p className="mt-3 text-base leading-7">
        <strong>Short answer:</strong>{" "}
        {listed.length > 0
          ? `${listed.length} companies are listed on our ${city.name} furnace page: ${joinAnd(listed.map((item) => item.name))}. Each is on the City of Dayton Registered Heating Contractors list, and its card shows the registration number and our source.`
          : `We are still verifying furnace companies for ${city.name}. Send the form and say "no heat" or "furnace" so we can follow up.`}
      </p>
      {listed.length > 0 ? (
        <ul className="mt-3 list-disc space-y-1 pl-5 text-base leading-7">
          {listed.map((item) => (
            <li key={item.name}>
              {item.bbb_profile ? (
                <a
                  href={item.bbb_profile}
                  className="underline underline-offset-2"
                  rel="nofollow noopener"
                  target="_blank"
                >
                  {item.name}
                </a>
              ) : (
                item.name
              )}
              {` (${item.license_id})`}
            </li>
          ))}
        </ul>
      ) : null}
      {korrect ? (
        <p className="mt-3 text-base leading-7">
          Of these, Korrect&apos;s own site lists 24/7 emergency service. For
          the others, call ahead to confirm after-hours service.
        </p>
      ) : null}

      <h3 className="mt-6 font-heading text-lg font-semibold">
        Before you call (two minutes)
      </h3>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-7">
        <li>
          If a CO alarm is sounding or anyone feels sick, get everyone outside
          and call 911 first. If you smell gas, leave the house and call the gas
          utility&apos;s emergency line from outside.
        </li>
        <li>
          Thermostat set to Heat and above room temperature, with fresh
          batteries if it uses them.
        </li>
        <li>
          Furnace switch (it looks like a light switch near the unit) on, and
          the breaker not tripped.
        </li>
        <li>A clogged filter can choke airflow. Check it if it has been a while.</li>
      </ul>
      <p className="mt-4 text-base leading-7">
        Full furnace details, phones and the national repair and replacement
        ranges are on the{" "}
        <Link href={servicePath(city, "furnace")} className="underline underline-offset-2">
          {`${city.name} furnace page`}
        </Link>
        . No heat in a freeze tonight? Use the{" "}
        <Link
          href={servicePath(city, "emergency-hvac")}
          className="underline underline-offset-2"
        >
          {`${city.name} emergency HVAC page`}
        </Link>
        .
      </p>
    </section>
  );
}

export function faqs(city: City, base: Faq[]): Faq[] {
  const listed = furnaceListings(city);
  const added: Faq[] = [
    {
      question: `Who repairs furnaces in ${city.name}, OH?`,
      answer:
        listed.length > 0
          ? `${joinAnd(listed.map((item) => item.name))} are listed on our ${city.name} furnace page. Each is on the City of Dayton Registered Heating Contractors list. The order is not a rating. Call ahead to confirm after-hours service.`
          : `We are still verifying furnace companies for ${city.name}. Send the form and we will follow up, usually within one business day.`,
    },
    {
      question: `My furnace stopped working in ${city.name}. What should I check first?`,
      answer:
        "If a CO alarm is sounding or anyone feels sick, get outside and call 911. Otherwise check that the thermostat is set to Heat with fresh batteries, the furnace switch is on, the breaker is not tripped, and the filter is not clogged. If it still will not run, call a listed company and say \"no heat.\"",
    },
  ];
  return [...added, ...base];
}
