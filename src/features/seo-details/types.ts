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
  schemas: SeoSchemaUsageItem[];
  technical: SeoTechnicalItem[];
  issues: SeoIssueItem[];
}
