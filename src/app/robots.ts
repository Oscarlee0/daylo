import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/site";

const base = siteUrl;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/unsubscribe" }],
    sitemap: `${base}/sitemap.xml`,
  };
}
