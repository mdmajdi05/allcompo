import { connection } from "next/server";
import productsManifest from "@/data/products/manifest.json";
import { buildAbsoluteUrl } from "@/features/seo";

export async function GET() {
  await connection();

  const sitemapLocs = [
    buildAbsoluteUrl("/sitemap.xml"),
    ...productsManifest.chunks.map((chunk) =>
      buildAbsoluteUrl(`/sitemaps/products/${chunk.chunk}.xml`)
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapLocs.map((loc) => `  <sitemap>\n    <loc>${loc}</loc>\n  </sitemap>`).join("\n")}
</sitemapindex>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate",
    },
  });
}
