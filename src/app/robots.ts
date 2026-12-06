import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: "https://shajalal-portfolio.vercel.app/sitemap.xml",
    host: "https://shajalal-portfolio.vercel.app",
  };
}
