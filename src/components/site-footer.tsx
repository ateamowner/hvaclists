import Link from "next/link";
import { cities, liveCitySlugs, servicePath, site } from "@/config/site";
import { Disclosure } from "@/components/disclosure";
import { LogoIcon, Wordmark } from "@/theme/logo-mark";

export function SiteFooter() {
  const live = cities.filter((city) => liveCitySlugs.includes(city.slug));

  return (
    <footer className="mt-auto border-t border-border bg-card/50">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-2.5 text-[22px]">
            <LogoIcon size={28} />
            <Wordmark />
          </p>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            {site.tagline} Featured spots are paid and labeled. We do not invent
            companies or city-specific prices.
          </p>
          <Disclosure className="mt-3" />
        </div>
        <div>
          <p className="type-eyebrow">Live cities</p>
          <ul className="mt-2 space-y-1 text-sm">
            {live.map((city) => (
              <li key={city.slug}>
                <Link
                  href={servicePath(city, "ac-repair")}
                  className="underline-offset-2 hover:underline"
                >
                  {city.name}, {city.stateAbbr} AC repair
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="type-eyebrow">Site</p>
          <ul className="mt-2 space-y-1 text-sm">
            <li>
              <Link href="/companies/" className="hover:underline">
                Company profiles
              </Link>
            </li>
            <li>
              <Link href="/for-pros/" className="hover:underline">
                For HVAC companies
              </Link>
            </li>
            <li>
              <Link href="/how-we-list/" className="hover:underline">
                How we list companies
              </Link>
            </li>
            <li>
              <Link href="/about/" className="hover:underline">
                About
              </Link>
            </li>
            <li>
              <Link href="/contact/" className="hover:underline">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/privacy/" className="hover:underline">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/terms/" className="hover:underline">
                Terms
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border px-4 py-4 text-center text-xs text-muted-foreground">
        © {site.copyrightYear} {site.legalName}. A directory, not a contractor.
      </div>
    </footer>
  );
}
