import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getCoreSitemapEntries } from "@/features/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  return getCoreSitemapEntries();
}
