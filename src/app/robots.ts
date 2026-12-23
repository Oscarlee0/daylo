import type { MetadataRoute } from "next";

const base = process.env.SITE_URL ?? "https://yourdomain.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: "/unsubscribe" }],
    sitemap: `${base}/sitemap.xml`,
  };
}
