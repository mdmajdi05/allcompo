import type { MetadataRoute } from "next";
import { buildAbsoluteUrl } from "@/features/seo";

export default function robots(): MetadataRoute.Robots {
  const disallow = ["/api/", "/_next/"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow,
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "OAI-SearchBot",
          "GPTBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Applebot-Extended",
        ],
        allow: "/",
        disallow,
      },
    ],
    sitemap: [buildAbsoluteUrl("/sitemap-index"), buildAbsoluteUrl("/sitemap.xml")],
  };
}
