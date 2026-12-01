import type { MetadataRoute } from "next";
import {
  absoluteUrl,
  cities,
  cityPath,
  servicePath,
  services,
} from "@/config/site";

import { getListings } from "@/lib/listings";
import { companyProfiles, profilePath } from "@/lib/company-profiles";
import { MIN_INDEXABLE_LISTINGS } from "@/config/site";
import {
  cityPageLastmod,
  homePageLastmod,
  servicePageLastmod,
  staticPageLastmod,
} from "@/lib/lastmod";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/privacy/", "/about/", "/contact/", "/terms/", "/for-pros/", "/best-hvac-companies-dayton-oh-2027/", "/how-we-list/", "/sources/"].map((path) => ({
    url: absoluteUrl(path),
    lastModified:
      path === "/"
        ? homePageLastmod()
        : staticPageLastmod(`src/app${path}page.tsx`),
    changeFrequency: "weekly" as const,
    priority: path === "/" ? 1 : 0.4,
  }));

  const cityRoutes = cities.flatMap((city) => [
    {
      url: absoluteUrl(cityPath(city)),
      lastModified: cityPageLastmod(
        city.slug,
        services.map((service) => service.slug)
      ),
      changeFrequency: "weekly" as const,
      priority: city.status === "live" ? 0.8 : 0.4,
    },
    ...services
      .filter(
        (service) =>
          getListings(city.slug, service.slug).length >= MIN_INDEXABLE_LISTINGS
      )
      .map((service) => ({
      url: absoluteUrl(servicePath(city, service)),
      lastModified: servicePageLastmod(city.slug, service.slug),
      changeFrequency: "weekly" as const,
      priority:
        city.status === "live" && service.slug === "ac-repair" ? 0.9 : 0.5,
    })),
  ]);

  const profileLastmod = staticPageLastmod("data/company-profiles.json");
  const profileRoutes = [
    {
      url: absoluteUrl("/companies/"),
      lastModified: profileLastmod,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    },
    ...companyProfiles.map((profile) => ({
      url: absoluteUrl(profilePath(profile)),
      lastModified: profileLastmod,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];

  return [...staticRoutes, ...cityRoutes, ...profileRoutes];
}
