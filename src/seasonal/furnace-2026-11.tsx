import Link from "next/link";
import { servicePath, type City } from "@/config/site";
import type { Faq } from "@/lib/content";
import type { CostGuideContent } from "./index";

/**
 * Furnace-season block, drafted 2026-11-01 by SEO & AEO Desk
 * (seo-tracking/refresh/2026-11-01/02-hvaclists-furnace-season.md).
 * National figures only. Every line keeps the source link from the draft.
 */

const src = {
  newFurnace: {
    label: "Angi, How Much Does a New Furnace Cost in 2026?",
    href: "https://www.angi.com/articles/how-much-does-it-cost-install-new-furnace.htm",
  },
  repair: {
    label: "Angi, Furnace repair cost 2026",
    href: "https://www.angi.com/articles/how-much-does-common-furnace-repair-cost.htm",
  },
  inspection: {
    label: "Angi, Furnace inspection cost 2026",
    href: "https://www.angi.com/articles/furnace-inspection-cost.htm",
  },
  irs: {
    label: "IRS, Energy Efficient Home Improvement Credit",
    href: "https://www.irs.gov/credits-deductions/energy-efficient-home-improvement-credit",
  },
  tariff: {
    label: "CenterPoint Energy Ohio gas tariff, P.U.C.O. No. 5",
    href: "https://assets.centerpointenergy.com/api/public/content/ohio-gas-tariff-2028-ohio-gas-tariff-2028?v=cfadbee2",
  },
  sale: {
    label: "CenterPoint Energy, sale completed Oct 1, 2026",
    href: "https://investors.centerpointenergy.com/news-releases/news-release-details/centerpoint-energy-completes-sale-its-ohio-natural-gas-business",
  },
  transition: {
    label: "National Fuel, Ohio transition",
    href: "https://www.nationalfuel.com/corporate/ohio-transition/",
  },
  aesEfficiency: {
    label: "AES Ohio, end of mandated energy efficiency programs",
    href: "https://www.aes-ohio.com/mandated-end-energy-efficiency-programs",
  },
  nfRebates: {
    label: "National Fuel, about the rebate program",
    href: "https://www.nationalfuel.com/utility/about-the-rebate-program/",
  },
  resolv: {
    label: "Resolv, Ohio HVAC rebates in 2027 (sources reviewed Dec 8, 2026)",
    href: "https://www.resolvrebates.com/blog/ohio-hvac-rebates-2027",
  },
} as const;

/**
 * Cities on the "Locations served" list (Sheet No. 3) of the CenterPoint Energy
 * Ohio gas tariff, as listed in the draft — now National Fuel's Ohio service
 * area. The utility paragraph shows only here.
 */
const CENTERPOINT_TARIFF_CITIES = new Set([
  "Dayton",
  "Kettering",
  "Beavercreek",
  "Centerville",
  "Huber Heights",
  "Fairborn",
  "Miamisburg",
  "Xenia",
  "Vandalia",
  "Springfield",
  "Tipp City",
  "Oakwood",
  "West Carrollton",
  "Trotwood",
  "Englewood",
  "Riverside",
  "Moraine",
  "Bellbrook",
  "Springboro",
  "Troy",
  "Clayton",
  "Brookville",
]);

function onCenterPointTariff(city: City): boolean {
  return city.stateAbbr === "OH" && CENTERPOINT_TARIFF_CITIES.has(city.name);
}

export function costGuide(city: City): CostGuideContent {
  return {
    heading: `Cost guide (national ranges, not a ${city.name} survey)`,
    paragraphs: [
      "New furnace installed: national average about $4,814; most homeowners pay $2,823–$6,897. Natural gas furnace installed: $3,800–$10,000 (Angi 2026 by-type table).",
      `These are national published ranges, not a ${city.name}-area survey. HVACLists does not invent city-specific dollar amounts. Permits, old-unit removal and ductwork can add to a replacement; ask for each as its own line on a written quote.`,
    ],
    citation: src.newFurnace,
    extraCitations: [
      {
        ...src.repair,
        line: "Furnace repair: national average about $318; most pay $133–$505, with a published range of $64–$1,475.",
      },
      {
        ...src.inspection,
        line: "Inspection and tune-up: basic inspection about $80–$100; an advanced inspection with cleaning and tune-up about $125–$200.",
      },
    ],
  };
}

function Cite({ label, href }: { label: string; href: string }) {
  return (
    <cite className="not-italic">
      Source:{" "}
      <a
        href={href}
        className="underline underline-offset-2"
        rel="noopener noreferrer"
        target="_blank"
      >
        {label}
      </a>
      .
    </cite>
  );
}

export function Section({ city }: { city: City }) {
  return (
    <div id="furnace-credit-rebates" className="mt-6">
      <h3 className="font-heading text-lg font-semibold">
        Federal furnace tax credit: ended after 2025
      </h3>
      <p className="mt-2 text-base leading-7">
        The Energy Efficient Home Improvement Credit (which covered qualifying
        natural gas furnaces up to $600 per item) could be claimed “for
        improvements made through December 31, 2025.” A furnace installed in
        2026 or later does not qualify. If a quote mentions a federal furnace tax
        credit, ask the company to explain it in writing. <Cite {...src.irs} />
      </p>

      <div id="furnace-rebates-2027">
        <h3 className="mt-6 font-heading text-lg font-semibold">
          Furnace and heat pump rebates in {city.name} for 2027
        </h3>
        <p className="mt-2 text-base leading-7">
          <strong>Short answer:</strong> For most {city.name} homeowners there
          is no utility or federal rebate to subtract from a 2027 furnace or
          heat pump quote. Budget for the full installed price, and ask about
          income-based help if it applies.
        </p>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-base leading-7">
          <li>
            <strong>Federal tax credit:</strong> The Energy Efficient Home
            Improvement Credit (25C) does not apply to equipment placed in
            service after December 31, 2025. <Cite {...src.irs} />
          </li>
          <li>
            <strong>AES Ohio (electric):</strong> “In compliance with Ohio
            House Bill 6, AES Ohio energy efficiency programs ended December
            31, 2020.” <Cite {...src.aesEfficiency} />
          </li>
          {onCenterPointTariff(city) ? (
            <li>
              <strong>
                National Fuel (Dayton-area gas since the October 1, 2026 sale
                by CenterPoint):
              </strong>{" "}
              National Fuel&apos;s rebate page describes its WeatherWise
              Savings Program for “residential customers in Western New York”
              and lists no Ohio program.{" "}
              <cite className="not-italic">
                Sources:{" "}
                <a
                  href={src.nfRebates.href}
                  className="underline underline-offset-2"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {src.nfRebates.label}
                </a>
                {" · "}
                <a
                  href={src.transition.href}
                  className="underline underline-offset-2"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {src.transition.label}
                </a>
                {" · "}
                <a
                  href={src.sale.href}
                  className="underline underline-offset-2"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  {src.sale.label}
                </a>
                .
              </cite>
            </li>
          ) : null}
          <li>
            <strong>
              Ohio&apos;s federally funded home energy rebates (Home Energy
              Savings Program):
            </strong>{" "}
            not launched. As of a December 8, 2026 review of the Ohio
            Department of Development page, the state was still awaiting U.S.
            Department of Energy approval of its application, submitted
            November 12, 2024. <Cite {...src.resolv} />
          </li>
          <li>
            <strong>Income-based help:</strong> HEAP and the Winter Crisis
            Program can help with heating bills and, for Winter Crisis,
            emergencies. See{" "}
            <Link
              href={servicePath(city.slug, "emergency-hvac")}
              className="underline underline-offset-2"
            >
              help paying for heat in Ohio on the {city.name} emergency HVAC
              page
            </Link>
            .
          </li>
        </ul>
        <p className="mt-3 text-base leading-7">
          If a quote shows a “rebate” or “tax credit” line for a {city.name}{" "}
          furnace installed in 2027, ask the contractor in writing which
          program it is and who pays it.
        </p>
      </div>

      {onCenterPointTariff(city) ? (
        <>
          <h3 className="mt-6 font-heading text-lg font-semibold">
            Gas utility rebates: check before you buy
          </h3>
          <p className="mt-2 text-base leading-7">
            Gas service in {city.name} comes from National Fuel, which bought
            CenterPoint Energy&apos;s Ohio natural gas business (formerly
            Vectren Energy Delivery of Ohio). The sale closed on October 1,
            2026. Accounts moved over automatically, and rates are still
            regulated by the Public Utilities Commission of Ohio. For service,
            billing or gas emergencies, call National Fuel at 1-800-838-0933.{" "}
            <cite className="not-italic">
              Sources:{" "}
              <a
                href={src.sale.href}
                className="underline underline-offset-2"
                rel="noopener noreferrer"
                target="_blank"
              >
                {src.sale.label}
              </a>
              {" · "}
              <a
                href={src.transition.href}
                className="underline underline-offset-2"
                rel="noopener noreferrer"
                target="_blank"
              >
                {src.transition.label}
              </a>
              .
            </cite>
          </p>
          <p className="mt-3 text-base leading-7">
            Before you buy a high-efficiency furnace, check National Fuel&apos;s
            current Ohio rebate terms and ask the installer whether they apply
            an instant discount. HVACLists does not quote a rebate amount here.
          </p>
        </>
      ) : null}

      <h3 className="mt-6 font-heading text-lg font-semibold">
        When to call now vs. book a tune-up
      </h3>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-base leading-7">
        <li>
          No heat in freezing weather, a gas smell, or a carbon monoxide alarm:
          treat it as an emergency. For a gas smell, leave the house and call the
          gas utility’s emergency line from outside.
        </li>
        <li>
          Furnace runs but short-cycles, or the house won’t reach the set
          temperature: book a diagnostic this week.
        </li>
        <li>
          No problems, but no service in over a year: book a tune-up before the
          first long cold snap.
        </li>
      </ul>
    </div>
  );
}

function isCostQuestion(faq: Faq): boolean {
  return faq.question.startsWith("What does ") && faq.question.includes(" cost in ");
}

export function faqs(city: City, base: Faq[]): Faq[] {
  const cost: Faq = {
    question: `What does a furnace cost in ${city.name}?`,
    answer: `HVACLists does not publish a ${city.name}-specific price. National published figures from Angi (2026): a new furnace installed averages about $4,814 (most pay $2,823–$6,897), a natural gas furnace installed runs $3,800–$10,000, and furnace repair averages about $318. The federal furnace tax credit ended after December 31, 2025, per the IRS. Get a written quote from a company that has looked at your system.`,
  };
  const credit: Faq = {
    question: `Is there still a tax credit or rebate for a new furnace in ${city.name}?`,
    answer: onCenterPointTariff(city)
      ? "The federal Energy Efficient Home Improvement Credit only covered improvements made through December 31, 2025 (IRS). A furnace installed in 2026 or later does not qualify. Gas utility rebates may exist. Since National Fuel took over CenterPoint's Ohio gas business on October 1, 2026, check National Fuel's current Ohio rebate terms before you buy."
      : "The federal Energy Efficient Home Improvement Credit only covered improvements made through December 31, 2025 (IRS). A furnace installed in 2026 or later does not qualify. Gas utility rebates may exist, so check your gas utility’s current rebate terms before you buy.",
  };
  const rebates: Faq = {
    question: `Are there furnace rebates in ${city.name} in 2027?`,
    answer: onCenterPointTariff(city)
      ? "For most homes, no. The federal 25C credit ended for equipment placed in service after 2025, AES Ohio's efficiency programs ended December 31, 2020, National Fuel's rebate program is for Western New York customers, and Ohio's federally funded rebate program had not launched as of December 2026. Income-qualified households can look at HEAP and the Winter Crisis Program."
      : "For most homes, no. The federal 25C credit ended for equipment placed in service after 2025, AES Ohio's efficiency programs ended December 31, 2020, and Ohio's federally funded rebate program had not launched as of December 2026. Income-qualified households can look at HEAP and the Winter Crisis Program.",
  };
  const out: Faq[] = [];
  let placed = false;
  for (const faq of base) {
    if (!placed && isCostQuestion(faq)) {
      out.push(cost, credit, rebates);
      placed = true;
    } else {
      out.push(faq);
    }
  }
  if (!placed) out.push(cost, credit, rebates);
  return out;
}
