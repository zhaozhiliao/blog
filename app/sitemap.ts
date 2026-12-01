import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "@/lib/site";
import { getSiteMapSections } from "@/lib/site-map";

export default function sitemap(): MetadataRoute.Sitemap {
  return getSiteMapSections().flatMap(section => section.links.map(({ href }) => ({
    url: href === "/" ? SITE_ORIGIN : `${SITE_ORIGIN}${href}`,
  })));
}
