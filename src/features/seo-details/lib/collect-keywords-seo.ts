import "server-only";
import {
  BLOG_POSTS,
  BRAND_DIRECTORY,
  CATALOG_CATEGORIES,
  CATALOG_PRODUCTS,
} from "@/data";
import type {
  SeoKeywordAuditItem,
  SeoKeywordIntent,
  SeoKeywordPriority,
  SeoPageSectionGroup,
  SeoRouteRecord,
} from "../types";

interface KeywordAuditSource {
  keyword: string;
  intent: SeoKeywordIntent;
  priority: SeoKeywordPriority;
  targetPage: string;
  h1Override?: string;
  bodyOverride?: string;
}

const CORE_PAGE_INTENT: Record<string, { intent: SeoKeywordIntent; priority: SeoKeywordPriority }> = {
  "/": { intent: "commercial", priority: "high" },
  "/categories": { intent: "commercial", priority: "high" },
  "/products": { intent: "transactional", priority: "high" },
  "/brands": { intent: "informational", priority: "medium" },
  "/contact": { intent: "transactional", priority: "high" },
  "/blog": { intent: "informational", priority: "medium" },
  "/about": { intent: "navigational", priority: "low" },
  "/html-sitemap": { intent: "navigational", priority: "low" },
};

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9&]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function countExactPhraseMatches(haystack: string, phrase: string): number {
  const normHaystack = normalizeText(haystack);
  const normPhrase = normalizeText(phrase);
  if (!normHaystack || !normPhrase) return 0;

  const pattern = new RegExp(`(?:^|\\s)${escapeRegex(normPhrase)}(?=\\s|$)`, "g");
  let count = 0;
  while (pattern.exec(normHaystack) !== null) {
    count++;
  }
  return count;
}

function resolveSectionGroupForPath(
  targetPage: string,
  pageSections: SeoPageSectionGroup[]
): SeoPageSectionGroup | null {
  let pageId: string | null = null;
  if (targetPage === "/") pageId = "home";
  else if (targetPage === "/about") pageId = "about";
  else if (targetPage === "/products") pageId = "products";
  else if (targetPage.startsWith("/products/")) pageId = "product-detail";
  else if (targetPage === "/categories") pageId = "categories";
  else if (targetPage.startsWith("/category/")) pageId = "category-detail";
  else if (targetPage === "/brands") pageId = "brands";
  else if (targetPage.startsWith("/brands/")) pageId = "brand-detail";
  else if (targetPage === "/blog") pageId = "blog";
  else if (targetPage.startsWith("/blog/")) pageId = "blog-detail";
  else if (targetPage === "/contact") pageId = "contact";
  else if (targetPage === "/html-sitemap") pageId = "html-sitemap";

  if (!pageId) return null;
  return pageSections.find((g) => g.pageId === pageId) ?? null;
}

function collectGroupTextParts(group: SeoPageSectionGroup | null): {
  h1Text: string;
  allText: string;
} {
  if (!group) {
    return { h1Text: "", allText: "" };
  }

  const h1List: string[] = [];
  const textBlocks: string[] = [];

  for (const section of group.sections) {
    h1List.push(...section.h1);
    textBlocks.push(
      ...section.h1,
      ...section.h2,
      ...section.h3,
      ...section.h4,
      ...section.p,
      ...section.internalLinks.map((l) => l.label),
      ...section.externalLinks.map((l) => l.label)
    );
  }

  return {
    h1Text: h1List.join(" "),
    allText: textBlocks.join(" "),
  };
}

function buildWebsiteKeywordSources(pageSections: SeoPageSectionGroup[]): KeywordAuditSource[] {
  const sources: KeywordAuditSource[] = [];
  const seen = new Set<string>();

  const pushUnique = (item: KeywordAuditSource) => {
    const key = `${item.targetPage}::${normalizeText(item.keyword)}`;
    if (!item.keyword.trim() || seen.has(key)) return;
    seen.add(key);
    sources.push(item);
  };

  // 1. Core/static pages: pull targetKeywords from every section of each core page
  for (const group of pageSections) {
    const coreMeta = CORE_PAGE_INTENT[group.pagePath];
    if (!coreMeta) continue;
    for (const section of group.sections) {
      for (const kw of section.targetKeywords) {
        pushUnique({
          keyword: kw.toLowerCase(),
          intent: coreMeta.intent,
          priority: coreMeta.priority,
          targetPage: group.pagePath,
        });
      }
    }
  }

  // 2. All 20 Categories
  for (const category of CATALOG_CATEGORIES) {
    pushUnique({
      keyword: category.title.toLowerCase(),
      intent: "transactional",
      priority: "high",
      targetPage: `/category/${category.slug}`,
      h1Override: category.title,
      bodyOverride: `${category.title} ${category.description}`,
    });
  }

  // 3. All Featured Products
  for (const product of CATALOG_PRODUCTS) {
    pushUnique({
      keyword: product.title.toLowerCase(),
      intent: "transactional",
      priority: "high",
      targetPage: `/products/${product.slug}`,
      h1Override: product.title,
      bodyOverride: `${product.title} ${product.mpn} ${product.manufacturer} ${product.category} ${product.shortDescription}`,
    });
  }

  // 4. All Blog Posts
  for (const post of BLOG_POSTS) {
    pushUnique({
      keyword: post.shortTitle.toLowerCase(),
      intent: "informational",
      priority: "medium",
      targetPage: `/blog/${post.slug}`,
      h1Override: post.title,
      bodyOverride: `${post.title} ${post.shortTitle} ${post.category} ${post.excerpt}`,
    });
  }

  // 5. All 704 Brands
  for (const brand of BRAND_DIRECTORY) {
    pushUnique({
      keyword: brand.name.toLowerCase(),
      intent: "commercial",
      priority: brand.inCatalog ? "high" : "low",
      targetPage: `/brands/${brand.slug}`,
      h1Override: `${brand.name} Industrial Parts & Spares`,
      bodyOverride: `${brand.name} ${brand.sector} ${brand.name} OEM spare parts, components, and technical quotation catalogue.`,
    });
  }

  return sources;
}

/**
 * Audits keywords across the entire website (core pages, all 20 categories,
 * featured products, blog posts, and all 704 OEM brands) for exact phrase matches
 * across metadata, H1, opening 100 words, URL slug, and page density.
 */
export function collectKeywordAudits(
  records: SeoRouteRecord[],
  pageSections: SeoPageSectionGroup[]
): SeoKeywordAuditItem[] {
  const recordByPath = new Map<string, SeoRouteRecord>();
  for (const record of records) {
    recordByPath.set(record.path, record);
  }

  const groupTextCache = new Map<string, { h1Text: string; allText: string }>();
  for (const group of pageSections) {
    groupTextCache.set(group.pageId, collectGroupTextParts(group));
  }

  const sources = buildWebsiteKeywordSources(pageSections);

  return sources.map((spec, idx) => {
    const record = recordByPath.get(spec.targetPage);
    const group = resolveSectionGroupForPath(spec.targetPage, pageSections);
    const cachedGroupText = group
      ? (groupTextCache.get(group.pageId) ?? { h1Text: "", allText: "" })
      : { h1Text: "", allText: "" };

    const h1Text = spec.h1Override ?? cachedGroupText.h1Text;
    const combinedText = spec.bodyOverride
      ? `${spec.bodyOverride} ${cachedGroupText.allText}`
      : cachedGroupText.allText;

    const words = normalizeText(combinedText).split(" ").filter(Boolean);
    const opening100Words = words.slice(0, 100).join(" ");
    const totalWords = words.length;

    const titleText = record?.metaTitle ?? "";
    const descText = record?.metaDescription ?? "";
    const slugText = spec.targetPage.replace(/[-/]+/g, " ");

    const inTitle = countExactPhraseMatches(titleText, spec.keyword) > 0;
    const inDescription = countExactPhraseMatches(descText, spec.keyword) > 0;
    const inH1 = countExactPhraseMatches(h1Text, spec.keyword) > 0;
    const inOpening100Words = countExactPhraseMatches(opening100Words, spec.keyword) > 0;
    const inUrlSlug = countExactPhraseMatches(slugText, spec.keyword) > 0;

    const uses = countExactPhraseMatches(combinedText, spec.keyword);
    const phraseWordCount = normalizeText(spec.keyword).split(" ").filter(Boolean).length;
    const densityPercent =
      totalWords > 0
        ? Number((((uses * phraseWordCount) / totalWords) * 100).toFixed(2))
        : 0;

    return {
      id: `kw-${idx + 1}`,
      keyword: spec.keyword,
      intent: spec.intent,
      priority: spec.priority,
      targetPage: spec.targetPage,
      inTitle,
      inDescription,
      inH1,
      inOpening100Words,
      inUrlSlug,
      uses,
      densityPercent,
    };
  });
}
