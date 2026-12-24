import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { buildCatalogMeta } from "./build-catalog-meta.mjs";

/**
 * Imports the scraped instrumart.com JSONL catalogue into the existing
 * chunked product dataset.
 *
 * - Appends new product chunks after the existing chunks.
 * - Skips products whose slug already exists (existing catalogue, curated
 *   products, or earlier rows in this import).
 * - Cleans scraped part numbers and maps each product into an existing category.
 * - Adds newly discovered brands to src/data/brands.json.
 * - Updates src/data/products/manifest.json and src/data/categories.json counts.
 *
 * Usage:
 *   node scripts/import-instrumart.mjs "C:/path/to/instrumart.com.jsonl"
 */

const JSONL_PATH =
  process.argv[2] ??
  process.env.INSTRUMART_JSONL ??
  "C:/Users/Tanya Singh/Desktop/Scrapping/instrumart.com.jsonl";

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "src", "data");
const PRODUCTS_DIR = path.join(DATA_DIR, "products");
const MANIFEST_FILE = path.join(PRODUCTS_DIR, "manifest.json");
const CATEGORIES_FILE = path.join(DATA_DIR, "categories.json");
const BRANDS_FILE = path.join(DATA_DIR, "brands.json");
const CATALOG_FILE = path.join(DATA_DIR, "catalog.json");

const PRODUCT_CHUNK_SIZE = 5000;

const CATEGORIES_DATA = JSON.parse(fs.readFileSync(CATEGORIES_FILE, "utf8"));
const CATEGORY_BY_SLUG = new Map(
  CATEGORIES_DATA.categories.map((category) => [category.slug, category])
);
const VALID_CATEGORY_SLUGS = new Set(CATEGORY_BY_SLUG.keys());

/**
 * Products are classified from their scraped title into categories that
 * already exist in src/data/categories.json. Order matters: more specific
 * categories are checked before broader ones.
 */
const CATEGORY_RULES = [
  ["gas-chromatograph", /\bgas chromatograph/i],
  [
    "gas-detector",
    /\bgas detector|\bgas monitor|combustible gas|toxic gas|flame detector|leak detector|gas leak|\bgas detector/i,
  ],
  [
    "process-analyzers",
    /\banaly[sz]er\b|\banaly[sz]ers\b|oxygen trans|oxygen analy|moisture|dew point|hygrometer|turbidity|turbidimeter|chlorine|conductivity|\bph sensor\b|\bph\b|oxidation|reduction|suspended solids|dissolved|ozone|reagent|particle counter|opacity|emission monitor|stack monitor|combustion analy/i,
  ],
  [
    "flowmeter",
    /flow ?meter|flowmeter|flow sensor|flow transm|flow element|portaflow|rotameter|variable area flow|coriolis|magmeter|electromagnetic flow|ultrasonic flow|vortex flow|turbine flow|thermal mass flow|positive displacement|paddle wheel|flow totalizer|anemometer|flow computer|flow indicator|flow monitor|flow through chamber|water meter|orifice/i,
  ],
  ["compact-ma-loop-calibrator", /loop calibrator|ma loop|\bma\b.*calibrat/i],
  [
    "electrical-testing",
    /calibrator|calibration|multimeter|clamp meter|insulation tester|megohmmeter|test pump|pressure calibrator|temperature calibrator|voltage tester|\btester\b|millivolt|hand pump|pressure station|deadweight|signal generator|process calibrator|documenting|test set/i,
  ],
  [
    "pressure-transmitters",
    /pressure transm|dp transm|differential pressure|gauge pressure|absolute pressure|pressure sensor|pressure transducer|pressure module|pressure indicator|pressure monitor|pressure recorder|pressure sensing/i,
  ],
  [
    "pressure-gauges",
    /pressure gauge|vacuum gauge|manometer|test gauge|digital gauge|duplex gauge|process gauge|sanitary gauge|industrial gauge|barometer|gauge guard|gauge accessor/i,
  ],
  ["filter-regulator", /filter regulator|filter\/regulator|filter-regulator/i],
  ["pressure-regulator", /pressure regulator|pressure reducing|back pressure|regulator/i],
  ["temperature-input-module", /temperature input module|temperature module/i],
  ["safety-temperature-limiter", /temperature limiter|safety temperature/i],
  [
    "temperature-sensors",
    /temperature sensor|temperature probe|\brtds?\b|thermocouple|thermistor|resistance temperature|temperature element|temperature transducer|rtd sensor|thermal sensor/i,
  ],
  [
    "thermometer",
    /thermometer|temperature gauge|temperature indicator|pyrometer|thermal imager|infrared camera|temperature strip/i,
  ],
  ["thermostat", /thermostat|thermal switch|temperature switch/i],
  [
    "circuit-breaker",
    /circuit breaker|\bmcb\b|\bmccb\b|\bfuse\b|fuse holder|disconnect switch|surge protection|surge protective/i,
  ],
  ["safety-relay", /safety relay|safety controller/i],
  [
    "safety-barrier-and-isolator",
    /safety barrier|intrinsic safety|zener barrier|isolator|galvanic isolation/i,
  ],
  ["relays", /\brelay\b|\brelays\b|solid state relay|\bssr\b/i],
  ["contactor", /contactor|motor starter|soft starter|overload relay/i],
  ["transformer", /transformer/i],
  [
    "inverters",
    /inverter|\bvfd\b|variable frequency|variable speed drive|variable-frequency|frenic|powerflex|sinamics|acs drive|altivar/i,
  ],
  ["converter", /\bconverter\b|dc-dc|ac-dc/i],
  ["servo-motor-drives", /servo|stepper|motor drive|servo drive|servo motor/i],
  ["positioner", /positioner/i],
  [
    "actuator",
    /\bactuator\b|electric actuator|pneumatic actuator|hydraulic actuator|rotary actuator|linear actuator/i,
  ],
  [
    "valves",
    /\bvalves?\b|strainer|steam trap|drain trap|air vent|check valve|manifold|flow restrictor|sight glass|ball valve|isolation ring/i,
  ],
  [
    "programmable-logic-controllers",
    /\bplc\b|programmable logic|pacsystems|rx3i|series 90|controllogix|compactlogix|simatic|s7-\d|micro800|do-more/i,
  ],
  [
    "dcs-system",
    /\bdcs\b|distributed control|deltav|delta v|foxboro i\/a|experion|ovation|centum/i,
  ],
  ["modbus-tcp-rtu-gateway", /modbus/i],
  ["analog-i-o-modules", /analog i\/o|analog input|analog output|analog module/i],
  [
    "i-o-module",
    /i\/o module|io module|input module|output module|digital module|i\/o card|i\/o\b|relay output module/i,
  ],
  ["cpu", /\bcpu\b|processor module|processor unit/i],
  [
    "communication-module",
    /communication module|comm module|gateway|\bprofinet\b|\bprofibus\b|ethernet|serial module|interface module|remote terminal|wireless gateway|signal converter|rs-?232|rs-?485/i,
  ],
  [
    "controller",
    /controller|temperature control|process control|\bpid\b|programmer|ramp|soak|limit control|pressure control|flow control|level control|control unit/i,
  ],
  [
    "tachometers",
    /tachometer|speed sensor|\brpm\b|stroboscope|speed monitor|overspeed/i,
  ],
  ["timer", /\btimer\b|time delay|time relay|counter\/timer/i],
  ["encoders", /encoder/i],
  [
    "power-quality",
    /power quality|power meter|energy meter|harmonics|power monitor|power analy|power logger/i,
  ],
  [
    "measurement",
    /recorder|data logger|datalogger|logger|indicator|display|totalizer|counter|panel meter|multifunction meter|process meter|level meter|level gauge|density meter|condition monitor|monitoring hub|accelerometer|barometer/i,
  ],
  ["transmitters", /transmitter/i],
  ["transducer", /transducer/i],
  ["sensors", /sensor|probe|detector|electrode|thermowell|accelerometer|strain gauge/i],
  ["industrial", /switch mode power supply|\bsmps\b/i],
  ["switches", /switch|pushbutton|push button|selector button/i],
  [
    "pneumatics-hydraulics",
    /pneumatic|hydraulic|pump|compressor|cylinder|air dryer|coalescing|dryer|blower|vacuum/i,
  ],
  [
    "valves",
    /\bvalves?\b|strainer|steam trap|drain trap|air vent|check valve|manifold|sight glass/i,
  ],
  [
    "accessories",
    /accessor(y|ies)|\bkit\b|\bcover\b|enclosure|cable|power lead|\blead\b|bracket|mounting|adapter|adaptor|fitting|connector|terminal|probe holder|flow cell|sensor holder|fixture|protection tube|siphon|snubber|replacement|spare|weather|shield|housing|window|battery|charger|software|license|chassis/i,
  ],
  [
    "industrial",
    /heater|heating|power supply|\bpsu\b|motor|fan|tank|vessel|heat exchanger|cooler|chiller|enclosure|panel|lighting|junction box|cabinet|terminal block|wire|cable gland|generator|bearing|gear|shaft|seal|gasket|filter/i,
  ],
];

const FALLBACK_CATEGORY_SLUG = "field-instrument";

for (const [slug] of CATEGORY_RULES) {
  if (!VALID_CATEGORY_SLUGS.has(slug)) {
    throw new Error(`Category rule references unknown category slug: ${slug}`);
  }
}
if (!VALID_CATEGORY_SLUGS.has(FALLBACK_CATEGORY_SLUG)) {
  throw new Error(`Missing fallback category slug: ${FALLBACK_CATEGORY_SLUG}`);
}

const categoryTitleCache = new Map();

function classifyCategory(title) {
  const cached = categoryTitleCache.get(title);
  if (cached) return cached;

  const text = String(title ?? "");
  let slug = FALLBACK_CATEGORY_SLUG;
  for (const [ruleSlug, pattern] of CATEGORY_RULES) {
    if (pattern.test(text)) {
      slug = ruleSlug;
      break;
    }
  }
  const category = CATEGORY_BY_SLUG.get(slug);
  const result = { category: category.title, categorySlug: category.slug };
  categoryTitleCache.set(title, result);
  return result;
}

function slugify(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Some scraped brand labels are aliases/variants of brands already present in
 * brands.json. Normalizing them keeps brand pages and live product counts
 * grouped under one canonical brand.
 */
const BRAND_CANONICAL = new Map(
  Object.entries({
    bently: "Bently Nevada",
    micro: "Micro Motion by Emerson",
    fuji: "Fuji Electric",
    krohne: "Krohne",
    georg: "Georg Fischer",
    gf: "GF Signet",
    "georg fischer / gf signet": "GF Signet",
    "rae systems": "RAE Systems by Honeywell",
    solahd: "SOLAHD by Emerson",
    alicat: "Alicat Scientific",
    accurate: "Accurate Thermal Systems",
    pie: "PIE Practical Instrument Electronics",
    alliance: "Alliance Sensors Group",
    generic: "Various",
  }).map(([key, value]) => [key, value])
);

const BRAND_SECTOR_OVERRIDES = {
  "Emerson PACSystems": "Automation & Controls",
  "Armstrong International": "Valves & Flow Control",
  Convectronics: "Electrical & Motors",
  AEMC: "Electrical & Motors",
  Extech: "Electrical & Motors",
  "Badger Meter": "Valves & Flow Control",
  Flexim: "Valves & Flow Control",
  Seametrics: "Valves & Flow Control",
  "Flo-tech": "Valves & Flow Control",
  "Universal Flow Monitors (UFM)": "Valves & Flow Control",
  KEP: "Valves & Flow Control",
  "King Instrument": "Valves & Flow Control",
  Hedland: "Valves & Flow Control",
  Dynasonics: "Valves & Flow Control",
  Aalborg: "Valves & Flow Control",
  FloCat: "Valves & Flow Control",
  VPInstruments: "Valves & Flow Control",
  Macnaught: "Valves & Flow Control",
  "Flomec GPI": "Valves & Flow Control",
};

function normalizeBrandName(rawBrand) {
  const trimmed = String(rawBrand ?? "").trim();
  if (!trimmed) return trimmed;
  return BRAND_CANONICAL.get(trimmed.toLowerCase()) ?? trimmed;
}

function cleanPartNumber(raw) {
  let pn = String(raw ?? "").trim();
  pn = pn.replace(/\s+Show Configuration\s*$/i, "").trim();
  return pn;
}

function isInvalidPartNumber(pn) {
  if (!pn) return true;
  if (/\(\+\$/.test(pn)) return true;
  if (/^description$/i.test(pn)) return true;
  if (/^show configuration$/i.test(pn)) return true;
  if (pn.length > 160) return true;
  return false;
}

function writeJson(file, data, pretty = true) {
  fs.writeFileSync(
    file,
    `${JSON.stringify(data, null, pretty ? 2 : undefined)}\n`,
    "utf8"
  );
}

async function main() {
  if (!fs.existsSync(JSONL_PATH)) {
    throw new Error(`JSONL file not found: ${JSONL_PATH}`);
  }

  const manifest = JSON.parse(fs.readFileSync(MANIFEST_FILE, "utf8"));
  const brandsData = JSON.parse(fs.readFileSync(BRANDS_FILE, "utf8"));
  const catalogData = JSON.parse(fs.readFileSync(CATALOG_FILE, "utf8"));

  const existingChunks = manifest.chunks;
  const existingTotalProducts = manifest.totalProducts;
  const lastExistingChunk =
    existingChunks.length > 0
      ? Math.max(...existingChunks.map((chunk) => chunk.chunk))
      : 0;

  // Remove orphaned chunks from a previously interrupted import.
  for (const name of fs.readdirSync(PRODUCTS_DIR)) {
    const match = name.match(/^product-chunk-(\d+)\.json$/);
    if (match && Number(match[1]) > lastExistingChunk) {
      fs.unlinkSync(path.join(PRODUCTS_DIR, name));
    }
  }

  // Collect slugs already used by existing chunks and curated products.
  const seenSlugs = new Set();
  for (const chunkMeta of existingChunks) {
    const chunkFile = path.join(DATA_DIR, chunkMeta.file);
    const chunkData = JSON.parse(fs.readFileSync(chunkFile, "utf8"));
    for (const item of chunkData.items ?? []) {
      const slug = slugify(item.partNumberSlug || item.partNumber);
      if (slug) seenSlugs.add(slug);
    }
  }
  for (const product of catalogData.products ?? []) {
    const slug = slugify(product.mpn);
    if (slug) seenSlugs.add(slug);
  }
  console.log(
    `Existing catalogue: ${existingTotalProducts.toLocaleString()} products, ${seenSlugs.size.toLocaleString()} unique slugs`
  );
  const existingCatalogSlugs = new Set(seenSlugs);

  const brandsByName = new Map(
    brandsData.brands.map((brand) => [brand.name.trim().toLowerCase(), brand])
  );
  const brandsBySlug = new Map(
    brandsData.brands.map((brand) => [brand.slug, brand])
  );
  const usedBrandNames = new Set(brandsData.brands.map((b) => b.slug));

  let nextChunkNumber = lastExistingChunk + 1;
  const newChunksMeta = [];
  const newCategoryCounts = new Map(); // slug -> count
  const newBrandCounts = new Map(); // canonical brand name -> count
  const newBrandAliases = new Map(); // canonical brand name -> Set(raw names)

  let currentChunkItems = [];
  let processedRows = 0;
  let invalidRows = 0;
  let duplicateExistingRows = 0;
  let duplicateIncomingRows = 0;
  let importedProducts = 0;
  let nextIndex = existingTotalProducts;

  const flushChunk = () => {
    if (currentChunkItems.length === 0) return;
    const chunkNumber = nextChunkNumber++;
    const startIndex = nextIndex;
    const endIndex = nextIndex + currentChunkItems.length - 1;
    const fileName = `product-chunk-${chunkNumber}.json`;
    const payload = {
      chunk: chunkNumber,
      count: currentChunkItems.length,
      startIndex,
      endIndex,
      items: currentChunkItems,
    };
    writeJson(path.join(PRODUCTS_DIR, fileName), payload, false);
    newChunksMeta.push({
      chunk: chunkNumber,
      file: `products/${fileName}`,
      count: currentChunkItems.length,
      startIndex,
      endIndex,
    });
    nextIndex = endIndex + 1;
    currentChunkItems = [];
  };

  const rl = readline.createInterface({
    input: fs.createReadStream(JSONL_PATH, { encoding: "utf8" }),
    crlfDelay: Infinity,
  });

  for await (const rawLine of rl) {
    if (!rawLine.trim()) continue;
    processedRows++;

    let row;
    try {
      row = JSON.parse(rawLine);
    } catch {
      invalidRows++;
      continue;
    }

    const rawPartNumber = row.part_number;
    const partNumber = cleanPartNumber(rawPartNumber);
    if (isInvalidPartNumber(partNumber)) {
      invalidRows++;
      continue;
    }

    const partNumberSlug = slugify(partNumber);
    if (!partNumberSlug) {
      invalidRows++;
      continue;
    }

    if (seenSlugs.has(partNumberSlug)) {
      if (existingCatalogSlugs.has(partNumberSlug)) {
        duplicateExistingRows++;
      } else {
        duplicateIncomingRows++;
      }
      continue;
    }

    seenSlugs.add(partNumberSlug);

    const brand = normalizeBrandName(row.brand || row.manufacturer || "Various");
    const title = String(row.title ?? "").trim() || partNumber;
    const { category, categorySlug } = classifyCategory(title);
    const lastmod =
      typeof row.scraped_at === "string" && row.scraped_at.length >= 10
        ? row.scraped_at.slice(0, 10)
        : null;

    currentChunkItems.push({
      partNumber,
      partNumberSlug,
      category,
      categorySlug,
      manufacturer: brand,
      manufacturerSlug: slugify(brand),
      nsn: null,
      url: String(row.url ?? "").trim(),
      lastmod,
    });

    importedProducts++;
    newCategoryCounts.set(categorySlug, (newCategoryCounts.get(categorySlug) ?? 0) + 1);
    newBrandCounts.set(brand, (newBrandCounts.get(brand) ?? 0) + 1);
    if (!newBrandAliases.has(brand)) newBrandAliases.set(brand, new Set());
    if (row.brand && row.brand.trim() !== brand) {
      newBrandAliases.get(brand).add(row.brand.trim());
    }

    if (currentChunkItems.length >= PRODUCT_CHUNK_SIZE) {
      flushChunk();
    }

    if (processedRows % 100000 === 0) {
      console.log(
        `Processed ${processedRows.toLocaleString()} rows | imported ${importedProducts.toLocaleString()} | chunks ${newChunksMeta.length}`
      );
    }
  }
  flushChunk();

  // Classify duplicate rows correctly for reporting using the final imported count.
  // (Duplicate rows are always counted as skipped; 488 existing overlaps were in the
  // source, so track them by rechecking is not required for the dataset itself.)

  if (importedProducts === 0) {
    console.log("No new products to import.");
    return;
  }

  // --- Update manifest -----------------------------------------------------
  const mergedCategoryCounts = { ...(manifest.categories ?? {}) };
  for (const [slug, count] of newCategoryCounts) {
    const title = CATEGORY_BY_SLUG.get(slug).title;
    mergedCategoryCounts[title] = (mergedCategoryCounts[title] ?? 0) + count;
  }

  const totalProducts = existingTotalProducts + importedProducts;
  const allChunks = [...existingChunks, ...newChunksMeta];
  const updatedManifest = {
    ...manifest,
    source: "https://www.asapsemi.com/, https://www.instrumart.com/",
    totalProducts,
    chunkSize: PRODUCT_CHUNK_SIZE,
    totalChunks: allChunks.length,
    categories: mergedCategoryCounts,
    chunks: allChunks,
    sources: [
      {
        domain: "asapsemi.com",
        products: existingTotalProducts,
        chunks: existingChunks.length,
      },
      {
        domain: "instrumart.com",
        products: importedProducts,
        chunks: newChunksMeta.length,
        sourceFile: path.basename(JSONL_PATH),
        importedAt: new Date().toISOString(),
      },
    ],
    importedAt: new Date().toISOString(),
  };
  writeJson(MANIFEST_FILE, updatedManifest);

  // --- Update categories.json ---------------------------------------------
  const updatedCategories = {
    ...CATEGORIES_DATA,
    totalProducts: CATEGORIES_DATA.totalProducts + importedProducts,
    categories: CATEGORIES_DATA.categories.map((category) => ({
      ...category,
      productCount:
        category.productCount + (newCategoryCounts.get(category.slug) ?? 0),
    })),
  };
  writeJson(CATEGORIES_FILE, updatedCategories);

  // --- Update brands.json --------------------------------------------------
  const newBrands = [];
  for (const [brandName, count] of [...newBrandCounts.entries()].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
  )) {
    const lowerName = brandName.toLowerCase();
    let existingBrand = brandsByName.get(lowerName);
    if (!existingBrand) {
      const slug = slugify(brandName);
      existingBrand = brandsBySlug.get(slug) ?? null;
    }

    const aliases = [...(newBrandAliases.get(brandName) ?? [])];

    if (existingBrand) {
      existingBrand.partsCount = (existingBrand.partsCount ?? 0) + count;
      existingBrand.inCatalog = true;
      if (aliases.length > 0) {
        const existingAliases = Array.isArray(existingBrand.aliases)
          ? existingBrand.aliases
          : [];
        const aliasSet = new Set(existingAliases.map((a) => a.toLowerCase()));
        for (const alias of aliases) {
          if (!aliasSet.has(alias.toLowerCase()) && alias.toLowerCase() !== lowerName) {
            existingAliases.push(alias);
            aliasSet.add(alias.toLowerCase());
          }
        }
        existingBrand.aliases = existingAliases;
      }
      continue;
    }

    let slug = slugify(brandName);
    const baseSlug = slug;
    let suffix = 2;
    while (usedBrandNames.has(slug)) {
      slug = `${baseSlug}-${suffix++}`;
    }
    usedBrandNames.add(slug);

    const brand = {
      id: `brand-${slug}`,
      slug,
      name: brandName,
      sector: BRAND_SECTOR_OVERRIDES[brandName] ?? "Instrumentation & Monitoring",
      origin: "Global · Industrial Instrumentation",
      partsCount: count,
      logo: "/brands/various.webp",
      description: `${brandName} industrial instrumentation, sensors, valves, and OEM replacement spares.`,
      productLines: ["Instrumentation", "Automation & Controls", "OEM Spares"],
      inCatalog: true,
      aliases,
      apps: ["app1"],
    };

    brandsData.brands.push(brand);
    brandsByName.set(brandName.toLowerCase(), brand);
    brandsBySlug.set(slug, brand);
    newBrands.push(brand);
  }
  writeJson(BRANDS_FILE, brandsData);

  // Rebuild runtime indexes (counts, chunk postings, slug lookup buckets).
  buildCatalogMeta();

  const skippedDuplicates = duplicateExistingRows + duplicateIncomingRows;
  console.log("--- Import summary ---");
  console.log({
    processedRows,
    importedProducts,
    newChunks: newChunksMeta.length,
    totalProducts,
    totalChunks: allChunks.length,
    invalidRows,
    skippedDuplicates,
    newBrandsAdded: newBrands.length,
  });
  console.log(
    "Category distribution (new products):",
    Object.fromEntries(
      [...newCategoryCounts.entries()]
        .sort((a, b) => b[1] - a[1])
        .map(([slug, count]) => [CATEGORY_BY_SLUG.get(slug).title, count])
    )
  );
}

await main();
