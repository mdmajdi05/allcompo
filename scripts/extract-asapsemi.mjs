import fs from "node:fs/promises";
import path from "node:path";

const DATA_DIR = path.resolve("src/data");
const CATEGORIES_DIR = path.join(DATA_DIR, "categories");
const PRODUCTS_DIR = path.join(DATA_DIR, "products");

const CATEGORY_CHUNK_SIZE = 1000;
const PRODUCT_CHUNK_SIZE = 5000;
const MAX_PRODUCTS_PER_SITEMAP = Number(process.env.MAX_PER_SITEMAP ?? "5000");

const CATEGORY_SITEMAPS = [
  "https://www.asapsemi.com/sitemaps/sitemap-main.xml",
  "https://www.asapsemi.com/sitemaps/categories.xml",
  "https://www.asapsemi.com/sitemaps/electro-categories.xml",
  "https://www.asapsemi.com/sitemaps/hardware-categories.xml",
  "https://www.asapsemi.com/sitemaps/electronic-part-types.xml",
  "https://www.asapsemi.com/sitemaps/it-hardware-parttype.xml",
  "https://www.asapsemi.com/sitemaps/connector-type.xml",
  "https://www.asapsemi.com/sitemaps/memory-parttype.xml",
  "https://www.asapsemi.com/sitemaps/helicopter-part-types-1.xml",
  "https://www.asapsemi.com/sitemaps/helicopter-part-types-2.xml",
  "https://www.asapsemi.com/sitemaps/helicopter-part-types-3.xml",
  "https://www.asapsemi.com/sitemaps/unspsc.xml",
];

const PRODUCT_SITEMAPS = [
  { url: "https://www.asapsemi.com/sitemaps/top-selling-jun25.xml", limit: Infinity, tag: "top-selling" },
  { url: "https://www.asapsemi.com/sitemaps/industrial-rfq-1.xml", limit: MAX_PRODUCTS_PER_SITEMAP, tag: "industrial" },
  { url: "https://www.asapsemi.com/sitemaps/electro-rfq-1.xml", limit: MAX_PRODUCTS_PER_SITEMAP, tag: "electromechanical" },
  { url: "https://www.asapsemi.com/sitemaps/electronics-rfq.xml", limit: MAX_PRODUCTS_PER_SITEMAP, tag: "electronic" },
  { url: "https://www.asapsemi.com/sitemaps/hardware-rfq.xml", limit: MAX_PRODUCTS_PER_SITEMAP, tag: "hardware" },
  { url: "https://www.asapsemi.com/sitemaps/it-hardware-rfq-1.xml", limit: MAX_PRODUCTS_PER_SITEMAP, tag: "it-hardware" },
  { url: "https://www.asapsemi.com/sitemaps/connector-rfq-1.xml", limit: MAX_PRODUCTS_PER_SITEMAP, tag: "connector" },
  { url: "https://www.asapsemi.com/sitemaps/memory-rfq-1.xml", limit: MAX_PRODUCTS_PER_SITEMAP, tag: "computer-memory" },
  { url: "https://www.asapsemi.com/sitemaps/aviation-rfq-1.xml", limit: MAX_PRODUCTS_PER_SITEMAP, tag: "aviation" },
  { url: "https://www.asapsemi.com/sitemaps/marine-rfq.xml", limit: MAX_PRODUCTS_PER_SITEMAP, tag: "marine" },
  { url: "https://www.asapsemi.com/sitemaps/nsn-rfq.xml", limit: MAX_PRODUCTS_PER_SITEMAP, tag: "nsn" },
  { url: "https://www.asapsemi.com/sitemaps/military-vehicle-rfq.xml", limit: MAX_PRODUCTS_PER_SITEMAP, tag: "military-vehicle" },
];

function slugToTitle(slug) {
  return slug
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (ch) => ch.toUpperCase())
    .trim();
}

function parseSitemapUrls(xml) {
  const results = [];
  const urlBlocks = xml.matchAll(/<url>([\s\S]*?)<\/url>/gi);
  for (const match of urlBlocks) {
    const block = match[1];
    const loc = block.match(/<loc>([\s\S]*?)<\/loc>/i)?.[1]?.trim();
    if (!loc) continue;
    const lastmod = block.match(/<lastmod>([\s\S]*?)<\/lastmod>/i)?.[1]?.trim() ?? null;
    results.push({ url: loc, lastmod });
  }
  return results;
}

async function fetchXml(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; AllCompoCatalogExtractor/1.0)" },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return await res.text();
}

function parseCategoryRecord({ url, lastmod }, sourceSitemap) {
  const parsed = new URL(url);
  const segments = parsed.pathname.split("/").filter(Boolean);
  const domainSlug = segments[0] ?? "general";
  const leafSlug = segments[segments.length - 1] ?? domainSlug;
  const parentPath = segments.length > 1 ? `/${segments.slice(0, -1).join("/")}/` : "/";

  return {
    slug: leafSlug,
    name: slugToTitle(leafSlug),
    domain: slugToTitle(domainSlug),
    domainSlug,
    parentPath,
    path: parsed.pathname,
    url,
    lastmod,
    sourceSitemap,
  };
}

function parseProductRecord({ url, lastmod }, tag) {
  const parsed = new URL(url);
  const segments = parsed.pathname.split("/").filter(Boolean);
  const domainSlug = segments[0] ?? tag;
  const rfqIdx = segments.indexOf("rfq");
  const afterRfq = rfqIdx >= 0 ? segments.slice(rfqIdx + 1) : segments.slice(1);

  let category = null;
  let categorySlug = null;
  let manufacturer = null;
  let manufacturerSlug = null;
  let nsn = null;
  let partNumberSlug = afterRfq[afterRfq.length - 1] ?? "";

  if (afterRfq.length >= 3) {
    // e.g. [category, manufacturer, part] OR [manufacturer, 13-digit-nsn, part]
    if (/^\d{13}$/.test(afterRfq[1])) {
      manufacturerSlug = afterRfq[0];
      manufacturer = slugToTitle(manufacturerSlug);
      nsn = `${afterRfq[1].slice(0, 4)}-${afterRfq[1].slice(4, 6)}-${afterRfq[1].slice(6, 9)}-${afterRfq[1].slice(9)}`;
      category = slugToTitle(domainSlug);
      categorySlug = domainSlug;
    } else {
      categorySlug = afterRfq[0];
      category = slugToTitle(categorySlug);
      manufacturerSlug = afterRfq[1];
      manufacturer = slugToTitle(manufacturerSlug);
    }
  } else if (afterRfq.length === 2) {
    if (domainSlug === "electronic") {
      categorySlug = afterRfq[0];
      category = slugToTitle(categorySlug);
    } else {
      manufacturerSlug = afterRfq[0];
      manufacturer = slugToTitle(manufacturerSlug);
      category = slugToTitle(domainSlug);
      categorySlug = domainSlug;
    }
  }

  return {
    partNumber: partNumberSlug.toUpperCase(),
    partNumberSlug,
    domain: slugToTitle(domainSlug),
    domainSlug,
    category,
    categorySlug,
    manufacturer,
    manufacturerSlug,
    nsn,
    url,
    lastmod,
    sourceGroup: tag,
  };
}

async function writeChunkedJson({
  items,
  chunkSize,
  chunksDir,
  chunkPrefix,
  mainFile,
  summaryBuilder,
}) {
  await fs.mkdir(chunksDir, { recursive: true });

  // Remove old chunks if any
  const existing = await fs.readdir(chunksDir);
  await Promise.all(
    existing
      .filter((name) => name.startsWith(chunkPrefix) && name.endsWith(".json"))
      .map((name) => fs.unlink(path.join(chunksDir, name)))
  );

  const chunksMeta = [];
  for (let i = 0; i < items.length; i += chunkSize) {
    const chunkIndex = Math.floor(i / chunkSize) + 1;
    const chunkItems = items.slice(i, i + chunkSize);
    const fileName = `${chunkPrefix}-${chunkIndex}.json`;
    const relPath = `${path.basename(chunksDir)}/${fileName}`;

    await fs.writeFile(
      path.join(chunksDir, fileName),
      JSON.stringify(
        {
          chunk: chunkIndex,
          count: chunkItems.length,
          startIndex: i,
          endIndex: i + chunkItems.length - 1,
          items: chunkItems,
        },
        null,
        2
      ),
      "utf8"
    );

    chunksMeta.push({
      chunk: chunkIndex,
      file: relPath,
      count: chunkItems.length,
      startIndex: i,
      endIndex: i + chunkItems.length - 1,
    });
  }

  const mainPayload = summaryBuilder(chunksMeta);
  await fs.writeFile(mainFile, JSON.stringify(mainPayload, null, 2), "utf8");
}

async function extractCategories() {
  const seen = new Map();

  for (const smUrl of CATEGORY_SITEMAPS) {
    const name = smUrl.split("/").pop();
    try {
      const xml = await fetchXml(smUrl);
      const entries = parseSitemapUrls(xml);
      for (const entry of entries) {
        if (!seen.has(entry.url)) {
          seen.set(entry.url, parseCategoryRecord(entry, name));
        }
      }
      console.log(`[Categories] ${name}: parsed ${entries.length} (unique total: ${seen.size})`);
    } catch (err) {
      console.warn(`[Categories] Failed ${name}: ${err.message}`);
    }
  }

  const allCategories = Array.from(seen.values());
  const domainCounts = {};
  for (const cat of allCategories) {
    domainCounts[cat.domain] = (domainCounts[cat.domain] || 0) + 1;
  }

  await writeChunkedJson({
    items: allCategories,
    chunkSize: CATEGORY_CHUNK_SIZE,
    chunksDir: CATEGORIES_DIR,
    chunkPrefix: "category-chunk",
    mainFile: path.join(CATEGORIES_DIR, "manifest.json"),
    summaryBuilder: (chunksMeta) => ({
      source: "https://www.asapsemi.com/",
      extractedAt: new Date().toISOString(),
      totalCategories: allCategories.length,
      chunkSize: CATEGORY_CHUNK_SIZE,
      totalChunks: chunksMeta.length,
      domains: domainCounts,
      chunks: chunksMeta,
    }),
  });

  console.log(`Saved ${allCategories.length} categories across ${Math.ceil(allCategories.length / CATEGORY_CHUNK_SIZE)} chunks.`);
}

async function extractProducts() {
  const seen = new Map();
  const topSelling = [];

  for (const sm of PRODUCT_SITEMAPS) {
    const name = sm.url.split("/").pop();
    try {
      const xml = await fetchXml(sm.url);
      const entries = parseSitemapUrls(xml);
      const slice = Number.isFinite(sm.limit) ? entries.slice(0, sm.limit) : entries;

      for (const entry of slice) {
        if (!seen.has(entry.url)) {
          const rec = parseProductRecord(entry, sm.tag);
          seen.set(entry.url, rec);
          if (sm.tag === "top-selling") {
            topSelling.push(rec);
          }
        }
      }
      console.log(`[Products] ${name}: ${slice.length}/${entries.length} (unique total: ${seen.size})`);
    } catch (err) {
      console.warn(`[Products] Failed ${name}: ${err.message}`);
    }
  }

  const allProducts = Array.from(seen.values());
  const domainCounts = {};
  for (const p of allProducts) {
    domainCounts[p.domain] = (domainCounts[p.domain] || 0) + 1;
  }

  await writeChunkedJson({
    items: allProducts,
    chunkSize: PRODUCT_CHUNK_SIZE,
    chunksDir: PRODUCTS_DIR,
    chunkPrefix: "product-chunk",
    mainFile: path.join(PRODUCTS_DIR, "manifest.json"),
    summaryBuilder: (chunksMeta) => ({
      source: "https://www.asapsemi.com/",
      extractedAt: new Date().toISOString(),
      note: "Full asapsemi.com catalog spans 2,994 sitemaps. This dataset includes all top-selling products plus sampled products across all major catalog domains, divided into chunks.",
      totalProducts: allProducts.length,
      chunkSize: PRODUCT_CHUNK_SIZE,
      totalChunks: chunksMeta.length,
      domains: domainCounts,
      chunks: chunksMeta,
    }),
  });

  console.log(`Saved ${allProducts.length} products across ${Math.ceil(allProducts.length / PRODUCT_CHUNK_SIZE)} chunks.`);
}

await extractCategories();
await extractProducts();
