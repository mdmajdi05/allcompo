import type {
  BlogPostItem,
  BrandDirectoryItem,
  CatalogProduct,
  FaqItem,
  ProcessStepItem,
} from "@/types";
import { SITE_CONFIG, buildAbsoluteUrl, getSiteUrl } from "./config";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface ListSchemaItem {
  name: string;
  path: string;
}

const MONTH_INDEX: Record<string, string> = {
  Jan: "01",
  Feb: "02",
  Mar: "03",
  Apr: "04",
  May: "05",
  Jun: "06",
  Jul: "07",
  Aug: "08",
  Sep: "09",
  Oct: "10",
  Nov: "11",
  Dec: "12",
};

function parseDisplayDateToIso(displayDate: string): string {
  const match = displayDate.trim().match(/^([A-Za-z]{3})\s+(\d{1,2}),\s+(\d{4})$/);
  if (!match) return displayDate;
  const [, mon, day, year] = match;
  const mm = MONTH_INDEX[mon];
  if (!mm) return displayDate;
  return `${year}-${mm}-${day.padStart(2, "0")}`;
}

export function buildOrganizationSchema(): Record<string, unknown> {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}#organization`,
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.shortName,
    url: siteUrl,
    logo: buildAbsoluteUrl(SITE_CONFIG.logoPath),
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales & technical quotation",
        email: SITE_CONFIG.email,
        telephone: SITE_CONFIG.phone,
        availableLanguage: ["English"],
      },
    ],
    knowsAbout: [
      "Industrial Spare Parts Sourcing",
      "OEM Turbine Components",
      "NSN & CAGE Cross-Referencing",
      "Industrial Automation & Controls",
      "Process Valves & Hydraulics",
    ],
  };
}

export function buildWebSiteSchema(): Record<string, unknown> {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}#website`,
    name: SITE_CONFIG.name,
    url: siteUrl,
    publisher: {
      "@id": `${siteUrl}#organization`,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteUrl}/products/{search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildAbsoluteUrl(item.path),
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildHowToSchema(
  name: string,
  description: string,
  steps: ProcessStepItem[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    step: steps.map((step, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: step.title,
      text: step.description,
    })),
  };
}

export function buildCollectionPageSchema({
  title,
  description,
  path,
  items = [],
}: {
  title: string;
  description: string;
  path: string;
  items?: ListSchemaItem[];
}): Record<string, unknown> {
  const url = buildAbsoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.name,
        url: buildAbsoluteUrl(item.path),
      })),
    },
  };
}

export function buildBrandSchema(brand: BrandDirectoryItem): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Brand",
    name: brand.name,
    description: brand.description,
    logo: buildAbsoluteUrl(brand.logo),
    url: buildAbsoluteUrl(`/brands/${brand.slug}`),
  };
}

export function buildProductSchema(product: CatalogProduct): Record<string, unknown> {
  const productUrl = buildAbsoluteUrl(`/products/${product.slug}`);
  const quoteUrl = buildAbsoluteUrl(`/products/${product.slug}#quote`);
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    mpn: product.mpn,
    sku: product.mpn,
    description: product.fullDescription || product.shortDescription,
    category: product.category,
    image: [buildAbsoluteUrl(product.image)],
    url: productUrl,
    brand: {
      "@type": "Brand",
      name: product.manufacturer,
    },
    additionalProperty: product.specifications.map((spec) => ({
      "@type": "PropertyValue",
      name: spec.parameter,
      value: spec.value,
    })),
    offers: {
      "@type": "Offer",
      url: quoteUrl,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      description: "Supplied on formal technical quotation (RFQ) basis with OEM traceability.",
      seller: {
        "@type": "Organization",
        "@id": `${siteUrl}#organization`,
        name: SITE_CONFIG.name,
      },
    },
  };
}

export function buildArticleSchema(post: BlogPostItem): Record<string, unknown> {
  const url = buildAbsoluteUrl(`/blog/${post.slug}`);
  const siteUrl = getSiteUrl();
  const datePublished = parseDisplayDateToIso(post.publishedAt);
  const dateModified = parseDisplayDateToIso(post.updatedAt);

  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: post.title,
    description: post.excerpt,
    image: [buildAbsoluteUrl(post.image)],
    datePublished,
    dateModified,
    articleSection: post.category,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@type": "Organization",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${siteUrl}#organization`,
      name: SITE_CONFIG.name,
      logo: {
        "@type": "ImageObject",
        url: buildAbsoluteUrl(SITE_CONFIG.logoPath),
      },
    },
  };
}

export function buildWebPageSchema({
  type = "WebPage",
  title,
  description,
  path,
}: {
  type?: "WebPage" | "AboutPage" | "ContactPage";
  title: string;
  description: string;
  path: string;
}): Record<string, unknown> {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": type,
    name: title,
    description,
    url: buildAbsoluteUrl(path),
    isPartOf: {
      "@id": `${siteUrl}#website`,
    },
  };
}
