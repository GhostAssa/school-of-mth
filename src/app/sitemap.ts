import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

/** sitemap.xml: the site is a single page. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.meta.url, changeFrequency: "weekly", priority: 1 }];
}
