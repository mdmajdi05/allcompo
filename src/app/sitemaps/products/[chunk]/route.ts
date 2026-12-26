import type { NextRequest } from "next/server";
import { connection } from "next/server";
import { getProductChunkItems, toSlug } from "@/data/catalog-feed";
import productsManifest from "@/data/products/manifest.json";
import { buildAbsoluteUrl } from "@/features/seo";

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ chunk: string }> }
) {
  await connection();
  const { chunk } = await params;
  const cleaned = chunk.replace(/\.xml$/i, "");
  const chunkNumber = Number(cleaned);

  if (
    !Number.isInteger(chunkNumber) ||
    chunkNumber < 1 ||
    chunkNumber > productsManifest.totalChunks
  ) {
    return new Response("Sitemap chunk not found", { status: 404 });
  }

  const rawItems = getProductChunkItems(chunkNumber);
  const seenSlugs = new Set<string>();
  const urlEntries: string[] = [];

  for (const item of rawItems) {
    const slug = toSlug(item.partNumberSlug || item.partNumber);
    if (!slug || seenSlugs.has(slug)) continue;
    seenSlugs.add(slug);

    const loc = escapeXml(buildAbsoluteUrl(`/products/${slug}`));
    const lastmodTag =
      item.lastmod && /^\d{4}-\d{2}-\d{2}$/.test(item.lastmod)
        ? `<lastmod>${item.lastmod}</lastmod>`
        : "";

    urlEntries.push(
      `  <url><loc>${loc}</loc>${lastmodTag}<changefreq>monthly</changefreq><priority>0.6</priority></url>`
    );
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries.join("\n")}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "no-store, no-cache, must-revalidate",
    },
  });
}
