import type { MetadataRoute } from "next";
import { getAppEnvironment, getSiteUrl } from "@/lib/env";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = getSiteUrl();
  const isProd = getAppEnvironment() === "production";

  if (!isProd) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/staff/", "/api/", "/thank-you", "/booking-confirmed"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
