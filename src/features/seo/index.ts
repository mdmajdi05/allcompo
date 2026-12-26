export { SITE_CONFIG, buildAbsoluteUrl, getSiteUrl } from "./config";
export { buildMetadata } from "./metadata";
export { getCoreSitemapEntries } from "./sitemap-data";
export { JsonLd } from "./components/JsonLd";
export { AeoFaqBlock } from "./components/AeoFaqBlock";
export {
  getBrandAeoFaqs,
  getBrandsDirectoryAeoFaqs,
  getCategoriesDirectoryAeoFaqs,
  getCategoryAeoFaqs,
  getProductAeoFaqs,
  getProductsCatalogueAeoFaqs,
} from "./aeo";
export {
  buildArticleSchema,
  buildBrandSchema,
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
  buildHowToSchema,
  buildOrganizationSchema,
  buildProductSchema,
  buildWebPageSchema,
  buildWebSiteSchema,
  type BreadcrumbItem,
  type ListSchemaItem,
} from "./schemas";
