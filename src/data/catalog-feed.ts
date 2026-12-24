import "server-only";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { BRAND_DIRECTORY, CATALOG_CATEGORIES, CATALOG_PRODUCTS } from "./index";
import categoriesData from "./categories.json";
import productsManifest from "./products/manifest.json";
import catalogMetaJson from "./products/meta.json";
import { getProductImage } from "@/lib/product-images";
import type { BrandDirectoryItem, CatalogProduct, ProductCategoryItem } from "@/types";

export interface RawProductItem {
  partNumber: string;
  partNumberSlug: string;
  category: string;
  categorySlug: string;
  manufacturer: string | null;
  manufacturerSlug: string | null;
  nsn: string | null;
  url: string;
  lastmod: string | null;
}

export interface UnifiedProductItem {
  id: string;
  slug: string;
  mpn: string;
  manufacturer: string;
  category: string;
  categorySlug: string;
  title: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  nsn: string | null;
  attributes: string[];
}

export type ProductSortOption = "relevance" | "name-asc" | "manufacturer-asc";

export interface BrandWithCount extends BrandDirectoryItem {
  liveProductCount: number;
}

export interface HomeDataSnapshot {
  totalCategories: number;
  totalProducts: number;
  categories: ProductCategoryItem[];
  sampleProducts: RawProductItem[];
}

interface CatalogMeta {
  generatedAt: string;
  totalExtractedProducts: number;
  categoryCounts: Record<string, number>;
  manufacturerCounts: Record<string, number>;
  categoryChunks: Record<string, number[]>;
  manufacturerChunks: Record<string, number[]>;
  brandCounts: Record<string, number>;
  topBrandsByCategory: Record<
    string,
    Array<{ name: string; slug: string; count: number }>
  >;
}

const CATALOG_META = catalogMetaJson as unknown as CatalogMeta;

const BRAND_ALIASES: Record<string, string[]> = {
  ge: ["general electric", "ge general electric"],
  "ge-fanuc": ["ge fanuc", "gefanuc"],
  "allen-bradley": ["allen bradley", "allen-bradley"],
  "itt-goulds": ["itt", "itt goulds"],
  siemens: ["siemens"],
  abb: ["abb"],
  honeywell: ["honeywell"],
  fluke: ["fluke"],
  swagelok: ["swagelok"],
  ametek: ["ametek"],
  woodward: ["woodward"],
  baldor: ["baldor"],
  fanuc: ["fanuc"],
  vicor: ["vicor"],
  airpax: ["airpax"],
  "atlas-copco": ["atlas copco"],
};

const cachedSlugs = new Map<string, string>();
const cachedMfrMatches = new Map<string, boolean>();

let cachedBrandsWithCounts: BrandWithCount[] | null = null;
let cachedUnifiedProducts: UnifiedProductItem[] | null = null;
let cachedAllExtractedProducts: RawProductItem[] | null = null;

const chunkCache = new Map<number, RawProductItem[]>();
const CHUNK_CACHE_LIMIT = 16;
const slugBucketCache = new Map<string, Record<string, number>>();
const SLUG_BUCKET_CACHE_LIMIT = 32;
const mfrFilterInfoCache = new Map<
  string,
  { names: string[]; total: number; chunks: number[] }
>();
const MFR_FILTER_CACHE_LIMIT = 64;

export function toSlug(value: string): string {
  const existing = cachedSlugs.get(value);
  if (existing !== undefined) return existing;
  const computed = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (cachedSlugs.size < 300000) {
    cachedSlugs.set(value, computed);
  }
  return computed;
}

function readChunkItems<T>(relFile: string): T[] {
  const fullPath = path.join(process.cwd(), "src", "data", relFile);
  if (!fs.existsSync(fullPath)) return [];
  const parsed = JSON.parse(fs.readFileSync(fullPath, "utf8")) as { items?: T[] };
  return parsed.items ?? [];
}

/** Reads a single numbered product chunk (1-based) for chunked XML sitemap generation. */
export function getProductChunkItems(chunkNumber: number): RawProductItem[] {
  const chunkMeta = productsManifest.chunks.find((c) => c.chunk === chunkNumber);
  if (!chunkMeta) return [];
  return readChunkItems<RawProductItem>(chunkMeta.file);
}

function getChunk(chunkNumber: number): RawProductItem[] {
  const cached = chunkCache.get(chunkNumber);
  if (cached) {
    // Refresh LRU position.
    chunkCache.delete(chunkNumber);
    chunkCache.set(chunkNumber, cached);
    return cached;
  }
  const items = getProductChunkItems(chunkNumber);
  chunkCache.set(chunkNumber, items);
  if (chunkCache.size > CHUNK_CACHE_LIMIT) {
    const oldestKey = chunkCache.keys().next().value;
    if (oldestKey !== undefined) chunkCache.delete(oldestKey);
  }
  return items;
}

function getAllChunkNumbers(): number[] {
  return productsManifest.chunks.map((chunk) => chunk.chunk);
}

function loadSlugChunk(slug: string): number | undefined {
  const bucketKey = crypto.createHash("sha1").update(slug).digest("hex").slice(0, 2);
  let bucket = slugBucketCache.get(bucketKey);
  if (!bucket) {
    const bucketPath = path.join(
      process.cwd(),
      "src",
      "data",
      "products",
      "slug-index",
      `${bucketKey}.json`
    );
    if (!fs.existsSync(bucketPath)) return undefined;
    bucket = JSON.parse(fs.readFileSync(bucketPath, "utf8")) as Record<string, number>;
    slugBucketCache.set(bucketKey, bucket);
    if (slugBucketCache.size > SLUG_BUCKET_CACHE_LIMIT) {
      const oldestKey = slugBucketCache.keys().next().value;
      if (oldestKey !== undefined) slugBucketCache.delete(oldestKey);
    }
  }
  return bucket[slug];
}

export function getAllExtractedProducts(): RawProductItem[] {
  if (cachedAllExtractedProducts) return cachedAllExtractedProducts;
  const items: RawProductItem[] = [];
  for (const chunk of productsManifest.chunks) {
    items.push(...readChunkItems<RawProductItem>(chunk.file));
  }
  cachedAllExtractedProducts = items;
  return items;
}

export function matchesManufacturer(
  productMfr: string | null | undefined,
  brandFilter: string
): boolean {
  if (!productMfr) return false;
  const cacheKey = `${productMfr}\0${brandFilter}`;
  const cached = cachedMfrMatches.get(cacheKey);
  if (cached !== undefined) return cached;

  const mfrLower = productMfr.toLowerCase();
  const filterSlug = toSlug(brandFilter);

  let matched = false;
  if (filterSlug === "ge") {
    matched =
      !mfrLower.includes("fanuc") &&
      (mfrLower === "ge" ||
        mfrLower.includes("general electric") ||
        mfrLower.startsWith("ge "));
  } else {
    const aliases = BRAND_ALIASES[filterSlug];
    if (aliases) {
      matched = aliases.some((a) => mfrLower.includes(a));
    } else {
      const filterLower = brandFilter.trim().toLowerCase();
      matched = mfrLower.includes(filterLower) || toSlug(mfrLower).includes(filterSlug);
    }
  }

  if (cachedMfrMatches.size < 20000) {
    cachedMfrMatches.set(cacheKey, matched);
  }
  return matched;
}

export function getBrandsWithLiveCounts(): BrandWithCount[] {
  if (cachedBrandsWithCounts) return cachedBrandsWithCounts;

  const counts = new Array<number>(BRAND_DIRECTORY.length).fill(0);

  for (let i = 0; i < BRAND_DIRECTORY.length; i++) {
    const brand = BRAND_DIRECTORY[i];
    for (const p of CATALOG_PRODUCTS) {
      if (matchesManufacturer(p.manufacturer, brand.name)) {
        counts[i]++;
      }
    }
    if (brand.slug !== "various") {
      counts[i] += CATALOG_META.brandCounts[brand.slug] ?? 0;
    }
  }

  cachedBrandsWithCounts = BRAND_DIRECTORY.map((brand, i) => ({
    ...brand,
    liveProductCount: counts[i],
    inCatalog: counts[i] > 0,
  }));

  return cachedBrandsWithCounts;
}

export function getHomeDataSnapshot(): HomeDataSnapshot {
  return {
    totalCategories: categoriesData.totalCategories,
    totalProducts: categoriesData.totalProducts,
    categories: CATALOG_CATEGORIES,
    sampleProducts: [],
  };
}

function curatedToUnified(product: CatalogProduct): UnifiedProductItem {
  return {
    id: product.id,
    slug: product.slug,
    mpn: product.mpn,
    manufacturer: product.manufacturer,
    category: product.category,
    categorySlug: product.categorySlug,
    title: product.title,
    shortDescription: product.shortDescription,
    image: product.image,
    imageAlt: product.imageAlt,
    nsn: null,
    attributes: product.attributes,
  };
}

function rawToUnified(item: RawProductItem): UnifiedProductItem {
  const mfr = item.manufacturer ?? "Multi-OEM";
  const slug = toSlug(item.partNumberSlug || item.partNumber);
  const desc = item.nsn
    ? `NSN ${item.nsn} — Verified ${mfr} industrial spare supplied with traceability documentation.`
    : `${mfr} industrial component in ${item.category}, supplied with formal technical quotation.`;
  return {
    id: item.url ? `${item.url}#${slug}` : slug,
    slug,
    mpn: item.partNumber,
    manufacturer: mfr,
    category: item.category,
    categorySlug: item.categorySlug,
    title: `${item.partNumber} — ${item.category}`,
    shortDescription: desc,
    image: getProductImage(item.categorySlug, item.partNumber),
    imageAlt: `${item.partNumber} — ${item.category}`,
    nsn: item.nsn,
    attributes: [],
  };
}

function rawMatchesQuery(item: RawProductItem, query: string): boolean {
  if (!query) return true;
  const mfr = item.manufacturer ?? "Multi-OEM";
  const slug = toSlug(item.partNumberSlug || item.partNumber);
  const title = `${item.partNumber} — ${item.category}`;
  const desc = item.nsn
    ? `NSN ${item.nsn} — Verified ${mfr} industrial spare supplied with traceability documentation.`
    : `${mfr} industrial component in ${item.category}, supplied with formal technical quotation.`;
  void slug;
  return (
    item.partNumber.toLowerCase().includes(query) ||
    title.toLowerCase().includes(query) ||
    mfr.toLowerCase().includes(query) ||
    item.category.toLowerCase().includes(query) ||
    (item.nsn ?? "").toLowerCase().includes(query) ||
    desc.toLowerCase().includes(query)
  );
}

/** Kept for compatibility; returns curated + extracted products in one list. */
export function getAllUnifiedProducts(): UnifiedProductItem[] {
  if (cachedUnifiedProducts) return cachedUnifiedProducts;
  const curated = CATALOG_PRODUCTS.map(curatedToUnified);
  const extracted = getAllExtractedProducts().map(rawToUnified);
  cachedUnifiedProducts = [...curated, ...extracted];
  return cachedUnifiedProducts;
}

function dedupeChunkNumbers(chunks: Iterable<number>): number[] {
  return [...new Set(chunks)].sort((a, b) => a - b);
}

function getManufacturerFilterInfo(mfrFilters: string[]): {
  names: string[];
  total: number;
  chunks: number[];
} {
  const cacheKey = [...mfrFilters].sort().join("\0");
  const cached = mfrFilterInfoCache.get(cacheKey);
  if (cached) return cached;

  const names: string[] = [];
  const chunkSet = new Set<number>();
  let total = 0;
  for (const [mfrName, count] of Object.entries(CATALOG_META.manufacturerCounts)) {
    if (mfrFilters.some((filter) => matchesManufacturer(mfrName, filter))) {
      names.push(mfrName);
      total += count;
      for (const chunkNumber of CATALOG_META.manufacturerChunks[mfrName] ?? []) {
        chunkSet.add(chunkNumber);
      }
    }
  }

  const result = { names, total, chunks: dedupeChunkNumbers(chunkSet) };
  if (mfrFilterInfoCache.size < MFR_FILTER_CACHE_LIMIT) {
    mfrFilterInfoCache.set(cacheKey, result);
  }
  return result;
}

function getCategoryCandidateChunks(categorySlugs: string[]): number[] {
  const chunkSet = new Set<number>();
  for (const slug of categorySlugs) {
    for (const chunkNumber of CATALOG_META.categoryChunks[slug] ?? []) {
      chunkSet.add(chunkNumber);
    }
  }
  return dedupeChunkNumbers(chunkSet);
}

function intersectChunkLists(a: number[], b: number[]): number[] {
  if (a.length === 0 || b.length === 0) return [];
  const setB = new Set(b);
  return a.filter((n) => setB.has(n));
}

function getCandidateChunkNumbers(
  categorySlugs: string[],
  mfrFilters: string[]
): number[] {
  if (mfrFilters.length > 0 && categorySlugs.length > 0) {
    return intersectChunkLists(
      getManufacturerFilterInfo(mfrFilters).chunks,
      getCategoryCandidateChunks(categorySlugs)
    );
  }
  if (mfrFilters.length > 0) {
    return getManufacturerFilterInfo(mfrFilters).chunks;
  }
  if (categorySlugs.length > 0) {
    return getCategoryCandidateChunks(categorySlugs);
  }
  return getAllChunkNumbers();
}

function rawMatchesFacets(
  item: RawProductItem,
  categorySet: Set<string>,
  mfrFilters: string[],
  hasCategoryFilter: boolean,
  hasMfrFilter: boolean
): boolean {
  if (!item.manufacturer && hasMfrFilter) return false;
  if (hasCategoryFilter && !categorySet.has(item.categorySlug)) return false;
  if (hasMfrFilter) {
    const mfr = item.manufacturer ?? "Multi-OEM";
    if (!mfrFilters.some((filter) => matchesManufacturer(mfr, filter))) return false;
  }
  return true;
}

export function queryProducts({
  q = "",
  categorySlug = "",
  manufacturer = "",
  attribute = "",
  sort = "relevance",
  page = 1,
  pageSize = 24,
}: {
  q?: string;
  categorySlug?: string | string[];
  manufacturer?: string | string[];
  attribute?: string | string[];
  sort?: ProductSortOption;
  page?: number;
  pageSize?: number;
}) {
  const query = q.trim().toLowerCase();
  const normCats = [
    ...new Set(
      (Array.isArray(categorySlug) ? categorySlug : [categorySlug])
        .map((c) => toSlug(c))
        .filter(Boolean)
    ),
  ];
  const mfrFilters = [
    ...new Set(
      (Array.isArray(manufacturer) ? manufacturer : [manufacturer])
        .map((m) => m.trim())
        .filter(Boolean)
    ),
  ];
  const attrFilters = [
    ...new Set(
      (Array.isArray(attribute) ? attribute : [attribute])
        .map((a) => a.trim())
        .filter(Boolean)
    ),
  ];

  const categorySet = new Set(normCats);
  const hasCategoryFilter = normCats.length > 0;
  const hasMfrFilter = mfrFilters.length > 0;
  const hasAttrFilter = attrFilters.length > 0;

  const curatedPool: UnifiedProductItem[] = CATALOG_PRODUCTS.map(curatedToUnified);
  const curatedMatches = curatedPool.filter((item) => {
    if (hasCategoryFilter && !categorySet.has(item.categorySlug)) return false;
    if (hasMfrFilter && !mfrFilters.some((m) => matchesManufacturer(item.manufacturer, m))) {
      return false;
    }
    if (
      hasAttrFilter &&
      !attrFilters.some((attr) => item.attributes.includes(attr))
    ) {
      return false;
    }
    if (
      query &&
      !(
        item.mpn.toLowerCase().includes(query) ||
        item.title.toLowerCase().includes(query) ||
        item.manufacturer.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        (item.nsn ?? "").toLowerCase().includes(query) ||
        item.shortDescription.toLowerCase().includes(query)
      )
    ) {
      return false;
    }
    return true;
  });

  const safePageSize = Math.min(Math.max(pageSize, 1), 100);
  const requestedPage = Math.max(page, 1);

  // Extracted products cannot satisfy attribute filters (their attributes list is empty).
  const extractedPossible = !hasAttrFilter;

  let candidateChunks: number[] = [];
  let knownExtractedTotal: number | null = null;

  if (extractedPossible) {
    candidateChunks = getCandidateChunkNumbers(normCats, mfrFilters);
    if (!query) {
      if (!hasCategoryFilter && !hasMfrFilter) {
        knownExtractedTotal = CATALOG_META.totalExtractedProducts;
      } else if (hasCategoryFilter && !hasMfrFilter) {
        knownExtractedTotal = normCats.reduce(
          (sum, slug) => sum + (CATALOG_META.categoryCounts[slug] ?? 0),
          0
        );
      } else if (hasMfrFilter && !hasCategoryFilter) {
        knownExtractedTotal = getManufacturerFilterInfo(mfrFilters).total;
      }
    }
  }

  const buildResponse = (matched: UnifiedProductItem[], totalOverride?: number) => {
    const total = totalOverride ?? matched.length;
    const totalPages = Math.max(1, Math.ceil(total / safePageSize));
    const safePage = Math.min(requestedPage, totalPages);

    let sorted = matched;
    if (sort === "name-asc") {
      sorted = [...matched].sort((a, b) =>
        a.title < b.title ? -1 : a.title > b.title ? 1 : 0
      );
    } else if (sort === "manufacturer-asc") {
      sorted = [...matched].sort((a, b) =>
        a.manufacturer < b.manufacturer
          ? -1
          : a.manufacturer > b.manufacturer
            ? 1
            : 0
      );
    }

    return {
      total,
      page: safePage,
      pageSize: safePageSize,
      totalPages,
      items: sorted.slice((safePage - 1) * safePageSize, safePage * safePageSize),
    };
  };

  // Fast streaming path for relevance-sorted queries with no free-text search.
  if (query === "" && sort === "relevance" && extractedPossible && knownExtractedTotal !== null) {
    const total = curatedMatches.length + knownExtractedTotal;
    const totalPages = Math.max(1, Math.ceil(total / safePageSize));
    const safePage = Math.min(requestedPage, totalPages);
    const start = (safePage - 1) * safePageSize;
    const end = start + safePageSize;

    const items: UnifiedProductItem[] = [];
    if (start < curatedMatches.length) {
      items.push(...curatedMatches.slice(start, Math.min(end, curatedMatches.length)));
    }

    const extractedOffset = Math.max(0, start - curatedMatches.length);
    const extractedNeeded = Math.max(0, end - Math.max(start, curatedMatches.length));

    if (extractedNeeded > 0 && knownExtractedTotal > 0) {
      let skipped = 0;
      let collected = 0;
      outer: for (const chunkNumber of candidateChunks) {
        const chunkItems = getChunk(chunkNumber);
        for (const item of chunkItems) {
          if (!rawMatchesFacets(item, categorySet, mfrFilters, hasCategoryFilter, hasMfrFilter)) {
            continue;
          }
          if (skipped < extractedOffset) {
            skipped++;
            continue;
          }
          items.push(rawToUnified(item));
          collected++;
          if (collected >= extractedNeeded) break outer;
        }
      }
    }

    return {
      total,
      page: safePage,
      pageSize: safePageSize,
      totalPages,
      items,
    };
  }

  // Collect matching products (free-text search, explicit sorting, or facet
  // combinations whose count isn't precomputed).
  const extractedMatches: UnifiedProductItem[] = [];
  if (extractedPossible) {
    for (const chunkNumber of candidateChunks) {
      const chunkItems = getChunk(chunkNumber);
      for (const item of chunkItems) {
        if (!rawMatchesFacets(item, categorySet, mfrFilters, hasCategoryFilter, hasMfrFilter)) {
          continue;
        }
        if (query && !rawMatchesQuery(item, query)) continue;
        extractedMatches.push(rawToUnified(item));
      }
    }
  }

  const combined = [...curatedMatches, ...extractedMatches];

  if (sort === "relevance") {
    return buildResponse(combined, combined.length);
  }

  // Sorting requires the full matching list; avoid re-sorting twice.
  const sorted =
    sort === "name-asc"
      ? [...combined].sort((a, b) => (a.title < b.title ? -1 : a.title > b.title ? 1 : 0))
      : [...combined].sort((a, b) =>
          a.manufacturer < b.manufacturer
            ? -1
            : a.manufacturer > b.manufacturer
              ? 1
              : 0
        );
  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / safePageSize));
  const safePage = Math.min(requestedPage, totalPages);

  return {
    total,
    page: safePage,
    pageSize: safePageSize,
    totalPages,
    items: sorted.slice((safePage - 1) * safePageSize, safePage * safePageSize),
  };
}

export function resolveCategoryBySlug(slug: string, page = 1) {
  const normSlug = toSlug(slug);
  const category = CATALOG_CATEGORIES.find((c) => c.slug === normSlug);
  if (!category) return null;

  const prodResult = queryProducts({ categorySlug: category.slug, page, pageSize: 24 });

  return {
    title: category.title,
    slug: category.slug,
    description: category.description,
    image: category.image,
    totalProducts: prodResult.total,
    products: prodResult.items,
    page: prodResult.page,
    totalPages: prodResult.totalPages,
  };
}

/** Returns top OEM brands present within a given category for internal cross-linking. */
export function getTopBrandsForCategory(
  categorySlug: string,
  limit = 8
): Array<{ name: string; slug: string; count: number }> {
  const normSlug = toSlug(categorySlug);
  const stored = CATALOG_META.topBrandsByCategory[normSlug] ?? [];
  return stored.slice(0, limit);
}

export function resolveProductBySlug(slug: string): {
  product: CatalogProduct;
  related: CatalogProduct[];
} | null {
  const normSlug = toSlug(slug);

  const curated = CATALOG_PRODUCTS.find(
    (item) => item.slug === slug || toSlug(item.mpn) === normSlug
  );
  if (curated) {
    const related = CATALOG_PRODUCTS.filter((item) => item.slug !== curated.slug).slice(0, 3);
    return { product: curated, related };
  }

  const chunkNumber = loadSlugChunk(normSlug);
  if (chunkNumber === undefined) return null;
  const raw = getChunk(chunkNumber).find(
    (item) => toSlug(item.partNumberSlug || item.partNumber) === normSlug
  );
  if (!raw) return null;

  const productImage = getProductImage(raw.categorySlug, raw.partNumber);
  const manufacturerName = raw.manufacturer ?? "Verified OEM Supplier";

  const specs = [
    { parameter: "Manufacturer Part Number (MPN)", value: raw.partNumber },
    { parameter: "Manufacturer", value: manufacturerName },
    { parameter: "Category", value: raw.category },
  ];
  if (raw.nsn) {
    specs.push({ parameter: "National Stock Number (NSN)", value: raw.nsn });
  }
  specs.push(
    { parameter: "Availability", value: "Ready to Quote (Confirmed on RFQ)" },
    { parameter: "Documentation", value: "Material / Traceability on Request" }
  );

  const product: CatalogProduct = {
    id: `raw-${normSlug}`,
    slug: normSlug,
    mpn: raw.partNumber,
    manufacturer: manufacturerName,
    category: raw.category,
    categorySlug: raw.categorySlug,
    title: `${raw.partNumber} — ${raw.category}`,
    shortDescription: `${manufacturerName} industrial part ${raw.partNumber} in ${raw.category}.`,
    fullDescription: `OEM and replacement part ${raw.partNumber} by ${manufacturerName}, catalogued under ${raw.category}. Submit your required quantity and technical specifications below for formal availability, condition, and lead time confirmation.`,
    image: productImage,
    imageAlt: `${raw.partNumber} in ${raw.category}`,
    attributes: raw.nsn ? ["NSN Indexed"] : ["Quotation Verified"],
    specifications: specs,
  };

  const sameCategory = queryProducts({
    categorySlug: raw.categorySlug,
    page: 1,
    pageSize: 6,
  }).items.filter((p) => p.slug !== normSlug);

  const related: CatalogProduct[] = sameCategory.slice(0, 3).map((rel) => ({
    id: `raw-${rel.slug}`,
    slug: rel.slug,
    mpn: rel.mpn,
    manufacturer: rel.manufacturer,
    category: rel.category,
    categorySlug: rel.categorySlug,
    title: rel.title,
    shortDescription: rel.shortDescription,
    fullDescription: "",
    image: rel.image,
    imageAlt: rel.imageAlt,
    attributes: rel.attributes,
    specifications: [],
  }));

  return { product, related };
}
