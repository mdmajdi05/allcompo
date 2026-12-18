import "server-only";
import fs from "node:fs";
import path from "node:path";
import { BRAND_DIRECTORY, CATALOG_CATEGORIES, CATALOG_PRODUCTS } from "./index";
import categoriesData from "./categories.json";
import productsManifest from "./products/manifest.json";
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

let cachedProducts: RawProductItem[] | null = null;
let cachedUnifiedProducts: UnifiedProductItem[] | null = null;
let cachedProductBySlug: Map<string, RawProductItem> | null = null;

export function toSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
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

export function getAllExtractedProducts(): RawProductItem[] {
  if (cachedProducts) return cachedProducts;
  const items: RawProductItem[] = [];
  for (const chunk of productsManifest.chunks) {
    items.push(...readChunkItems<RawProductItem>(chunk.file));
  }
  cachedProducts = items;
  return items;
}

function getProductBySlugMap(): Map<string, RawProductItem> {
  if (cachedProductBySlug) return cachedProductBySlug;
  const map = new Map<string, RawProductItem>();
  for (const p of getAllExtractedProducts()) {
    const slug = toSlug(p.partNumberSlug || p.partNumber);
    if (slug && !map.has(slug)) {
      map.set(slug, p);
    }
  }
  cachedProductBySlug = map;
  return map;
}

export function matchesManufacturer(
  productMfr: string | null | undefined,
  brandFilter: string
): boolean {
  if (!productMfr) return false;
  const mfrLower = productMfr.toLowerCase();
  const filterSlug = toSlug(brandFilter);

  if (filterSlug === "ge") {
    if (mfrLower.includes("fanuc")) return false;
    return (
      mfrLower === "ge" ||
      mfrLower.includes("general electric") ||
      mfrLower.startsWith("ge ")
    );
  }

  const aliases = BRAND_ALIASES[filterSlug];
  if (aliases) {
    return aliases.some((a) => mfrLower.includes(a));
  }

  const filterLower = brandFilter.trim().toLowerCase();
  return mfrLower.includes(filterLower) || toSlug(mfrLower).includes(filterSlug);
}

export function getBrandsWithLiveCounts(): BrandWithCount[] {
  const products = getAllExtractedProducts();

  return BRAND_DIRECTORY.map((brand) => {
    const catalogMatches = CATALOG_PRODUCTS.filter((p) =>
      matchesManufacturer(p.manufacturer, brand.name)
    ).length;

    const extractedMatches =
      brand.slug === "various"
        ? 0
        : products.filter((p) => matchesManufacturer(p.manufacturer, brand.name)).length;

    const liveProductCount = catalogMatches + extractedMatches;
    return {
      ...brand,
      liveProductCount,
      inCatalog: liveProductCount > 0,
    };
  });
}

export function getHomeDataSnapshot(): HomeDataSnapshot {
  const prodChunk1 = readChunkItems<RawProductItem>("products/product-chunk-1.json");
  const prodChunk2 = readChunkItems<RawProductItem>("products/product-chunk-2.json");
  const prodChunk3 = readChunkItems<RawProductItem>("products/product-chunk-3.json");

  const sampleProducts = [
    ...prodChunk1.filter((p) => p.categorySlug === "aviation").slice(0, 3),
    ...prodChunk1.filter((p) => p.categorySlug === "industrial").slice(0, 3),
    ...prodChunk2.filter((p) => p.categorySlug === "electromechanical").slice(0, 3),
    ...prodChunk3.filter((p) => p.categorySlug === "electronic").slice(0, 3),
  ].slice(0, 12);

  return {
    totalCategories: categoriesData.totalCategories,
    totalProducts: categoriesData.totalProducts,
    categories: CATALOG_CATEGORIES,
    sampleProducts,
  };
}

export function getAllUnifiedProducts(): UnifiedProductItem[] {
  if (cachedUnifiedProducts && cachedUnifiedProducts.length > 0 && cachedUnifiedProducts[0]?.id) {
    return cachedUnifiedProducts;
  }

  const curated: UnifiedProductItem[] = CATALOG_PRODUCTS.map((product) => ({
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
  }));

  const extracted: UnifiedProductItem[] = getAllExtractedProducts().map((item) => {
    const mfr = item.manufacturer ?? "Multi-OEM";
    const slug = toSlug(item.partNumberSlug || item.partNumber);
    const desc = item.nsn
      ? `NSN ${item.nsn} · Verified ${mfr} industrial spare supplied with traceability documentation.`
      : `${mfr} industrial component in ${item.category}, supplied with formal technical quotation.`;

    return {
      id: item.url,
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
  });

  cachedUnifiedProducts = [...curated, ...extracted];
  return cachedUnifiedProducts;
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
  const all = getAllUnifiedProducts();
  const query = q.trim().toLowerCase();
  const normCats = (Array.isArray(categorySlug) ? categorySlug : [categorySlug])
    .map((c) => toSlug(c))
    .filter(Boolean);
  const mfrFilters = (Array.isArray(manufacturer) ? manufacturer : [manufacturer])
    .map((m) => m.trim())
    .filter(Boolean);
  const attrFilters = (Array.isArray(attribute) ? attribute : [attribute])
    .map((a) => a.trim())
    .filter(Boolean);

  const filtered = all.filter((item) => {
    if (normCats.length > 0 && !normCats.includes(item.categorySlug)) {
      return false;
    }

    if (
      mfrFilters.length > 0 &&
      !mfrFilters.some((m) => matchesManufacturer(item.manufacturer, m))
    ) {
      return false;
    }

    if (
      attrFilters.length > 0 &&
      !attrFilters.some((attr) => item.attributes.includes(attr))
    ) {
      return false;
    }

    if (!query) return true;
    return (
      item.mpn.toLowerCase().includes(query) ||
      item.title.toLowerCase().includes(query) ||
      item.manufacturer.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      (item.nsn ?? "").toLowerCase().includes(query) ||
      item.shortDescription.toLowerCase().includes(query)
    );
  });

  const sorted =
    sort === "name-asc"
      ? [...filtered].sort((a, b) => (a.title < b.title ? -1 : a.title > b.title ? 1 : 0))
      : sort === "manufacturer-asc"
        ? [...filtered].sort((a, b) =>
            a.manufacturer < b.manufacturer ? -1 : a.manufacturer > b.manufacturer ? 1 : 0
          )
        : filtered;

  const safePageSize = Math.min(Math.max(pageSize, 1), 100);
  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / safePageSize));
  const safePage = Math.min(Math.max(page, 1), totalPages);
  const items = sorted.slice((safePage - 1) * safePageSize, safePage * safePageSize);

  return {
    total,
    page: safePage,
    pageSize: safePageSize,
    totalPages,
    items,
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
  const categoryItems = getAllUnifiedProducts().filter((p) => p.categorySlug === normSlug);
  if (categoryItems.length === 0) return [];

  const counts: Array<{ name: string; slug: string; count: number }> = [];
  for (const brand of BRAND_DIRECTORY) {
    if (brand.slug === "various") continue;
    let count = 0;
    for (const item of categoryItems) {
      if (matchesManufacturer(item.manufacturer, brand.name)) {
        count++;
      }
    }
    if (count > 0) {
      counts.push({ name: brand.name, slug: brand.slug, count });
    }
  }

  return counts.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name)).slice(0, limit);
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

  const raw = getProductBySlugMap().get(normSlug);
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
