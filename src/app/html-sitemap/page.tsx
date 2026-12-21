import type { Metadata } from "next";
import Link from "next/link";
import {
  BLOG_POSTS,
  BRAND_DIRECTORY,
  CATALOG_CATEGORIES,
  CATALOG_PRODUCTS,
} from "@/data";
import categoriesData from "@/data/categories.json";
import { getBrandsWithLiveCounts } from "@/data/catalog-feed";
import { buildQuoteMailtoHref } from "@/lib";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildMetadata,
  buildWebPageSchema,
} from "@/features/seo";

export const metadata: Metadata = buildMetadata({
  title: "HTML Sitemap | AllCompo Industrial Sourcing",
  description:
    "Complete navigable directory of AllCompo product categories, OEM brands, engineering guides, and quotation pages.",
  path: "/html-sitemap",
});

const CORE_PAGES = [
  { label: "Home", href: "/", note: "Overview, component discovery, 4-step RFQ process & FAQs" },
  { label: "About Us", href: "/about", note: "Technical verification & engineering standards" },
  {
    label: "Products Catalogue",
    href: "/products",
    note: `Search & filter ${categoriesData.totalProducts.toLocaleString()}+ components`,
  },
  {
    label: "Product Categories",
    href: "/categories",
    note: `${categoriesData.totalCategories} flat industrial categories`,
  },
  {
    label: "OEM Brands Directory",
    href: "/brands",
    note: `${BRAND_DIRECTORY.length} supported global manufacturers`,
  },
  { label: "Engineering & Procurement Blog", href: "/blog", note: "Technical sourcing guides" },
  { label: "Contact & Request Quotation", href: "/contact", note: "Direct RFQ & BOM intake desk" },
] as const;

const MACHINE_INDEXES = [
  { label: "XML Sitemap Index (/sitemap-index)", href: "/sitemap-index" },
  { label: "Core XML Sitemap (/sitemap.xml)", href: "/sitemap.xml" },
  { label: "LLM Overview (/llms.txt)", href: "/llms.txt" },
  { label: "Robots Policy (/robots.txt)", href: "/robots.txt" },
] as const;

export default function HtmlSitemapPage() {
  const brands = getBrandsWithLiveCounts();

  return (
    <main>
      <JsonLd
        data={[
          buildWebPageSchema({
            title: "HTML Sitemap | AllCompo Industrial Sourcing",
            description:
              "Complete navigable directory of AllCompo product categories, OEM brands, engineering guides, and quotation pages.",
            path: "/html-sitemap",
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "HTML Sitemap", path: "/html-sitemap" },
          ]),
        ]}
      />

      {/* Light-First Hero Header */}
      <section className="border-b border-[#dbeafe] bg-gradient-to-b from-[#eaf2ff] via-[#f6f9ff] to-white text-[#0f172a]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
          <nav aria-label="Breadcrumb" className="text-[11px] text-[#64748b]">
            <Link href="/" className="font-medium text-[#1d4ed8] hover:underline">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="font-semibold text-[#0f172a]">HTML Sitemap</span>
          </nav>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
            HTML Sitemap &amp; Site Directory
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#475569]">
            Complete crawlable index of product categories, indexed OEM components, supported
            manufacturers, technical articles, and quotation channels.
          </p>
        </div>
      </section>

      {/* Directory Grid */}
      <section className="bg-[#f4f7fb] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Core Pages */}
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-xs">
              <h2 className="border-b border-[#f1f5f9] pb-3 text-sm font-semibold text-[#0f172a]">
                Core Pages &amp; Quotation Channels
              </h2>
              <ul className="mt-4 space-y-3 text-xs">
                {CORE_PAGES.map((page) => (
                  <li key={page.href} className="flex flex-col gap-0.5">
                    <Link
                      href={page.href}
                      className="font-semibold text-[#0f172a] hover:text-[#1d4ed8] hover:underline"
                    >
                      {page.label}
                    </Link>
                    <span className="text-[11px] text-[#64748b]">{page.note}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-6 border-t border-[#f1f5f9] pt-4 text-[11px] font-semibold tracking-wider text-[#64748b] uppercase">
                Search &amp; AI Crawler Indexes
              </h3>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {MACHINE_INDEXES.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="inline-block rounded-md border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-1 font-mono text-[11px] text-[#334155] hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Categories */}
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3">
                <h2 className="text-sm font-semibold text-[#0f172a]">
                  Product Categories
                </h2>
                <Link href="/categories" className="text-[11px] font-semibold text-[#1d4ed8] hover:underline">
                  View Directory →
                </Link>
              </div>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {CATALOG_CATEGORIES.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/category/${cat.slug}`}
                      className="flex items-center justify-between rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs transition-colors hover:border-[#2563eb] hover:bg-white"
                    >
                      <span className="truncate font-medium text-[#0f172a]">{cat.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* OEM Brands */}
          <div className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3">
              <h2 className="text-sm font-semibold text-[#0f172a]">
                Supported OEM Brands
              </h2>
              <Link href="/brands" className="text-[11px] font-semibold text-[#1d4ed8] hover:underline">
                Filter by Sector →
              </Link>
            </div>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {brands.map((brand) => (
                <li key={brand.id}>
                  <Link
                    href={`/brands/${brand.slug}`}
                    className="flex items-center justify-between rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2 text-xs transition-colors hover:border-[#2563eb] hover:bg-white"
                  >
                    <span className="truncate font-medium text-[#0f172a]">{brand.name}</span>
                    <span className="ml-2 shrink-0 text-[10px] text-[#64748b]">
                      {brand.liveProductCount > 0 ? "Spares" : "RFQ"}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* Featured Products */}
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3">
                <h2 className="text-sm font-semibold text-[#0f172a]">
                  Featured Component Specifications
                </h2>
                <Link href="/products" className="text-[11px] font-semibold text-[#1d4ed8] hover:underline">
                  All Parts →
                </Link>
              </div>
              <ul className="mt-4 space-y-2.5 text-xs">
                {CATALOG_PRODUCTS.map((product) => (
                  <li
                    key={product.id}
                    className="flex items-center justify-between gap-3 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2.5"
                  >
                    <div className="min-w-0">
                      <Link
                        href={`/products/${product.slug}`}
                        className="block truncate font-semibold text-[#0f172a] hover:text-[#1d4ed8]"
                      >
                        {product.title}
                      </Link>
                      <span className="font-mono text-[10px] text-[#64748b]">
                        {product.manufacturer} · {product.mpn}
                      </span>
                    </div>
                    <a
                      href={buildQuoteMailtoHref({
                        mpn: product.mpn,
                        title: product.title,
                        brand: product.manufacturer,
                        category: product.category,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 text-[11px] font-semibold text-[#1d4ed8] hover:underline"
                    >
                      Quote →
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technical Blog Guides */}
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3">
                <h2 className="text-sm font-semibold text-[#0f172a]">
                  Engineering &amp; Procurement Guides ({BLOG_POSTS.length})
                </h2>
                <Link href="/blog" className="text-[11px] font-semibold text-[#1d4ed8] hover:underline">
                  All Guides →
                </Link>
              </div>
              <ul className="mt-4 space-y-2.5 text-xs">
                {BLOG_POSTS.map((post) => (
                  <li
                    key={post.id}
                    className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2.5"
                  >
                    <span className="text-[10px] font-semibold tracking-wider text-[#1d4ed8] uppercase">
                      {post.category}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="mt-0.5 block font-semibold text-[#0f172a] hover:text-[#1d4ed8]"
                    >
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Direct RFQ Funnel Banner */}
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-gradient-to-r from-[#0b2545] to-[#1d4ed8] p-6 text-white shadow-lg sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-semibold">
                Submit a Part Number or Multi-Line BOM for Formal Quotation
              </h2>
              <p className="mt-1 text-xs text-[#dbeafe]">
                Need an OEM cross-reference or NSN match not listed above? Our engineering desk
                quotes within 4–24 hours.
              </p>
            </div>
            <a
              href={buildQuoteMailtoHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 rounded-lg bg-white px-5 py-2.5 text-xs font-bold tracking-wider text-[#0b2545] uppercase transition-colors hover:bg-[#eff6ff]"
            >
              Request Quotation →
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
