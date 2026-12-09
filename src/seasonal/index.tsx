import type { ReactNode } from "react";
import type { City, Service } from "@/config/site";
import type { costGuideCopy, Faq } from "@/lib/content";
import * as noHeat202611 from "./no-heat-2026-11";
import * as furnace202611 from "./furnace-2026-11";
import * as heatingRepair202612 from "./heating-repair-2026-12";
import { seasonalRegistry } from "./registry";

export type CostGuideContent = ReturnType<typeof costGuideCopy>;

/**
 * A seasonal block: optional cost-guide replacement, section, and FAQ edits.
 * A block may also override the page title and meta description, and add one
 * intro paragraph. Each override renders nothing unless the page is listed in
 * registry.ts, so pages without a block keep the shared template output.
 */
export type SeasonalBlock = {
  costGuide?: (city: City) => CostGuideContent;
  Section?: (props: { city: City }) => ReactNode;
  faqs?: (city: City, base: Faq[]) => Faq[];
  title?: (city: City) => string | undefined;
  description?: (city: City) => string | undefined;
  intro?: (city: City) => string | undefined;
};

const blocks: Record<string, SeasonalBlock> = {
  "no-heat-2026-11": noHeat202611,
  "furnace-2026-11": furnace202611,
  "heating-repair-2026-12": heatingRepair202612,
};

function blockFor(city: City, service: Service): SeasonalBlock | undefined {
  const id = seasonalRegistry[`${city.slug}:${service.slug}`];
  return id ? blocks[id] : undefined;
}

/** Replacement or extended cost guide for a listed page, or undefined to keep the default. */
export function seasonalCostGuide(
  city: City,
  service: Service
): CostGuideContent | undefined {
  return blockFor(city, service)?.costGuide?.(city);
}

/** FAQ list for the page (visible list and FAQPage JSON-LD use the same array). */
export function seasonalFaqs(city: City, service: Service, base: Faq[]): Faq[] {
  const block = blockFor(city, service);
  return block?.faqs ? block.faqs(city, base) : base;
}

export function SeasonalSection({ city, service }: { city: City; service: Service }) {
  const Section = blockFor(city, service)?.Section;
  return Section ? <Section city={city} /> : null;
}

/** Page title override from the block, if the block sets one for this city. */
export function seasonalTitle(city: City, service: Service): string | undefined {
  return blockFor(city, service)?.title?.(city);
}

/** Meta description override from the block, if the block sets one. */
export function seasonalDescription(city: City, service: Service): string | undefined {
  return blockFor(city, service)?.description?.(city);
}

/** One extra intro paragraph from the block, if the block sets one. */
export function seasonalIntro(city: City, service: Service): string | undefined {
  return blockFor(city, service)?.intro?.(city);
}
