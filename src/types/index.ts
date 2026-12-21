export interface NavLink {
  label: string;
  href: string;
}

export interface FeaturePillar {
  number: string;
  title: string;
  description: string;
}

export interface ProductCategoryItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  productCount: number;
  featured?: boolean;
}

export interface ProductSpecRow {
  parameter: string;
  value: string;
}

export interface CatalogProduct {
  id: string;
  slug: string;
  mpn: string;
  manufacturer: string;
  category: string;
  categorySlug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  imageAlt: string;
  attributes: string[];
  specifications: ProductSpecRow[];
}

export interface FeaturedProductItem {
  id: string;
  slug: string;
  sku: string;
  category: string;
  title: string;
  specSummary: string;
  image: string;
  imageAlt: string;
}

export interface TrustedPartnerItem {
  id: string;
  name: string;
  specialty: string;
}

export interface ManufacturerItem {
  id: string;
  name: string;
  description: string;
}

export interface ProcessStepItem {
  step: string;
  title: string;
  description: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  sector: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface AboutScopeItem {
  id: string;
  title: string;
  description: string;
  icon: "coverage" | "verification" | "global";
}

export interface IndustryServedItem {
  id: string;
  title: string;
  description: string;
}

export interface AboutProcessStep {
  stepTag: string;
  title: string;
  description: string;
}

export interface AboutPillarItem {
  number: string;
  title: string;
  description: string;
}

export interface AboutOperatorAdvantage {
  id: string;
  title: string;
  description: string;
}

export interface AboutResultMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface BrandDirectoryItem {
  id: string;
  slug: string;
  name: string;
  sector: string;
  origin: string;
  partsCount: number;
  logo: string;
  description: string;
  productLines: string[];
  inCatalog: boolean;
  aliases?: string[];
  apps?: string[];
}

export interface SiteCategoryItem {
  id: string;
  name: string;
  slug: string;
  group: string;
  maker: string;
  description: string;
  intro: string;
  partCount: number;
  image: string;
  icon: string;
  features: string[];
  categorySlugs: string[];
}

export interface BlogSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  image?: string;
  imageAlt?: string;
}

export interface BlogPostItem {
  id: string;
  slug: string;
  category: "OEM Components" | "Procurement" | "Maintenance" | "Automation";
  eyebrow: string;
  title: string;
  shortTitle: string;
  excerpt: string;
  author: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  sections: BlogSection[];
  relatedProductSlug: string;
}
