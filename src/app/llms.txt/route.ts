import {
  BLOG_POSTS,
  BRAND_DIRECTORY,
  CATALOG_CATEGORIES,
  CATALOG_PRODUCTS,
} from "@/data";
import categoriesData from "@/data/categories.json";
import { SITE_CONFIG, buildAbsoluteUrl } from "@/features/seo";

export async function GET() {
  const namedBrands = BRAND_DIRECTORY.filter((b) => b.slug !== "various");

  const lines = [
    `# ${SITE_CONFIG.name}`,
    "",
    `> ${SITE_CONFIG.description} Orders are fulfilled exclusively on a formal Request-for-Quotation (RFQ) basis with single-SKU responses in ~4 business hours and multi-line BOMs in 24–48 hours.`,
    "",
    "## Sourcing & Quotation Overview",
    `- Catalog Scale: ${categoriesData.totalCategories} flat categories, ${categoriesData.totalProducts.toLocaleString()} indexed part numbers, ${BRAND_DIRECTORY.length} supported OEM brands`,
    `- Order Basis: Formal technical quotation (RFQ) — EXW, FOB, CIF, or DDP terms`,
    `- Traceability & QA: EN 10204 3.1 material certificates, Certificates of Conformance (CoC), dimensional inspection, NSN/CAGE cross-referencing`,
    `- Engineering & Quotation Desk: ${SITE_CONFIG.email} · ${SITE_CONFIG.phone}`,
    "",
    "## Key Pages",
    `- [Home](${buildAbsoluteUrl("/")}): Overview, component discovery, 4-step quotation workflow, and sourcing FAQs`,
    `- [About](${buildAbsoluteUrl("/about")}): Engineering verification standards, operator advantages, and QA capabilities`,
    `- [Full Product Catalogue](${buildAbsoluteUrl("/products")}): Search and filter ${categoriesData.totalProducts.toLocaleString()} OEM & NSN parts`,
    `- [Product Categories](${buildAbsoluteUrl("/categories")}): Directory of all ${categoriesData.totalCategories} flat product categories`,
    `- [OEM Brands Directory](${buildAbsoluteUrl("/brands")}): Index of ${BRAND_DIRECTORY.length} supported industrial manufacturers`,
    `- [Engineering & Procurement Blog](${buildAbsoluteUrl("/blog")}): Technical specification and sourcing guides`,
    `- [Contact & Request Quotation](${buildAbsoluteUrl("/contact")}): Direct RFQ intake and supplier coordination`,
    `- [HTML Sitemap](${buildAbsoluteUrl("/html-sitemap")}): Complete navigable site index`,
    "",
    `## Product Categories (${CATALOG_CATEGORIES.length})`,
    ...CATALOG_CATEGORIES.map(
      (cat) =>
        `- [${cat.title}](${buildAbsoluteUrl(`/category/${cat.slug}`)}) (${cat.productCount.toLocaleString()} parts): ${cat.description}`
    ),
    "",
    `## Supported OEM Brands (${namedBrands.length})`,
    ...namedBrands.map(
      (brand) =>
        `- [${brand.name}](${buildAbsoluteUrl(`/brands/${brand.slug}`)}) — ${brand.sector} (${brand.origin})`
    ),
    "",
    "## Featured Technical Specifications",
    ...CATALOG_PRODUCTS.map(
      (product) =>
        `- [${product.title} (${product.mpn})](${buildAbsoluteUrl(`/products/${product.slug}`)}) by ${product.manufacturer}: ${product.shortDescription}`
    ),
    "",
    "## Technical Guides",
    ...BLOG_POSTS.map(
      (post) =>
        `- [${post.title}](${buildAbsoluteUrl(`/blog/${post.slug}`)}) (${post.category}): ${post.excerpt}`
    ),
    "",
    "## Extended Context & Sitemaps",
    `- [Full LLM Knowledge Base (llms-full.txt)](${buildAbsoluteUrl("/llms-full.txt")})`,
    `- [Sitemap Index](${buildAbsoluteUrl("/sitemap-index")})`,
    `- [Core XML Sitemap](${buildAbsoluteUrl("/sitemap.xml")})`,
    `- [Robots Policy](${buildAbsoluteUrl("/robots.txt")})`,
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
