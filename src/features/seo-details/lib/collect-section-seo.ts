import "server-only";
import {
  ABOUT_OPERATOR_ADVANTAGES,
  ABOUT_RESULTS,
  ABOUT_STAND_FOR,
  ABOUT_WHO_WE_ARE,
  BLOG_POSTS,
  BRAND_DIRECTORY,
  CATALOG_CATEGORIES,
  ENGINEERING_SUPPORT_ITEMS,
  FEATURED_MANUFACTURERS,
  FEATURED_PRODUCTS,
  HOW_IT_WORKS_STEPS,
  WHY_CHOOSE_US_PILLARS,
} from "@/data";
import categoriesData from "@/data/categories.json";
import { getBrandsWithLiveCounts } from "@/data/catalog-feed";
import type {
  SectionOptimizationStatus,
  SeoImageItem,
  SeoImportance,
  SeoLinkItem,
  SeoPageSectionGroup,
  SeoPageType,
  SeoSectionAnalysis,
} from "../types";

interface RawSectionInput {
  sectionName: string;
  componentName: string;
  seoImportance: SeoImportance;
  seoNote: string;
  contentSummary: string;
  targetKeywords: string[];
  h1?: string[];
  h2?: string[];
  h3?: string[];
  h4?: string[];
  p?: string[];
  internalLinks?: Array<{ label: string; href: string }>;
  externalLinks?: Array<{ label: string; href: string }>;
  images?: SeoImageItem[];
  extraIssues?: string[];
}

function buildSection(
  pageId: string,
  pagePath: string,
  pageLabel: string,
  pageType: SeoPageType,
  index: number,
  input: RawSectionInput
): SeoSectionAnalysis {
  const h1 = input.h1 ?? [];
  const h2 = input.h2 ?? [];
  const h3 = input.h3 ?? [];
  const h4 = input.h4 ?? [];
  const p = input.p ?? [];
  const internalLinks: SeoLinkItem[] = (input.internalLinks ?? []).map((item) => ({
    label: item.label,
    href: item.href,
    kind: "internal",
  }));
  const externalLinks: SeoLinkItem[] = (input.externalLinks ?? []).map((item) => ({
    label: item.label,
    href: item.href,
    kind: "external",
  }));
  const images = input.images ?? [];

  const missingElements: string[] = [...(input.extraIssues ?? [])];
  for (const img of images) {
    if (!img.alt || !img.alt.trim()) {
      missingElements.push(`Missing alt text for image: ${img.src}`);
    }
  }
  if (
    input.seoImportance === "Important" &&
    input.componentName !== "Header.tsx" &&
    h1.length === 0 &&
    h2.length === 0 &&
    h3.length === 0
  ) {
    missingElements.push("No semantic heading (H1–H3) found in this section.");
  }

  let optimizationStatus: SectionOptimizationStatus = "N/A";
  if (input.seoImportance === "Important") {
    optimizationStatus = missingElements.length > 0 ? "Needs Attention" : "Optimized";
  }

  return {
    id: `${pageId}::${index + 1}::${input.sectionName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    pageId,
    pagePath,
    pageLabel,
    pageType,
    sectionName: input.sectionName,
    componentName: input.componentName,
    seoImportance: input.seoImportance,
    optimizationStatus,
    seoNote: input.seoNote,
    contentSummary: input.contentSummary,
    targetKeywords: input.targetKeywords,
    h1,
    h2,
    h3,
    h4,
    p,
    internalLinks,
    externalLinks,
    images,
    missingElements,
  };
}

function buildPageGroup(
  pageId: string,
  pagePath: string,
  pageLabel: string,
  pageType: SeoPageType,
  rawSections: RawSectionInput[]
): SeoPageSectionGroup {
  const sections = rawSections.map((raw, idx) =>
    buildSection(pageId, pagePath, pageLabel, pageType, idx, raw)
  );

  return {
    pageId,
    pagePath,
    pageLabel,
    pageType,
    totalSections: sections.length,
    importantSections: sections.filter((s) => s.seoImportance === "Important").length,
    totalH1: sections.reduce((sum, s) => sum + s.h1.length, 0),
    totalH2: sections.reduce((sum, s) => sum + s.h2.length, 0),
    totalH3: sections.reduce((sum, s) => sum + s.h3.length, 0),
    totalH4: sections.reduce((sum, s) => sum + s.h4.length, 0),
    totalP: sections.reduce((sum, s) => sum + s.p.length, 0),
    totalInternalLinks: sections.reduce((sum, s) => sum + s.internalLinks.length, 0),
    totalExternalLinks: sections.reduce((sum, s) => sum + s.externalLinks.length, 0),
    totalImages: sections.reduce((sum, s) => sum + s.images.length, 0),
    sections,
  };
}

/** Collects hierarchical Page -> Section -> Individual SEO Details for all page templates. */
export function collectPageSectionDetails(): SeoPageSectionGroup[] {
  const liveBrands = getBrandsWithLiveCounts();
  const sampleCategory = CATALOG_CATEGORIES[0];
  const sampleBrand = liveBrands[0] ?? BRAND_DIRECTORY[0];
  const sampleProduct = FEATURED_PRODUCTS[0];
  const samplePost = BLOG_POSTS[0];

  const homeGroup = buildPageGroup("home", "/", "Home (/)", "Home", [
    {
      sectionName: "Hero Section",
      componentName: "HeroSection.tsx",
      seoImportance: "Important",
      seoNote: "Primary H1 target keyword block, discovery search widget, priority LCP image, and CTA links.",
      contentSummary:
        "Above-the-fold positioning for verified OEM spares, rotating turbine assemblies, process valves, and automation switchgear.",
      targetKeywords: ["industrial components", "OEM spares", "global sourcing", "NSN supply"],
      h1: ["Precision Industrial Components. Reliable Global Sourcing."],
      h2: ["Component Discovery"],
      p: [
        "Verified OEM spares, rotating turbine assemblies, process valves, and automation switchgear—validated against your engineering specs before every quotation.",
        "Search industrial SKUs by part number, OEM brand, or system category.",
      ],
      internalLinks: [{ label: "Browse All Products", href: "/products" }],
      externalLinks: [{ label: "Request Quotation (Email)", href: "mailto:quotes@allcompo.com" }],
      images: [
        {
          src: "/images/turbine-1.webp",
          alt: "Precision machined stainless steel industrial turbine impeller inside CNC workshop",
          priority: true,
        },
      ],
    },
    {
      sectionName: "About Section",
      componentName: "AboutSection.tsx",
      seoImportance: "Important",
      seoNote: "Establishes brand entity authority, quality lab imagery, and links to About and Blog.",
      contentSummary:
        "Explains specification verification, batch traceability, and quotation-first industrial supply.",
      targetKeywords: ["specification clarity", "traceable materials", "quotation-first sourcing"],
      h2: ["Specification Clarity Before Every Single Order"],
      h3: ["Traceable Materials", "Quotation-First Model"],
      p: [
        "AllCompo supports industrial plants, EPC contractors, and maintenance teams across core industrial categories and verified OEM spare parts.",
        "EN 10204 3.1 mill test reports, RoHS declarations, and batch heat records retained.",
      ],
      internalLinks: [
        { label: "About AllCompo", href: "/about" },
        { label: "Engineering Blog", href: "/blog" },
      ],
      images: [
        {
          src: "/images/turbine-2.webp",
          alt: "Industrial quality control metrology lab with precision metal components and calipers",
        },
      ],
    },
    {
      sectionName: "How It Works Section",
      componentName: "HowItWorksSection.tsx",
      seoImportance: "Important",
      seoNote: "Backed by HowTo JSON-LD schema; structures the 4-step RFQ workflow for AEO.",
      contentSummary:
        "Four-step procurement sequence from MPN/BOM submission and engineering check to formal quotation and dispatch.",
      targetKeywords: ["industrial quotation process", "BOM submission", "OEM RFQ workflow"],
      h2: ["Four-Step Quotation Process"],
      h3: HOW_IT_WORKS_STEPS.map((step) => step.title),
      p: [
        "Structured engineering verification from initial part inquiry to traceable export dispatch.",
        ...HOW_IT_WORKS_STEPS.map((step) => step.description),
      ],
      extraIssues: ["No internal link CTA inside this section (uses informational steps only)."],
    },
    {
      sectionName: "Categories Section",
      componentName: "CategoriesSection.tsx",
      seoImportance: "Important",
      seoNote: `Primary internal-linking hub to all ${CATALOG_CATEGORIES.length} flat category landing pages with category images.`,
      contentSummary:
        "Showcases core flat product categories (Aviation, Hardware, NSN, Electronic, Industrial, Electromechanical, etc.).",
      targetKeywords: ["industrial categories", "turbine parts", "connectors", "NSN components"],
      h2: ["Product Categories"],
      h3: CATALOG_CATEGORIES.slice(0, 6).map((cat) => cat.title),
      p: CATALOG_CATEGORIES.slice(0, 3).map((cat) => cat.description),
      internalLinks: [
        { label: "View All Categories", href: "/categories" },
        ...CATALOG_CATEGORIES.map((cat) => ({
          label: cat.title,
          href: `/category/${cat.slug}`,
        })),
      ],
      images: CATALOG_CATEGORIES.slice(0, 6).map((cat) => ({
        src: cat.image,
        alt: cat.imageAlt,
      })),
    },
    {
      sectionName: "Brands Section",
      componentName: "BrandsSection.tsx",
      seoImportance: "Important",
      seoNote: "Links directly to OEM manufacturer pages with brand logo alt attributes.",
      contentSummary:
        "Displays 18 featured OEM manufacturers with direct links to brand-filtered product catalogues.",
      targetKeywords: ["OEM manufacturers", "ABB", "GE", "Swagelok", "Pratt & Whitney"],
      h2: ["Supported Global Manufacturers"],
      h3: liveBrands.slice(0, 18).map((brand) => brand.name),
      internalLinks: [
        { label: "Explore All Brands", href: "/brands" },
        ...liveBrands.slice(0, 18).map((brand) => ({
          label: brand.name,
          href: `/brands/${brand.slug}`,
        })),
      ],
      images: liveBrands.slice(0, 6).map((brand) => ({
        src: brand.logo,
        alt: `${brand.name} logo`,
      })),
    },
    {
      sectionName: "Featured Products Section",
      componentName: "ProductsSection.tsx",
      seoImportance: "Important",
      seoNote: "Highlights core OEM SKUs with product images, internal links, and RFQ mailto actions.",
      contentSummary:
        "Featured verified OEM parts (PLC modules, heat exchangers, valves, instrumentation) with MPN/SKU specs.",
      targetKeywords: ["verified OEM components", "Simatic S7-1200", "plate heat exchanger", "MPN"],
      h2: ["Verified OEM Components"],
      h3: FEATURED_PRODUCTS.map((product) => product.title),
      internalLinks: [
        { label: "View Full Catalogue", href: "/products" },
        ...FEATURED_PRODUCTS.map((product) => ({
          label: product.title,
          href: `/products/${product.slug}`,
        })),
      ],
      externalLinks: FEATURED_PRODUCTS.map((product) => ({
        label: `Quote ${product.sku}`,
        href: `mailto:quotes@allcompo.com?subject=Quotation%20Request%20-%20${encodeURIComponent(product.sku)}`,
      })),
      images: FEATURED_PRODUCTS.map((product) => ({
        src: product.image,
        alt: product.imageAlt,
      })),
    },
    {
      sectionName: "Why Choose Us Section",
      componentName: "WhyChooseUsSection.tsx",
      seoImportance: "Important",
      seoNote: "Supports E-E-A-T procurement trust signals and links to Contact RFQ desk.",
      contentSummary:
        "Outlines technical verification pillars, documentation traceability (CoC, EN 10204 3.1), and logistics.",
      targetKeywords: ["technical sourcing", "EN 10204 3.1", "batch traceability", "OEM compliance"],
      h2: ["Structured Sourcing Built for Technical Teams"],
      h3: WHY_CHOOSE_US_PILLARS.map((pillar) => pillar.title),
      p: [
        "Every quote passes technical validation—eliminating incorrect revisions, unverified surplus risk, and costly turnaround delays on critical equipment.",
      ],
      internalLinks: [{ label: "Contact Sourcing Desk", href: "/contact" }],
    },
    {
      sectionName: "Testimonials Section",
      componentName: "TestimonialsSection.tsx",
      seoImportance: "N/A",
      seoNote: "Social proof section; contains H2 only and no SEO-critical links or images.",
      contentSummary: "Client quotes from plant maintenance and procurement engineering teams.",
      targetKeywords: ["N/A"],
      h2: ["Trusted by Plant & Procurement Teams"],
    },
    {
      sectionName: "Engineering Support Section",
      componentName: "EngineeringSupportSection.tsx",
      seoImportance: "Important",
      seoNote: "Reinforces engineering verification topics and links to Contact & Blog.",
      contentSummary:
        "Details application engineer review of cross-references, obsolete spares, and material certificates.",
      targetKeywords: ["application engineers", "obsolete spares", "cross-reference verification"],
      h2: ["Application Engineers Behind Every Quote"],
      h3: ENGINEERING_SUPPORT_ITEMS.map((item) => item.title),
      p: [
        "Our technical desk reviews frame designations, electrical ratings, and material certificates before any order enters fulfillment.",
      ],
      internalLinks: [
        { label: "Contact Engineering", href: "/contact" },
        { label: "Read Technical Guides", href: "/blog" },
      ],
    },
    {
      sectionName: "Send Us Box Section",
      componentName: "SendUsBoxSection.tsx",
      seoImportance: "N/A",
      seoNote: "Conversion banner focused on direct mailto RFQ action; no internal link equity.",
      contentSummary: "Direct call-to-action for submitting urgent turbine or industrial part RFQs.",
      targetKeywords: ["N/A"],
      h2: ["Need a Turbine or Industrial Part? Let's Quote It."],
      p: [
        "Share your OEM part number, engineering drawing, or turbine frame and stage. Our sourcing desk responds rapidly with availability, condition, traceability docs, and lead time.",
      ],
      externalLinks: [{ label: "Send RFQ Email", href: "mailto:quotes@allcompo.com" }],
    },
    {
      sectionName: "FAQ Section",
      componentName: "FaqSection.tsx",
      seoImportance: "Important",
      seoNote: "Paired with FAQPage JSON-LD schema for AEO / People Also Ask visibility.",
      contentSummary:
        "Answers common procurement questions on MOQs, lead times, traceability certificates, and RFQ process.",
      targetKeywords: ["industrial sourcing FAQ", "CoC traceability", "RFQ turnaround"],
      h2: ["Frequently Asked Questions"],
      p: [
        "Answers to common questions about RFQ turnaround, OEM cross-referencing, quality certificates, and international shipping.",
      ],
      internalLinks: [{ label: "Ask Our Desk", href: "/contact" }],
    },
  ]);

  const aboutGroup = buildPageGroup("about", "/about", "About (/about)", "About", [
    {
      sectionName: "About Hero Section",
      componentName: "AboutHeroSection.tsx",
      seoImportance: "Important",
      seoNote: "Primary About page H1, priority metrology lab image, and breadcrumb/anchor links.",
      contentSummary:
        "Introduces AllCompo's engineering-led procurement desk and verification-first methodology.",
      targetKeywords: ["industrial procurement", "technical verification", "OEM supply"],
      h1: ["Dependable Industrial Procurement Built on Technical Verification"],
      p: [
        "AllCompo supports plant operators, EPC contractors, and maintenance engineers with structured OEM spare parts sourcing and clear commercial quotations.",
      ],
      internalLinks: [
        { label: "Home", href: "/" },
        { label: "How It Works", href: "/#how-it-works" },
        { label: "Who We Are", href: "#who-we-are" },
      ],
      images: [
        {
          src: "/images/turbine-3.webp",
          alt: "Industrial quality control metrology lab with precision machined parts",
          priority: true,
        },
      ],
    },
    {
      sectionName: "Who We Are Section",
      componentName: "WhoWeAreSection.tsx",
      seoImportance: "Important",
      seoNote: "Organization profile and core capabilities for brand entity signals.",
      contentSummary: "Company background, global supply desk coverage, and quality inspection highlights.",
      targetKeywords: ["industrial sourcing partner", "OEM replacement parts", "global logistics"],
      h2: [ABOUT_WHO_WE_ARE.heading],
      h3: ABOUT_WHO_WE_ARE.highlights.map((item) => item.title),
      p: ABOUT_WHO_WE_ARE.paragraphs,
    },
    {
      sectionName: "What We Stand For Section",
      componentName: "WhatWeStandForSection.tsx",
      seoImportance: "Important",
      seoNote: "Compliance, traceability, and QA standards.",
      contentSummary: "Four core operating principles covering traceability, compliance, and speed.",
      targetKeywords: ["quality assurance", "material traceability", "procurement compliance"],
      h2: ["Core Principles Guiding Every Quotation"],
      h3: ABOUT_STAND_FOR.map((pillar) => pillar.title),
    },
    {
      sectionName: "Why Operators Choose Us Section",
      componentName: "WhyOperatorsChooseUsSection.tsx",
      seoImportance: "Important",
      seoNote: "Buyer-intent differentiators for plant maintenance teams.",
      contentSummary: "Operational benefits for turbine, refinery, marine, and manufacturing plants.",
      targetKeywords: ["plant uptime", "critical spares", "zero guesswork procurement"],
      h2: ["Built for Plant Uptime and Zero Guesswork"],
      h3: ABOUT_OPERATOR_ADVANTAGES.map((item) => item.title),
      p: [
        "Designed around the operational realities of maintenance engineers, turnaround planners, and procurement desks.",
      ],
    },
    {
      sectionName: "Results Section",
      componentName: "ResultsSection.tsx",
      seoImportance: "N/A",
      seoNote: "Summary KPI metrics band; informational proof without outbound/internal links.",
      contentSummary: "Displays key SLA and delivery reliability metrics.",
      targetKeywords: ["N/A"],
      h2: ["Measurable Procurement Outcomes"],
      h3: ABOUT_RESULTS.map((metric) => metric.label),
    },
  ]);

  const productsGroup = buildPageGroup("products", "/products", "Products (/products)", "Product", [
    {
      sectionName: "Catalogue Header & Filter Sidebar",
      componentName: "ProductCatalogueClient.tsx",
      seoImportance: "Important",
      seoNote: `Primary H1 for the ${categoriesData.totalProducts.toLocaleString()}-MPN catalogue plus category/brand filter hierarchy.`,
      contentSummary:
        "Searchable MPN/NSN filter sidebar with category pills, brand filters, and cards/table toggle.",
      targetKeywords: ["industrial components catalogue", "MPN search", "NSN parts", "OEM spares"],
      h1: ["Industrial Components & OEM Spares Catalogue"],
      h2: ["Filter Catalogue"],
      h3: ["Categories", "Brands"],
      internalLinks: [
        { label: "Home", href: "/" },
        { label: "Browse Brands", href: "/brands" },
      ],
    },
    {
      sectionName: "Product Cards & Table Grid",
      componentName: "IndexedProductsView.tsx",
      seoImportance: "Important",
      seoNote: "Links paginated indexed MPNs to /products/[slug] and /category/[slug].",
      contentSummary:
        "Paginated product cards and table rows with box packaging imagery, MPNs, categories, and quote actions.",
      targetKeywords: ["MPN", "OEM part number", "industrial spares"],
      h2: ["Product Cards (MPN Titles)"],
      internalLinks: [
        {
          label: "Product Detail Pages (/products/[slug])",
          href: `/products/${sampleProduct?.slug ?? ""}`,
        },
        {
          label: "Category Pages (/category/[slug])",
          href: `/category/${sampleCategory?.slug ?? "aviation"}`,
        },
      ],
      externalLinks: [{ label: "Request Quote (Email)", href: "mailto:quotes@allcompo.com" }],
      images: [
        {
          src: "/images/product-box.webp",
          alt: "AllCompo verified OEM industrial component packaging box",
        },
      ],
    },
    {
      sectionName: "About & FAQ Section",
      componentName: "AboutAndFaqSection.tsx",
      seoImportance: "Important",
      seoNote: "Contextual AEO/GEO copy and FAQPage schema support on catalogue page.",
      contentSummary: "Explains how MPN sourcing works and answers common catalogue quotation questions.",
      targetKeywords: ["industrial component sourcing", "RFQ FAQ", "OEM verification"],
      h2: ["About Industrial Component Sourcing", "Frequently Asked Questions"],
      internalLinks: [
        { label: "About AllCompo", href: "/about" },
        { label: "Contact Us", href: "/contact" },
      ],
    },
  ]);

  const productDetailGroup = buildPageGroup(
    "product-detail",
    "/products/[slug]",
    "Product Detail (/products/[slug])",
    "Product",
    [
      {
        sectionName: "Product Hero & Specifications",
        componentName: "ProductDetailView.tsx",
        seoImportance: "Important",
        seoNote: "Dynamic product H1 (MPN + title), Product JSON-LD, priority image, and category/brand links.",
        contentSummary:
          "Detailed technical specification table, manufacturer provenance, availability, and direct quote CTA.",
        targetKeywords: ["MPN", "SKU", "technical specifications", "OEM replacement"],
        h1: [sampleProduct ? `${sampleProduct.title} (${sampleProduct.sku})` : "{Product Title}"],
        h2: ["Technical Specifications"],
        internalLinks: [
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: "Category Link", href: `/category/${sampleCategory?.slug ?? "aviation"}` },
          { label: "Brand Link", href: `/brands/${sampleBrand?.slug ?? "abb"}` },
          { label: "Request Quote via Contact", href: "/contact" },
        ],
        images: [
          {
            src: sampleProduct?.image ?? "/images/product-box.webp",
            alt: sampleProduct?.imageAlt ?? "Verified industrial OEM component",
            priority: true,
          },
        ],
      },
      {
        sectionName: "Related Products & Product FAQ",
        componentName: "ProductDetailView.tsx & AeoFaqBlock.tsx",
        seoImportance: "Important",
        seoNote: "Cross-links related OEM spares and answers part-specific RFQ questions.",
        contentSummary: "Related SKUs from the same category plus product-level AEO FAQ.",
        targetKeywords: ["related components", "product sourcing FAQ", "spare parts"],
        h2: ["Related Components", "Product Sourcing FAQ"],
        h3: ["Related Product Cards"],
        internalLinks: [
          { label: "Related Product (/products/[slug])", href: `/products/${sampleProduct?.slug ?? ""}` },
          { label: "Contact RFQ Desk", href: "/contact" },
        ],
      },
    ]
  );

  const categoriesGroup = buildPageGroup(
    "categories",
    "/categories",
    "Categories (/categories)",
    "Category",
    [
      {
        sectionName: "Categories Hero & Flat Category Grid",
        componentName: "CategoriesHeroAndGrid.tsx",
        seoImportance: "Important",
        seoNote: `Main category hub H1, category thumbnails, and direct links to all ${CATALOG_CATEGORIES.length} flat category routes.`,
        contentSummary:
          "Flat 11-category taxonomy with no nested levels, linking directly to each category landing page.",
        targetKeywords: ["industrial categories", "aviation parts", "electromechanical", "connectors"],
        h1: ["Industrial Equipment & Component Categories"],
        h2: CATALOG_CATEGORIES.map((c) => c.title),
        internalLinks: [
          { label: "Home", href: "/" },
          ...CATALOG_CATEGORIES.map((c) => ({
            label: c.title,
            href: `/category/${c.slug}`,
          })),
        ],
        images: CATALOG_CATEGORIES.slice(0, 6).map((c) => ({
          src: c.image,
          alt: c.imageAlt,
        })),
      },
      {
        sectionName: "Featured Manufacturers Section",
        componentName: "FeaturedManufacturersSection.tsx",
        seoImportance: "Important",
        seoNote: "Cross-links major OEMs to /brands/[slug] and direct RFQ mailto.",
        contentSummary: "Highlights key OEM brands across multiple industrial equipment categories.",
        targetKeywords: ["featured OEM manufacturers", "multi-category sourcing"],
        h2: ["Featured OEM Manufacturers", "Need Multi-Category Sourcing?"],
        h3: FEATURED_MANUFACTURERS.map((m) => m.name),
        internalLinks: [
          { label: "Brand Pages (/brands/[slug])", href: `/brands/${sampleBrand?.slug ?? "abb"}` },
        ],
        externalLinks: [{ label: "Request Quote (Email)", href: "mailto:quotes@allcompo.com" }],
      },
      {
        sectionName: "About & FAQ Section",
        componentName: "AboutAndFaqSection.tsx",
        seoImportance: "Important",
        seoNote: "Category-level AEO overview and FAQ block.",
        contentSummary: "Overview of category organization and procurement FAQ.",
        targetKeywords: ["product categories", "category sourcing FAQ"],
        h2: ["About Our Product Categories", "Frequently Asked Questions"],
        internalLinks: [
          { label: "About AllCompo", href: "/about" },
          { label: "Contact Desk", href: "/contact" },
        ],
      },
    ]
  );

  const categoryDetailGroup = buildPageGroup(
    "category-detail",
    "/category/[slug]",
    "Category Detail (/category/[slug])",
    "Category",
    [
      {
        sectionName: "Category Hero & Breadcrumbs",
        componentName: "CategoryDetailView.tsx",
        seoImportance: "Important",
        seoNote: "Dynamic category H1, hero image, BreadcrumbList & CollectionPage schema.",
        contentSummary: "Category-specific value proposition, part coverage, and direct RFQ links.",
        targetKeywords: ["category spares", "OEM parts", "industrial supply"],
        h1: [sampleCategory ? `${sampleCategory.title} Components & Spares` : "{Category Name}"],
        internalLinks: [
          { label: "Home", href: "/" },
          { label: "Categories", href: "/categories" },
          { label: "All Products", href: "/products" },
          { label: "Contact RFQ", href: `/contact?category=${sampleCategory?.slug ?? "aviation"}` },
        ],
        images: [
          {
            src: sampleCategory?.image ?? "/images/turbine-4.webp",
            alt: sampleCategory?.imageAlt ?? "Industrial category components",
            priority: true,
          },
        ],
      },
      {
        sectionName: "Category Product Listing & Brands Sidebar",
        componentName: "CategoryDetailView.tsx & AeoFaqBlock.tsx",
        seoImportance: "Important",
        seoNote: "Paginated MPN cards and internal links to matching OEM brand pages.",
        contentSummary: "Paginated category products, related OEM brand links, and category FAQ.",
        targetKeywords: ["category MPNs", "OEM brands", "category FAQ"],
        h2: ["Available MPNs & Spares", "OEM Brands in This Category", "Category FAQ"],
        internalLinks: [
          { label: "All Brands", href: "/brands" },
          { label: "Brand Detail (/brands/[slug])", href: `/brands/${sampleBrand?.slug ?? "abb"}` },
          { label: "Full Catalogue", href: "/products" },
        ],
      },
    ]
  );

  const brandsGroup = buildPageGroup("brands", "/brands", "Brands (/brands)", "Brand", [
    {
      sectionName: "Brands Directory Hero & Sector Filter",
      componentName: "BrandsDirectoryClient.tsx",
      seoImportance: "Important",
      seoNote: `Main OEM directory H1, brand logos, and links to all ${BRAND_DIRECTORY.length} manufacturer pages.`,
      contentSummary: "Searchable directory of supported OEM brands with direct links to brand catalogues.",
      targetKeywords: ["OEM brands", "industrial manufacturers", "ABB", "GE", "Swagelok"],
      h1: ["OEM Brands & Supported Manufacturers"],
      h2: ["Brands by Industrial Sector", "Can't Find Your OEM Brand?"],
      h3: ["Traceable OEM Provenance", "Cross-Reference & Legacy Support", "Direct RFQ Turnaround"],
      internalLinks: [
        { label: "Home", href: "/" },
        { label: "Browse All Products", href: "/products" },
        { label: "Contact RFQ Desk", href: "/contact" },
        ...liveBrands.slice(0, 12).map((b) => ({
          label: b.name,
          href: `/brands/${b.slug}`,
        })),
      ],
      images: liveBrands.slice(0, 6).map((b) => ({
        src: b.logo,
        alt: `${b.name} logo`,
      })),
    },
    {
      sectionName: "About & FAQ Section",
      componentName: "AboutAndFaqSection.tsx",
      seoImportance: "Important",
      seoNote: "Brand sourcing AEO overview and FAQ block.",
      contentSummary: "Explains OEM brand verification, legacy spares, and multi-brand BOM quoting.",
      targetKeywords: ["OEM brand sourcing", "brand FAQ", "legacy parts"],
      h2: ["About OEM Brand Sourcing", "Frequently Asked Questions"],
      internalLinks: [
        { label: "About AllCompo", href: "/about" },
        { label: "Contact Us", href: "/contact" },
      ],
    },
  ]);

  const brandDetailGroup = buildPageGroup(
    "brand-detail",
    "/brands/[slug]",
    "Brand Detail (/brands/[slug])",
    "Brand",
    [
      {
        sectionName: "Brand Hero & Manufacturer Sourcing Summary",
        componentName: "ProductCatalogueClient.tsx",
        seoImportance: "Important",
        seoNote: "Dynamic brand H1 ({Brand} Products & Spares), brand logo, sector summary, and RFQ CTA.",
        contentSummary: "Manufacturer overview, primary sector, origin, documentation SLA, and quote CTA.",
        targetKeywords: ["brand products", "OEM spares", "manufacturer sourcing"],
        h1: [sampleBrand ? `${sampleBrand.name} Products & Spares` : "{Brand Name} Products & Spares"],
        h2: ["Filter Catalogue"],
        h3: ["Categories", "Brands"],
        internalLinks: [
          { label: "Home", href: "/" },
          { label: "Browse All Brands", href: "/brands" },
          { label: "Contact RFQ Desk", href: "/contact" },
        ],
        externalLinks: [
          {
            label: `Request ${sampleBrand?.name ?? "OEM"} Quote (Email)`,
            href: `mailto:quotes@allcompo.com?subject=${encodeURIComponent(sampleBrand?.name ?? "OEM")}%20Quote`,
          },
        ],
        images: [
          {
            src: sampleBrand?.logo ?? "/images/Logo.webp",
            alt: `${sampleBrand?.name ?? "OEM"} logo`,
          },
        ],
      },
      {
        sectionName: "Brand Product Grid & About/FAQ",
        componentName: "IndexedProductsView.tsx & AboutAndFaqSection.tsx",
        seoImportance: "Important",
        seoNote: "Brand-filtered MPNs plus brand-specific AEO description & FAQ.",
        contentSummary: "All MPNs under the selected brand plus brand sourcing context and FAQ.",
        targetKeywords: ["brand MPNs", "OEM parts FAQ"],
        h2: [`About ${sampleBrand?.name ?? "OEM"} Supply`, "Frequently Asked Questions"],
        internalLinks: [
          { label: "Product Detail (/products/[slug])", href: `/products/${sampleProduct?.slug ?? ""}` },
          { label: "About AllCompo", href: "/about" },
        ],
      },
    ]
  );

  const blogGroup = buildPageGroup("blog", "/blog", "Blog (/blog)", "Blog", [
    {
      sectionName: "Blog Hero & Featured Guide",
      componentName: "BlogListingClient.tsx",
      seoImportance: "Important",
      seoNote: "Editorial hub H1, priority featured article image, and featured guide link.",
      contentSummary: "Highlights flagship engineering procurement article and category filter.",
      targetKeywords: ["industrial sourcing blog", "engineering guides", "procurement"],
      h1: ["Industrial Sourcing & Engineering Blog"],
      h2: [BLOG_POSTS[0]?.title ?? "Featured Technical Guide"],
      internalLinks: [
        { label: "Home", href: "/" },
        { label: "Contact Engineering", href: "/contact" },
        ...(samplePost
          ? [{ label: samplePost.title, href: `/blog/${samplePost.slug}` }]
          : []),
      ],
      images: samplePost
        ? [
          {
            src: samplePost.image,
            alt: samplePost.imageAlt,
            priority: true,
          },
        ]
        : [],
    },
    {
      sectionName: "Blog Articles Grid & RFQ Banner",
      componentName: "BlogListingClient.tsx",
      seoImportance: "Important",
      seoNote: "Internal links to all technical guides with article thumbnails and bottom RFQ CTA.",
      contentSummary: "Grid of all published technical guides covering turbines, BOMs, and metallurgy.",
      targetKeywords: ["superalloy spares", "industrial BOM", "technical procurement"],
      h2: ["Need Sourcing Assistance for Your Next Project?"],
      h3: BLOG_POSTS.map((post) => post.title),
      internalLinks: BLOG_POSTS.map((post) => ({
        label: post.title,
        href: `/blog/${post.slug}`,
      })),
      externalLinks: [{ label: "Request Quotation (Email)", href: "mailto:quotes@allcompo.com" }],
      images: BLOG_POSTS.map((post) => ({
        src: post.image,
        alt: post.imageAlt,
      })),
    },
  ]);

  const blogDetailGroup = buildPageGroup(
    "blog-detail",
    "/blog/[slug]",
    "Blog Post (/blog/[slug])",
    "Blog",
    [
      {
        sectionName: "Article Hero, TOC & Body",
        componentName: "BlogDetailView.tsx",
        seoImportance: "Important",
        seoNote: "BlogPosting JSON-LD, article H1, hero/section images, TOC, and product links.",
        contentSummary: "Long-form engineering guide with table of contents and related SKU card.",
        targetKeywords: ["technical sourcing guide", "engineering takeaways", "OEM spares"],
        h1: [samplePost?.title ?? "{Article Title}"],
        h2: ["In This Guide", "Engineering & Procurement Takeaways"],
        h3: ["Related Component", "Request Formal Quotation"],
        internalLinks: [
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: "Contact Us", href: "/contact" },
          ...(sampleProduct
            ? [{ label: sampleProduct.title, href: `/products/${sampleProduct.slug}` }]
            : []),
        ],
        externalLinks: [{ label: "Request Quote (Email)", href: "mailto:quotes@allcompo.com" }],
        images: samplePost
          ? [
            {
              src: samplePost.image,
              alt: samplePost.imageAlt,
              priority: true,
            },
          ]
          : [],
      },
      {
        sectionName: "Related Guides",
        componentName: "BlogDetailView.tsx",
        seoImportance: "Important",
        seoNote: "Internal article-to-article linking with thumbnails to pass PageRank.",
        contentSummary: "Cross-links 3 related technical procurement articles.",
        targetKeywords: ["related guides", "engineering blog"],
        h2: ["More Technical Sourcing Guides"],
        h3: BLOG_POSTS.slice(1, 4).map((p) => p.title),
        internalLinks: BLOG_POSTS.slice(1, 4).map((p) => ({
          label: p.title,
          href: `/blog/${p.slug}`,
        })),
        images: BLOG_POSTS.slice(1, 4).map((p) => ({
          src: p.image,
          alt: p.imageAlt,
        })),
      },
    ]
  );

  const contactGroup = buildPageGroup("contact", "/contact", "Contact (/contact)", "Contact", [
    {
      sectionName: "Contact Hero & Direct RFQ Desk",
      componentName: "ContactSectionClient.tsx",
      seoImportance: "Important",
      seoNote: "Primary Contact H1, BOM lookup helper, and direct mailto RFQ links.",
      contentSummary: "Direct email RFQ desk, MPN lookup helper, and technical inquiry workflow.",
      targetKeywords: ["contact industrial sourcing", "RFQ desk", "BOM verification"],
      h1: ["Contact Our Industrial Sourcing & RFQ Desk"],
      h2: ["Direct Procurement Channels", "How We Process Technical RFQs"],
      h3: ["BOM & MPN Verification", "Traceability & Compliance"],
      internalLinks: [
        { label: "Home", href: "/" },
        { label: "Browse Products", href: "/products" },
      ],
      externalLinks: [{ label: "Email quotes@allcompo.com", href: "mailto:quotes@allcompo.com" }],
    },
  ]);

  const htmlSitemapGroup = buildPageGroup(
    "html-sitemap",
    "/html-sitemap",
    "HTML Sitemap (/html-sitemap)",
    "System",
    [
      {
        sectionName: "HTML Sitemap Directory",
        componentName: "html-sitemap/page.tsx",
        seoImportance: "Important",
        seoNote: "Crawlable internal link hub for core pages, XML endpoints, categories, brands, products, and blog.",
        contentSummary: "Structured HTML directory linking all indexable sections and machine endpoints.",
        targetKeywords: ["HTML sitemap", "site directory", "XML sitemap"],
        h1: ["HTML Sitemap & Website Directory"],
        h2: [
          "Core Pages",
          "Product Categories",
          "OEM Brands",
          "Featured Products",
          "Technical Guides",
          "Need a Formal Quotation?",
        ],
        h3: ["Machine-Readable Indexes"],
        internalLinks: [
          { label: "Home", href: "/" },
          { label: "Categories", href: "/categories" },
          { label: "Brands", href: "/brands" },
          { label: "Products", href: "/products" },
          { label: "Blog", href: "/blog" },
          { label: "XML Sitemap Index", href: "/sitemap-index" },
          { label: "Core XML Sitemap", href: "/sitemap.xml" },
          { label: "LLMs Context", href: "/llms.txt" },
          { label: "Robots Policy", href: "/robots.txt" },
        ],
        externalLinks: [{ label: "Request Quote (Email)", href: "mailto:quotes@allcompo.com" }],
      },
    ]
  );

  const sharedLayoutGroup = buildPageGroup(
    "shared-layout",
    "* (All Pages)",
    "Shared Header & Footer (Global)",
    "System",
    [
      {
        sectionName: "Global Header Navigation",
        componentName: "Header.tsx",
        seoImportance: "Important",
        seoNote: "Site-wide top-level internal links to categories, brands, products, blog, and contact.",
        contentSummary: "Primary site navigation bar with brand logo and mega-dropdowns.",
        targetKeywords: ["AllCompo navigation", "products", "categories", "brands"],
        internalLinks: [
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Products", href: "/products" },
          { label: "Categories", href: "/categories" },
          { label: "Brands", href: "/brands" },
          { label: "Blog", href: "/blog" },
          { label: "Contact", href: "/contact" },
        ],
        externalLinks: [{ label: "Request a Quote (Email)", href: "mailto:quotes@allcompo.com" }],
        images: [
          {
            src: "/images/Logo.webp",
            alt: "AllCompo Industrial Sourcing",
            priority: true,
          },
        ],
      },
      {
        sectionName: "Global Footer & Social Links",
        componentName: "Footer.tsx & SocialLinks.tsx",
        seoImportance: "Important",
        seoNote: "Site-wide crawlable footer links (including HTML Sitemap) and external social profiles.",
        contentSummary: "Footer navigation columns, brand logo, direct RFQ contact, and social links.",
        targetKeywords: ["footer links", "HTML sitemap", "AllCompo Industrial Sourcing"],
        h3: ["Quick Links", "Key Categories", "RFQ & Support"],
        internalLinks: [
          { label: "About", href: "/about" },
          { label: "Products", href: "/products" },
          { label: "Categories", href: "/categories" },
          { label: "Brands", href: "/brands" },
          { label: "Blog", href: "/blog" },
          { label: "Contact", href: "/contact" },
          { label: "HTML Sitemap", href: "/html-sitemap" },
        ],
        externalLinks: [
          { label: "Email quotes@allcompo.com", href: "mailto:quotes@allcompo.com" },
          { label: "Social Links (WhatsApp / Facebook / Instagram / X / LinkedIn)", href: "https://allcompo.com" },
        ],
        images: [
          {
            src: "/images/Logo.webp",
            alt: "AllCompo Industrial Sourcing",
          },
        ],
      },
    ]
  );

  return [
    homeGroup,
    aboutGroup,
    productsGroup,
    productDetailGroup,
    categoriesGroup,
    categoryDetailGroup,
    brandsGroup,
    brandDetailGroup,
    blogGroup,
    blogDetailGroup,
    contactGroup,
    htmlSitemapGroup,
    sharedLayoutGroup,
  ];
}

