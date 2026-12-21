import type { BrandWithCount } from "@/data/catalog-feed";
import type { CatalogProduct, FaqItem } from "@/types";

/** Generates concise AEO-ready FAQ pairs for a category detail page. */
export function getCategoryAeoFaqs(title: string, totalProducts: number): FaqItem[] {
  return [
    {
      id: "cat-faq-count",
      question: `How many ${title} components are available for quotation at AllCompo?`,
      answer: `AllCompo currently indexes ${totalProducts.toLocaleString()} part numbers in ${title}, covering factory-new OEM stock, traceable legacy spares, and cross-referenced equivalents available for formal quotation.`,
    },
    {
      id: "cat-faq-quote",
      question: `How quickly does AllCompo quote ${title} inquiries?`,
      answer: `Single-SKU ${title} requests submitted with a part number or NSN are typically quoted within 4 business hours. Multi-line BOMs requiring technical cross-verification are returned within 24–48 hours.`,
    },
    {
      id: "cat-faq-docs",
      question: `What compliance documentation is provided with ${title} shipments?`,
      answer: `Eligible ${title} shipments include OEM Certificates of Conformance (CoC), EN 10204 3.1 material test reports, dimensional inspection sheets, RoHS/REACH declarations, and export certificates of origin upon request.`,
    },
  ];
}

/** Generates concise AEO-ready FAQ pairs for an OEM brand catalogue page. */
export function getBrandAeoFaqs(brand: BrandWithCount): FaqItem[] {
  const countText =
    brand.liveProductCount > 0
      ? `${brand.liveProductCount.toLocaleString()} indexed part numbers in our catalogue alongside on-demand sourcing across ${brand.productLines.join(", ")}`
      : `direct on-demand OEM sourcing across ${brand.productLines.join(", ")}`;

  return [
    {
      id: "brand-faq-scope",
      question: `Which ${brand.name} product lines does AllCompo supply?`,
      answer: `AllCompo supports procurement within ${brand.sector} (${brand.origin}) with ${countText}. Submit your ${brand.name} part number or serial/frame reference to confirm stock and lead time.`,
    },
    {
      id: "brand-faq-legacy",
      question: `Can AllCompo source obsolete or discontinued ${brand.name} parts?`,
      answer: `Yes. When ${brand.name} parts are discontinued or on extended factory lead times, our sourcing engineers locate verified surplus/NOS inventory or validate form-fit-function OEM successors.`,
    },
    {
      id: "brand-faq-terms",
      question: `How do I request a formal quotation for ${brand.name} spares?`,
      answer: `Select any indexed ${brand.name} part card to pre-fill the SKU quotation form, or submit your multi-line ${brand.name} BOM to quotes@allcompo.com under EXW, FOB, CIF, or DDP delivery terms.`,
    },
  ];
}

/** Generates concise AEO-ready FAQ pairs for an individual product detail page. */
export function getProductAeoFaqs(product: CatalogProduct): FaqItem[] {
  return [
    {
      id: "prod-faq-rfq",
      question: `How do I request pricing and lead time for ${product.mpn}?`,
      answer: `Use the Request Quotation form on this page with your required quantity and destination port. Single-SKU quotes for ${product.mpn} (${product.manufacturer}) are returned within 4 business hours with confirmed availability and delivery terms.`,
    },
    {
      id: "prod-faq-equiv",
      question: `Does AllCompo verify OEM authenticity and equivalents for ${product.mpn}?`,
      answer: `Yes. Every ${product.mpn} inquiry in ${product.category} undergoes engineering verification against manufacturer datasheets, ratings, and NSN/CAGE records before a commercial quotation is issued.`,
    },
    {
      id: "prod-faq-docs",
      question: `What quality documentation is available for ${product.mpn}?`,
      answer: `AllCompo supplies traceable Certificates of Conformance (CoC), material test reports where applicable, and pre-shipment inspection verification tailored to your plant audit requirements.`,
    },
  ];
}

/** AEO FAQs for the /brands OEM directory page. */
export function getBrandsDirectoryAeoFaqs(brandCount: number): FaqItem[] {
  return [
    {
      id: "brands-dir-scope",
      question: "How many OEM manufacturers does AllCompo support?",
      answer: `Our directory highlights ${brandCount} primary industrial manufacturers across turbines, rotating equipment, automation, instrumentation, electrical drives, and flow control, backed by global sourcing for 4,000+ additional OEMs on RFQ.`,
    },
    {
      id: "brands-dir-provenance",
      question: "Are all brand components genuine OEM parts with traceability?",
      answer:
        "Yes. Every brand-specific order is procured through verified OEM and authorized distribution channels with lot traceability, serial confirmation, and Certificates of Conformance upon request.",
    },
    {
      id: "brands-dir-unlisted",
      question: "What if the manufacturer or part number I need is not listed on the site?",
      answer:
        "Submit your manufacturer name, part number, or nameplate photo to our engineering desk via the Contact page. We quote unlisted OEM spares and multi-brand BOM packages within 24–48 hours.",
    },
  ];
}

/** AEO FAQs for the /categories directory page. */
export function getCategoriesDirectoryAeoFaqs(
  categoryCount: number,
  productCount: number
): FaqItem[] {
  return [
    {
      id: "cats-dir-structure",
      question: "How is the AllCompo product catalogue organized?",
      answer: `The catalogue is organized into ${categoryCount} flat system categories covering ${productCount.toLocaleString()} indexed OEM and NSN components—eliminating deep nested menus so engineers can locate parts directly by system class.`,
    },
    {
      id: "cats-dir-crossref",
      question: "Can AllCompo match NSN, CAGE codes, and cross-category equivalents?",
      answer: `Yes. Our application engineers map 13-digit National Stock Numbers (NSN), military standard prefixes (MS/NAS/AS), and OEM part numbers across all ${categoryCount} categories before issuing formal quotations.`,
    },
    {
      id: "cats-dir-turnaround",
      question: "What is the quotation turnaround for multi-category BOM lists?",
      answer:
        "Single-SKU category inquiries receive formal pricing and lead time within 4 business hours, while multi-category BOM schedules are consolidated into one commercial quote within 24–48 hours.",
    },
  ];
}

/** AEO FAQs for the /products full catalogue page. */
export function getProductsCatalogueAeoFaqs(
  productCount: number,
  categoryCount = 0,
  brandCount = 0
): FaqItem[] {
  const taxonomyText =
    categoryCount > 0 && brandCount > 0
      ? `any of the ${categoryCount} product categories, or ${brandCount} OEM brands`
      : "product category or OEM brand";
  return [
    {
      id: "prods-cat-search",
      question: "How do I search and filter components in the AllCompo product catalogue?",
      answer: `You can filter all ${productCount.toLocaleString()}+ components by Manufacturer Part Number (MPN), National Stock Number (NSN), ${taxonomyText}, and toggle between Cards and Table views.`,
    },
    {
      id: "prods-cat-rfq",
      question: "Why are products supplied on a Request-for-Quotation basis instead of fixed checkout?",
      answer:
        "Industrial OEM spares depend on batch availability, revision compatibility, export compliance, and material certification requirements. Pre-quote engineering verification eliminates specification mismatches and confirms accurate ex-works or landed lead times.",
    },
    {
      id: "prods-cat-moq",
      question: "Does AllCompo support single-unit maintenance orders as well as bulk plant orders?",
      answer:
        "Yes. We fulfill low-MOQ urgent shutdown spares as well as scheduled annual blanket POs under EXW, FOB, CIF, and DDP international shipping terms.",
    },
  ];
}
