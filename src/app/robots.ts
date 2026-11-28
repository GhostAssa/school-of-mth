import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

/** robots.txt: index the site, keep the internal flyer renderer out. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/promo" },
    sitemap: `${site.meta.url}/sitemap.xml`,
  };
}
