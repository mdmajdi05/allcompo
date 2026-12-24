import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Builds lightweight runtime indexes for the chunked product catalogue:
 *
 * - src/data/products/meta.json:
 *   category/manufacturer counts, chunk posting lists, live brand counts and
 *   top brands per category.
 * - src/data/products/slug-index/<00..ff>.json:
 *   slug -> chunk number lookup buckets so product pages don't have to load
 *   every product chunk to resolve one part number.
 *
 * Run after importing products:
 *   node scripts/build-catalog-meta.mjs
 */

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "src", "data");
const PRODUCTS_DIR = path.join(DATA_DIR, "products");
const MANIFEST_FILE = path.join(PRODUCTS_DIR, "manifest.json");
const META_FILE = path.join(PRODUCTS_DIR, "meta.json");
const SLUG_INDEX_DIR = path.join(PRODUCTS_DIR, "slug-index");
const BRANDS_FILE = path.join(DATA_DIR, "brands.json");
const CATALOG_FILE = path.join(DATA_DIR, "catalog.json");

const BRAND_ALIASES = {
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

const manufacturerMatchCache = new Map();

function toSlug(value) {
  const existing = manufacturerMatchCache.get(`slug:${value}`);
  if (existing !== undefined) return existing;
  const computed = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  manufacturerMatchCache.set(`slug:${value}`, computed);
  return computed;
}

function matchesManufacturer(productMfr, brandFilter) {
  if (!productMfr) return false;
  const mfrLower = productMfr.toLowerCase();
  const filterSlug = toSlug(brandFilter);

  if (filterSlug === "ge") {
    return (
      !mfrLower.includes("fanuc") &&
      (mfrLower === "ge" ||
        mfrLower.includes("general electric") ||
        mfrLower.startsWith("ge "))
    );
  }

  const aliases = BRAND_ALIASES[filterSlug];
  if (aliases) {
    return aliases.some((alias) => mfrLower.includes(alias));
  }

  const filterLower = brandFilter.trim().toLowerCase();
  return mfrLower.includes(filterLower) || toSlug(mfrLower).includes(filterSlug);
}

function bump(map, key, amount = 1) {
  map.set(key, (map.get(key) ?? 0) + amount);
}

function addChunk(map, key, chunkNumber) {
  let list = map.get(key);
  if (!list) {
    list = new Set();
    map.set(key, list);
  }
  list.add(chunkNumber);
}

function slugBucket(slug) {
  return crypto.createHash("sha1").update(slug).digest("hex").slice(0, 2);
}

export function buildCatalogMeta() {
  const startedAt = Date.now();
  const manifest = JSON.parse(fs.readFileSync(MANIFEST_FILE, "utf8"));
  const brandsData = JSON.parse(fs.readFileSync(BRANDS_FILE, "utf8"));
  const catalogData = JSON.parse(fs.readFileSync(CATALOG_FILE, "utf8"));

  const categoryCounts = new Map();
  const manufacturerCounts = new Map();
  const categoryChunks = new Map();
  const manufacturerChunks = new Map();
  const categoryMfrCounts = new Map(); // categorySlug -> Map<mfr, count>
  const slugBuckets = Array.from({ length: 256 }, () => ({}));

  let totalExtracted = 0;

  for (const chunkMeta of manifest.chunks) {
    const chunkFile = path.join(DATA_DIR, chunkMeta.file);
    const chunk = JSON.parse(fs.readFileSync(chunkFile, "utf8"));
    const items = chunk.items ?? [];

    for (const item of items) {
      totalExtracted++;
      const mfr = item.manufacturer ?? "Multi-OEM";
      const cat = item.categorySlug ?? "industrial";

      bump(categoryCounts, cat);
      bump(manufacturerCounts, mfr);
      addChunk(categoryChunks, cat, chunkMeta.chunk);
      addChunk(manufacturerChunks, mfr, chunkMeta.chunk);

      let catMfr = categoryMfrCounts.get(cat);
      if (!catMfr) {
        catMfr = new Map();
        categoryMfrCounts.set(cat, catMfr);
      }
      bump(catMfr, mfr);

      const slug = toSlug(item.partNumberSlug || item.partNumber);
      if (slug) {
        const bucket = slugBuckets[parseInt(slugBucket(slug), 16)];
        if (bucket[slug] === undefined) {
          bucket[slug] = chunkMeta.chunk;
        }
      }
    }

    if (chunkMeta.chunk % 50 === 0 || chunkMeta.chunk === manifest.chunks.length) {
      console.log(
        `Indexed chunk ${chunkMeta.chunk}/${manifest.chunks.length} (${totalExtracted.toLocaleString()} products)`
      );
    }
  }

  // Include curated products in top-brand-per-category calculations, matching
  // the previous runtime behavior.
  for (const product of catalogData.products ?? []) {
    const mfr = product.manufacturer ?? "Multi-OEM";
    const cat = product.categorySlug ?? "industrial";
    let catMfr = categoryMfrCounts.get(cat);
    if (!catMfr) {
      catMfr = new Map();
      categoryMfrCounts.set(cat, catMfr);
    }
    bump(catMfr, mfr);
  }

  // Match every manufacturer label to directory brands once.
  const allMfrNames = new Set([
    ...manufacturerCounts.keys(),
    ...(catalogData.products ?? []).map((p) => p.manufacturer ?? "Multi-OEM"),
  ]);
  const brandsMatchedByMfr = new Map();
  const brandBySlug = new Map(brandsData.brands.map((b) => [b.slug, b]));

  for (const mfr of allMfrNames) {
    const matched = [];
    for (const brand of brandsData.brands) {
      if (matchesManufacturer(mfr, brand.name)) matched.push(brand.slug);
    }
    brandsMatchedByMfr.set(mfr, matched);
  }

  const brandCounts = new Map();
  for (const [mfr, count] of manufacturerCounts) {
    for (const brandSlug of brandsMatchedByMfr.get(mfr) ?? []) {
      if (brandSlug === "various") continue;
      bump(brandCounts, brandSlug, count);
    }
  }

  const topBrandsByCategory = {};
  for (const [categorySlug, catMfr] of categoryMfrCounts) {
    const perBrand = new Map();
    for (const [mfr, count] of catMfr) {
      for (const brandSlug of brandsMatchedByMfr.get(mfr) ?? []) {
        if (brandSlug === "various") continue;
        bump(perBrand, brandSlug, count);
      }
    }
    const top = [...perBrand.entries()]
      .map(([slug, count]) => ({
        name: brandBySlug.get(slug)?.name ?? slug,
        slug,
        count,
      }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
      .slice(0, 20);
    if (top.length > 0) topBrandsByCategory[categorySlug] = top;
  }

  const meta = {
    generatedAt: new Date().toISOString(),
    totalExtractedProducts: totalExtracted,
    categoryCounts: Object.fromEntries(categoryCounts),
    manufacturerCounts: Object.fromEntries(manufacturerCounts),
    categoryChunks: Object.fromEntries(
      [...categoryChunks.entries()].map(([key, set]) => [key, [...set].sort((a, b) => a - b)])
    ),
    manufacturerChunks: Object.fromEntries(
      [...manufacturerChunks.entries()].map(([key, set]) => [
        key,
        [...set].sort((a, b) => a - b),
      ])
    ),
    brandCounts: Object.fromEntries(brandCounts),
    topBrandsByCategory,
  };

  fs.writeFileSync(META_FILE, `${JSON.stringify(meta)}\n`, "utf8");

  fs.mkdirSync(SLUG_INDEX_DIR, { recursive: true });
  for (const name of fs.readdirSync(SLUG_INDEX_DIR)) {
    if (name.endsWith(".json")) fs.unlinkSync(path.join(SLUG_INDEX_DIR, name));
  }
  for (let i = 0; i < slugBuckets.length; i++) {
    const fileName = `${i.toString(16).padStart(2, "0")}.json`;
    fs.writeFileSync(
      path.join(SLUG_INDEX_DIR, fileName),
      JSON.stringify(slugBuckets[i]),
      "utf8"
    );
  }

  console.log(
    `Catalog meta built in ${((Date.now() - startedAt) / 1000).toFixed(1)}s: ` +
      `${totalExtracted.toLocaleString()} products, ${slugBuckets.length} slug buckets, ` +
      `${manufacturerCounts.size.toLocaleString()} manufacturers`
  );

  return meta;
}

const isDirectRun =
  process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  buildCatalogMeta();
}
