import "server-only";
import type { Metadata } from "next";
import {
  BLOG_POSTS,
  BRAND_DIRECTORY,
  CATALOG_CATEGORIES,
  CATALOG_PRODUCTS,
} from "@/data";
import categoriesData from "@/data/categories.json";
import productsManifest from "@/data/products/manifest.json";
import {
  SITE_CONFIG,
  buildAbsoluteUrl,
  buildMetadata,
  getCoreSitemapEntries,
  getSiteUrl,
} from "@/features/seo";
import { collectPageSectionDetails } from "./collect-section-seo";
import { collectKeywordAudits } from "./collect-keywords-seo";
import type {
  SeoDetailsReport,
  SeoIssueItem,
  SeoPageType,
  SeoRouteRecord,
  SeoSchemaUsageItem,
  SeoTechnicalItem,
} from "../types";

interface RouteMetadataInput {
  id: string;
  path: string;
  slug: string;
  pageType: SeoPageType;
  source: string;
  metadata: Metadata;
  schemas: string[];
  expectsSchema?: boolean;
  expectsInSitemap?: boolean;
}

function formatRobotsValue(robotsMeta: Metadata["robots"]): string {
  if (!robotsMeta) return "Unavailable";
  if (typeof robotsMeta === "string") return robotsMeta;
  const indexStr = robotsMeta.index === false ? "noindex" : "index";
  const followStr = robotsMeta.follow === false ? "nofollow" : "follow";
  return `${indexStr}, ${followStr}`;
}

function extractOgImage(metadata: Metadata): string | null {
  const images = metadata.openGraph?.images;
  if (!images) return null;
  const first = Array.isArray(images) ? images[0] : images;
  if (!first) return null;
  if (typeof first === "string") return first;
  if (first instanceof URL) return first.toString();
  if ("url" in first) {
    return first.url instanceof URL ? first.url.toString() : first.url;
  }
  return null;
}

function toRecord(
  input: RouteMetadataInput,
  sitemapUrls: Set<string>
): SeoRouteRecord {
  const metaTitle =
    typeof input.metadata.title === "string" ? input.metadata.title : null;
  const metaDescription = input.metadata.description ?? null;
  const canonicalRaw = input.metadata.alternates?.canonical;
  const canonicalUrl = canonicalRaw
    ? canonicalRaw instanceof URL
      ? canonicalRaw.toString()
      : String(canonicalRaw)
    : null;
  const robotsText = formatRobotsValue(input.metadata.robots);
  const ogTitle =
    typeof input.metadata.openGraph?.title === "string"
      ? input.metadata.openGraph.title
      : null;
  const ogDescription = input.metadata.openGraph?.description ?? null;
  const ogImage = extractOgImage(input.metadata);
  const expectedUrl = buildAbsoluteUrl(input.path);
  const inSitemap = sitemapUrls.has(expectedUrl);
  const isNoIndex = robotsText.includes("noindex");

  const issues: string[] = [];
  if (!metaTitle) {
    issues.push("Missing meta title");
  } else if (metaTitle.length > 65) {
    issues.push(`Meta title is ${metaTitle.length} chars (recommended ≤ 65)`);
  }

  if (!metaDescription) {
    issues.push("Missing meta description");
  } else if (metaDescription.length > 165) {
    issues.push(`Meta description is ${metaDescription.length} chars (recommended ≤ 165)`);
  }

  if (!canonicalUrl) {
    issues.push("Missing canonical URL");
  }

  if (input.expectsSchema !== false && input.schemas.length === 0) {
    issues.push("No page-level JSON-LD schema declared");
  }

  if (input.expectsInSitemap !== false && !isNoIndex && !inSitemap) {
    issues.push("Indexable route missing from core sitemap.xml");
  }

  const status = isNoIndex
    ? "NoIndex"
    : issues.length > 0
      ? "Warning"
      : "Healthy";

  return {
    id: input.id,
    path: input.path,
    slug: input.slug,
    pageType: input.pageType,
    source: input.source,
    metaTitle,
    metaDescription,
    canonicalUrl,
    robots: robotsText,
    ogTitle,
    ogDescription,
    ogImage,
    schemas: input.schemas,
    inSitemap,
    status,
    issues,
  };
}

export function collectSeoDetails(): SeoDetailsReport {
  const siteUrl = getSiteUrl();
  const coreSitemapEntries = getCoreSitemapEntries();
  const sitemapUrls = new Set(coreSitemapEntries.map((entry) => entry.url));

  const inputs: RouteMetadataInput[] = [
    {
      id: "home",
      path: "/",
      slug: "/",
      pageType: "Home",
      source: "src/app/page.tsx",
      metadata: buildMetadata({
        title: `${SITE_CONFIG.shortName} | ${SITE_CONFIG.tagline}`,
        description: SITE_CONFIG.description,
        path: "/",
      }),
      schemas: ["Organization (Layout)", "WebSite (Layout)", "FAQPage", "HowTo"],
    },
    {
      id: "about",
      path: "/about",
      slug: "about",
      pageType: "About",
      source: "src/app/about/page.tsx",
      metadata: buildMetadata({
        title: "About Us | AllCompo Industrial Sourcing",
        description:
          "Dependable industrial procurement built on technical verification, traceable materials, and engineering-led quotation support.",
        path: "/about",
        image: "/images/turbine-3.webp",
      }),
      schemas: ["Organization (Layout)", "WebSite (Layout)", "AboutPage", "BreadcrumbList"],
    },
    {
      id: "contact",
      path: "/contact",
      slug: "contact",
      pageType: "Contact",
      source: "src/app/contact/page.tsx",
      metadata: buildMetadata({
        title: "Contact Procurement Desk | AllCompo",
        description:
          "Reach out to AllCompo Industrial Sourcing for quotations, OEM part verification, or supplier coordination.",
        path: "/contact",
      }),
      schemas: ["Organization (Layout)", "WebSite (Layout)", "ContactPage", "BreadcrumbList"],
    },
    {
      id: "blog-index",
      path: "/blog",
      slug: "blog",
      pageType: "Blog",
      source: "src/app/blog/page.tsx",
      metadata: buildMetadata({
        title: "Engineering & Procurement Blog | AllCompo",
        description:
          "Technical guides on OEM component identification, superalloy metallurgy, PLC compatibility, and industrial BOM sourcing.",
        path: "/blog",
      }),
      schemas: ["Organization (Layout)", "WebSite (Layout)", "CollectionPage", "BreadcrumbList"],
    },
    ...BLOG_POSTS.map((post) => ({
      id: `blog-${post.id}`,
      path: `/blog/${post.slug}`,
      slug: post.slug,
      pageType: "Blog" as const,
      source: "src/app/blog/[slug]/page.tsx",
      metadata: buildMetadata({
        title: `${post.shortTitle} | AllCompo Blog`,
        description: post.excerpt,
        path: `/blog/${post.slug}`,
        image: post.image,
        type: "article",
      }),
      schemas: ["Organization (Layout)", "WebSite (Layout)", "Article", "BreadcrumbList"],
    })),
    {
      id: "products-index",
      path: "/products",
      slug: "products",
      pageType: "Product",
      source: "src/app/products/page.tsx",
      metadata: buildMetadata({
        title: "Products Catalogue | AllCompo Industrial Sourcing",
        description: `Browse and filter ${categoriesData.totalProducts.toLocaleString()}+ OEM spare parts, automation hardware, turbine components, and process instrumentation across ${categoriesData.totalCategories} flat product categories.`,
        path: "/products",
        image: "/images/product-box.webp",
      }),
      schemas: [
        "Organization (Layout)",
        "WebSite (Layout)",
        "CollectionPage",
        "FAQPage",
        "BreadcrumbList",
      ],
    },
    ...CATALOG_PRODUCTS.map((product) => ({
      id: `product-${product.id}`,
      path: `/products/${product.slug}`,
      slug: product.slug,
      pageType: "Product" as const,
      source: "src/app/products/[slug]/page.tsx",
      metadata: buildMetadata({
        title: `${product.title} | AllCompo`,
        description: product.shortDescription,
        path: `/products/${product.slug}`,
        image: product.image,
      }),
      schemas: [
        "Organization (Layout)",
        "WebSite (Layout)",
        "Product",
        "FAQPage",
        "BreadcrumbList",
      ],
    })),
    {
      id: "categories-index",
      path: "/categories",
      slug: "categories",
      pageType: "Category",
      source: "src/app/categories/page.tsx",
      metadata: buildMetadata({
        title: "Categories | AllCompo Industrial Sourcing",
        description: `Browse ${categoriesData.totalCategories} flat product categories covering ${categoriesData.totalProducts.toLocaleString()} industrial, automation, electronic, aviation, and marine components.`,
        path: "/categories",
        image: "/images/turbine-4.webp",
      }),
      schemas: [
        "Organization (Layout)",
        "WebSite (Layout)",
        "CollectionPage",
        "FAQPage",
        "BreadcrumbList",
      ],
    },
    ...CATALOG_CATEGORIES.map((category) => ({
      id: `category-${category.id}`,
      path: `/category/${category.slug}`,
      slug: category.slug,
      pageType: "Category" as const,
      source: "src/app/category/[slug]/page.tsx",
      metadata: buildMetadata({
        title: `${category.title} | Categories | AllCompo`,
        description: category.description,
        path: `/category/${category.slug}`,
        image: category.image,
      }),
      schemas: [
        "Organization (Layout)",
        "WebSite (Layout)",
        "CollectionPage",
        "FAQPage",
        "BreadcrumbList",
      ],
    })),
    {
      id: "brands-index",
      path: "/brands",
      slug: "brands",
      pageType: "Brand",
      source: "src/app/brands/page.tsx",
      metadata: buildMetadata({
        title: "OEM Brands Directory | AllCompo Industrial Sourcing",
        description: `Explore ${BRAND_DIRECTORY.length} supported industrial OEM manufacturers for turbine components, automation hardware, valves, and instrumentation.`,
        path: "/brands",
      }),
      schemas: [
        "Organization (Layout)",
        "WebSite (Layout)",
        "CollectionPage",
        "FAQPage",
        "BreadcrumbList",
      ],
    },
    ...BRAND_DIRECTORY.map((brand) => {
      const fullTitle = `${brand.name} Industrial Parts & Spares | AllCompo`;
      const title =
        fullTitle.length <= 65
          ? fullTitle
          : `${brand.name} Parts & Spares | AllCompo`;

      return {
        id: `brand-${brand.id}`,
        path: `/brands/${brand.slug}`,
        slug: brand.slug,
        pageType: "Brand" as const,
        source: "src/app/brands/[slug]/page.tsx",
        metadata: buildMetadata({
          title,
          description: `${brand.name} (${brand.sector}) OEM spare parts, components, and technical quotation catalogue.`,
          path: `/brands/${brand.slug}`,
        }),
        schemas: [
          "Organization (Layout)",
          "WebSite (Layout)",
          "Brand",
          "CollectionPage",
          "FAQPage",
          "BreadcrumbList",
        ],
      };
    }),
    {
      id: "html-sitemap",
      path: "/html-sitemap",
      slug: "html-sitemap",
      pageType: "System",
      source: "src/app/html-sitemap/page.tsx",
      metadata: buildMetadata({
        title: "HTML Sitemap | AllCompo Industrial Sourcing",
        description:
          "Complete HTML directory of AllCompo product categories, OEM brands, featured specifications, technical guides, and quotation pages.",
        path: "/html-sitemap",
      }),
      schemas: ["Organization (Layout)", "WebSite (Layout)", "WebPage", "BreadcrumbList"],
    },
    {
      id: "custom-404",
      path: "/404",
      slug: "404",
      pageType: "System",
      source: "src/app/404/page.tsx",
      metadata: buildMetadata({
        title: "404 Page Not Found | AllCompo",
        description:
          "The requested page or reference was not found. Browse verified industrial products, categories, and supported OEM brands.",
        path: "/404",
        noIndex: true,
      }),
      schemas: ["Organization (Layout)", "WebSite (Layout)"],
      expectsSchema: false,
      expectsInSitemap: false,
    },
    {
      id: "seo-details",
      path: "/seo-details",
      slug: "seo-details",
      pageType: "System",
      source: "src/app/seo-details/page.tsx",
      metadata: buildMetadata({
        title: "SEO Details | AllCompo",
        description:
          "Read-only centralized SEO audit dashboard displaying metadata, canonicals, JSON-LD schemas, sitemaps, and technical SEO configurations.",
        path: "/seo-details",
        noIndex: true,
      }),
      schemas: ["Organization (Layout)", "WebSite (Layout)"],
      expectsSchema: false,
      expectsInSitemap: false,
    },
  ];

  const records = inputs.map((input) => toRecord(input, sitemapUrls));

  // Cross-route duplicate checks
  const slugCounts = new Map<string, string[]>();
  const titleCounts = new Map<string, string[]>();
  const descCounts = new Map<string, string[]>();

  for (const record of records) {
    const keySlug = `${record.pageType}:${record.slug}`;
    slugCounts.set(keySlug, [...(slugCounts.get(keySlug) ?? []), record.path]);
    if (record.metaTitle) {
      titleCounts.set(record.metaTitle, [...(titleCounts.get(record.metaTitle) ?? []), record.path]);
    }
    if (record.metaDescription) {
      descCounts.set(record.metaDescription, [
        ...(descCounts.get(record.metaDescription) ?? []),
        record.path,
      ]);
    }
  }

  const issues: SeoIssueItem[] = [];

  for (const record of records) {
    for (const msg of record.issues) {
      issues.push({
        id: `${record.id}-${msg}`,
        severity: "warning",
        category: msg.includes("title")
          ? "Meta Title"
          : msg.includes("description")
            ? "Meta Description"
            : msg.includes("canonical")
              ? "Canonical URL"
              : msg.includes("sitemap")
                ? "Sitemap"
                : "Schema",
        routePath: record.path,
        message: msg,
      });
    }
  }

  for (const [slugKey, paths] of slugCounts.entries()) {
    if (paths.length > 1) {
      issues.push({
        id: `dup-slug-${slugKey}`,
        severity: "warning",
        category: "Duplicate Slug",
        routePath: paths.join(", "),
        message: `Duplicate slug detected (${slugKey})`,
      });
    }
  }

  for (const [title, paths] of titleCounts.entries()) {
    if (paths.length > 1) {
      issues.push({
        id: `dup-title-${title}`,
        severity: "warning",
        category: "Duplicate Meta Title",
        routePath: paths.join(", "),
        message: `Duplicate meta title shared across ${paths.length} routes`,
      });
    }
  }

  for (const [desc, paths] of descCounts.entries()) {
    if (paths.length > 1) {
      issues.push({
        id: `dup-desc-${desc.slice(0, 24)}`,
        severity: "warning",
        category: "Duplicate Meta Description",
        routePath: paths.join(", "),
        message: `Duplicate meta description shared across ${paths.length} routes`,
      });
    }
  }

  // Site-wide technical checks
  if (siteUrl === "http://localhost:3000") {
    issues.push({
      id: "tech-localhost-site-url",
      severity: "warning",
      category: "Site URL / MetadataBase",
      routePath: "Global (NEXT_PUBLIC_SITE_URL)",
      message:
        "NEXT_PUBLIC_SITE_URL is currently using the fallback http://localhost:3000. Set your production HTTPS domain before deploying.",
    });
  }

  // Schema summary derived from actual route implementations
  const schemaMap: SeoSchemaUsageItem[] = [
    {
      schemaType: "Organization",
      scope: "Global (RootLayout)",
      routeCount: records.length,
      pagesUsedOn: "All pages via src/app/layout.tsx",
      notes: "Includes @id, logo, email, phone, ContactPoint, and knowsAbout entities.",
    },
    {
      schemaType: "WebSite",
      scope: "Global (RootLayout)",
      routeCount: records.length,
      pagesUsedOn: "All pages via src/app/layout.tsx",
      notes: "Includes SearchAction targeting /products?q={search_term_string}.",
    },
    {
      schemaType: "BreadcrumbList",
      scope: "All Sub-pages",
      routeCount: records.filter((r) => r.schemas.includes("BreadcrumbList")).length,
      pagesUsedOn: "About, Contact, Blog, Categories, Brands, Products, HTML Sitemap",
      notes: "Structured navigation hierarchy matching route breadcrumbs.",
    },
    {
      schemaType: "CollectionPage",
      scope: "Directory & Listing Pages",
      routeCount: records.filter((r) => r.schemas.includes("CollectionPage")).length,
      pagesUsedOn: "/blog, /products, /categories, /category/[slug], /brands, /brands/[slug]",
      notes: "Wraps ItemList elements for category, brand, product, and blog listings.",
    },
    {
      schemaType: "FAQPage",
      scope: "AEO Pages",
      routeCount: records.filter((r) => r.schemas.includes("FAQPage")).length,
      pagesUsedOn: "/, /products, /products/[slug], /categories, /category/[slug], /brands, /brands/[slug]",
      notes: "Backbone for Answer Engine Optimization with DOM-visible Q&A blocks.",
    },
    {
      schemaType: "Product",
      scope: "Curated Product Detail Pages",
      routeCount: CATALOG_PRODUCTS.length,
      pagesUsedOn: "/products/[slug] (curated specs in catalog.json)",
      notes: "Includes mpn, sku, Brand, PropertyValue specs, and RFQ Offer (without numeric price).",
    },
    {
      schemaType: "Brand",
      scope: "Manufacturer Pages",
      routeCount: BRAND_DIRECTORY.length,
      pagesUsedOn: "/brands/[slug]",
      notes: "Emits manufacturer name, description, logo URL, and canonical brand URL.",
    },
    {
      schemaType: "Article",
      scope: "Blog Articles",
      routeCount: BLOG_POSTS.length,
      pagesUsedOn: "/blog/[slug]",
      notes: "Emits headline, datePublished, dateModified, author, and publisher references.",
    },
    {
      schemaType: "HowTo",
      scope: "Home Page",
      routeCount: 1,
      pagesUsedOn: "/ (Four-Step Industrial Quotation Process)",
      notes: "Models the 4-step BOM/MPN RFQ workflow.",
    },
    {
      schemaType: "AboutPage / ContactPage / WebPage",
      scope: "Static Informational Pages",
      routeCount: 3,
      pagesUsedOn: "/about (AboutPage), /contact (ContactPage), /html-sitemap (WebPage)",
      notes: "Page-level semantic classification in addition to Organization & WebSite.",
    },
  ];

  const technical: SeoTechnicalItem[] = [
    {
      name: "sitemap.xml",
      endpointOrSetting: "/sitemap.xml (src/app/sitemap.ts)",
      configured: true,
      valueSummary: `${coreSitemapEntries.length} core URLs`,
      details: `Includes static routes, ${CATALOG_CATEGORIES.length} categories, ${BRAND_DIRECTORY.length} brands, ${BLOG_POSTS.length} blog guides, and ${CATALOG_PRODUCTS.length} featured product pages.`,
    },
    {
      name: "sitemap-index & Chunked Product Sitemaps",
      endpointOrSetting: "/sitemap-index & /sitemaps/products/[chunk].xml",
      configured: true,
      valueSummary: `${productsManifest.totalChunks} chunks (${productsManifest.totalProducts.toLocaleString()} raw MPNs)`,
      details:
        "Routes crawlers from /sitemap-index to /sitemap.xml plus chunked product XML sitemaps.",
    },
    {
      name: "llms.txt",
      endpointOrSetting: "/llms.txt",
      configured: true,
      valueSummary: "Enabled (text/plain; charset=utf-8)",
      details:
        "Exposes catalog categories, OEM brands, specs, and RFQ workflow for AI answer engines (GEO).",
    },
    {
      name: "metadataBase",
      endpointOrSetting: "src/app/layout.tsx (getSiteUrl())",
      configured: true,
      valueSummary: siteUrl,
      details:
        "Resolves from NEXT_PUBLIC_SITE_URL environment variable with http://localhost:3000 fallback.",
    },
    {
      name: "Google & Bing Verification",
      endpointOrSetting: "metadata.verification (src/app/layout.tsx)",
      configured: true,
      valueSummary: "Google & msvalidate.01 active",
      details:
        "Google Search Console and Bing Webmaster Tools verification meta tags are configured in root layout.",
    },
    {
      name: "HTML Sitemap",
      endpointOrSetting: "/html-sitemap (src/app/html-sitemap/page.tsx)",
      configured: true,
      valueSummary: "Active crawlable directory",
      details:
        "Internal linking hub listing pages, categories, brands, featured products, and blog posts.",
    },
    {
      name: "OpenGraph & Icons",
      endpointOrSetting: "/opengraph-image.png, /favicon.ico, /icon.png, /apple-icon.png",
      configured: true,
      valueSummary: "App Router image & icon files active",
      details: `Default OG image falls back to ${SITE_CONFIG.defaultOgImage}.`,
    },
  ];

  const chunkedProductUrls = categoriesData.totalProducts;
  const totalSitemapUrls = coreSitemapEntries.length + chunkedProductUrls;
  const pagesWithMetadata = records.filter((r) => Boolean(r.metaTitle && r.metaDescription)).length;
  const missingTitlesOrDescriptions = records.filter(
    (r) => !r.metaTitle || !r.metaDescription
  ).length;

  const pageSections = collectPageSectionDetails();
  const keywords = collectKeywordAudits(records, pageSections);

  return {
    generatedForSiteUrl: siteUrl,
    overview: {
      totalWebsiteUrls: records.length + chunkedProductUrls,
      inspectedRouteCount: records.length,
      chunkedProductUrls,
      pagesWithMetadata,
      missingTitlesOrDescriptions,
      totalSchemasImplemented: schemaMap.length,
      totalUrlsInSitemap: totalSitemapUrls,
      totalWarnings: issues.filter((i) => i.severity === "warning").length,
    },
    records,
    pageSections,
    schemas: schemaMap,
    technical,
    issues,
    keywords,
  };
}
