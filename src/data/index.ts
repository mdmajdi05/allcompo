import type {
  AboutOperatorAdvantage,
  AboutPillarItem,
  AboutProcessStep,
  AboutResultMetric,
  AboutScopeItem,
  BlogPostItem,
  BrandDirectoryItem,
  CatalogProduct,
  FaqItem,
  FeaturedProductItem,
  FeaturePillar,
  IndustryServedItem,
  ManufacturerItem,
  NavLink,
  ProcessStepItem,
  ProductCategoryItem,
  SiteCategoryItem,
  TestimonialItem,
  TrustedPartnerItem,
} from "@/types";
import aboutData from "./about.json";
import blogData from "./blog.json";
import brandsData from "./brands.json";
import catalogData from "./catalog.json";
import categoriesData from "./categories.json";
import homeData from "./home.json";
import siteCategoriesData from "./site-categories.json";

export const SITE_NAV_LINKS = homeData.navLinks as NavLink[];
export const SEARCH_FILTER_TABS = homeData.searchFilterTabs as readonly string[];
export const WHY_CHOOSE_US_PILLARS = homeData.whyChooseUsPillars as FeaturePillar[];
export const FEATURED_PRODUCTS = homeData.featuredProducts as FeaturedProductItem[];
export const TRUSTED_PARTNERS = homeData.trustedPartners as TrustedPartnerItem[];
export const HOW_IT_WORKS_STEPS = homeData.howItWorksSteps as ProcessStepItem[];
export const TESTIMONIALS = homeData.testimonials as TestimonialItem[];
export const HOME_FAQS = homeData.faqs as FaqItem[];
export const ENGINEERING_SUPPORT_ITEMS = homeData.engineeringSupport;

export const ABOUT_WHO_WE_ARE = aboutData.whoWeAre;
export const ABOUT_STAND_FOR = aboutData.whatWeStandFor as AboutPillarItem[];
export const ABOUT_OPERATOR_ADVANTAGES =
  aboutData.whyOperatorsChooseUs as AboutOperatorAdvantage[];
export const ABOUT_RESULTS = aboutData.results as AboutResultMetric[];
export const ABOUT_SCOPE_ITEMS = aboutData.scopeItems as AboutScopeItem[];
export const INDUSTRIES_SERVED = aboutData.industriesServed as IndustryServedItem[];
export const ABOUT_PROCESS_STEPS = aboutData.processSteps as AboutProcessStep[];

export const BRAND_SECTORS = brandsData.sectors;
export const BRAND_DIRECTORY = brandsData.brands as BrandDirectoryItem[];

export const BLOG_CATEGORIES = blogData.categories;
export const BLOG_POSTS = blogData.posts as BlogPostItem[];

export const CATALOG_CATEGORIES = categoriesData.categories as ProductCategoryItem[];
export const SITE_CATEGORIES = siteCategoriesData as SiteCategoryItem[];
export const MAJOR_CATEGORIES = CATALOG_CATEGORIES.filter((c) => c.featured);
export const FEATURED_MANUFACTURERS =
  catalogData.featuredManufacturers as ManufacturerItem[];
export const CATALOG_PRODUCTS = catalogData.products as CatalogProduct[];
