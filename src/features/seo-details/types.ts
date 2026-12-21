export type SeoPageType =
  | "Home"
  | "About"
  | "Contact"
  | "Blog"
  | "Product"
  | "Category"
  | "Brand"
  | "System";

export type SeoStatus = "Healthy" | "Warning" | "NoIndex";

export type SeoImportance = "Important" | "N/A";
export type SectionOptimizationStatus = "Optimized" | "Needs Attention" | "N/A";
export type SeoKeywordIntent =
  | "commercial"
  | "transactional"
  | "informational"
  | "navigational";
export type SeoKeywordPriority = "high" | "medium" | "low";

export interface SeoKeywordAuditItem {
  id: string;
  keyword: string;
  intent: SeoKeywordIntent;
  priority: SeoKeywordPriority;
  targetPage: string;
  inTitle: boolean;
  inDescription: boolean;
  inH1: boolean;
  inOpening100Words: boolean;
  inUrlSlug: boolean;
  uses: number;
  densityPercent: number;
}

export interface SeoLinkItem {
  label: string;
  href: string;
  kind: "internal" | "external";
}

export interface SeoImageItem {
  src: string;
  alt: string | null;
  priority?: boolean;
}

export interface SeoSectionAnalysis {
  id: string;
  pageId: string;
  pagePath: string;
  pageLabel: string;
  pageType: SeoPageType;
  sectionName: string;
  componentName: string;
  seoImportance: SeoImportance;
  optimizationStatus: SectionOptimizationStatus;
  seoNote: string;
  contentSummary: string;
  targetKeywords: string[];
  h1: string[];
  h2: string[];
  h3: string[];
  h4: string[];
  p: string[];
  internalLinks: SeoLinkItem[];
  externalLinks: SeoLinkItem[];
  images: SeoImageItem[];
  missingElements: string[];
}

export interface SeoPageSectionGroup {
  pageId: string;
  pagePath: string;
  pageLabel: string;
  pageType: SeoPageType;
  totalSections: number;
  importantSections: number;
  totalH1: number;
  totalH2: number;
  totalH3: number;
  totalH4: number;
  totalP: number;
  totalInternalLinks: number;
  totalExternalLinks: number;
  totalImages: number;
  sections: SeoSectionAnalysis[];
}

export interface SeoRouteRecord {
  id: string;
  path: string;
  slug: string;
  pageType: SeoPageType;
  source: string;
  metaTitle: string | null;
  metaDescription: string | null;
  canonicalUrl: string | null;
  robots: string;
  ogTitle: string | null;
  ogDescription: string | null;
  ogImage: string | null;
  schemas: string[];
  inSitemap: boolean;
  status: SeoStatus;
  issues: string[];
}

export interface SeoSchemaUsageItem {
  schemaType: string;
  scope: string;
  routeCount: number;
  pagesUsedOn: string;
  notes: string;
}

export interface SeoTechnicalItem {
  name: string;
  endpointOrSetting: string;
  configured: boolean;
  valueSummary: string;
  details: string;
}

export interface SeoIssueItem {
  id: string;
  severity: "warning" | "info";
  category: string;
  routePath: string;
  message: string;
}

export interface SeoOverviewMetrics {
  totalWebsiteUrls: number;
  inspectedRouteCount: number;
  chunkedProductUrls: number;
  pagesWithMetadata: number;
  missingTitlesOrDescriptions: number;
  totalSchemasImplemented: number;
  totalUrlsInSitemap: number;
  totalWarnings: number;
}

export interface SeoDetailsReport {
  generatedForSiteUrl: string;
  overview: SeoOverviewMetrics;
  records: SeoRouteRecord[];
  pageSections: SeoPageSectionGroup[];
  schemas: SeoSchemaUsageItem[];
  technical: SeoTechnicalItem[];
  issues: SeoIssueItem[];
  keywords: SeoKeywordAuditItem[];
}
