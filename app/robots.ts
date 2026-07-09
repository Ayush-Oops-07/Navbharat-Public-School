import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = "https://www.navbharatpublicschool.in";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/nps-admin"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
