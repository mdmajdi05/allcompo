import type { MetadataRoute } from "next";
import {
  BLOG_POSTS,
  BRAND_DIRECTORY,
  CATALOG_CATEGORIES,
  CATALOG_PRODUCTS,
} from "@/data";
import { buildAbsoluteUrl } from "@/features/seo";

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/products", changeFrequency: "daily", priority: 0.9 },
  { path: "/categories", changeFrequency: "weekly", priority: 0.9 },
  { path: "/brands", changeFrequency: "weekly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/html-sitemap", changeFrequency: "weekly", priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: buildAbsoluteUrl(route.path),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const categoryEntries: MetadataRoute.Sitemap = CATALOG_CATEGORIES.map((category) => ({
    url: buildAbsoluteUrl(`/category/${category.slug}`),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const brandEntries: MetadataRoute.Sitemap = BRAND_DIRECTORY.map((brand) => ({
    url: buildAbsoluteUrl(`/brands/${brand.slug}`),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const blogEntries: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: buildAbsoluteUrl(`/blog/${post.slug}`),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const featuredProductEntries: MetadataRoute.Sitemap = CATALOG_PRODUCTS.map((product) => ({
    url: buildAbsoluteUrl(`/products/${product.slug}`),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [
    ...staticEntries,
    ...categoryEntries,
    ...brandEntries,
    ...blogEntries,
    ...featuredProductEntries,
  ];
}
