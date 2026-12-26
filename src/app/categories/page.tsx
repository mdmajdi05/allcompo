import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { AboutAndFaqSection } from "@/components/common";
import { CATALOG_CATEGORIES } from "@/data";
import categoriesData from "@/data/categories.json";
import {
  CategoriesHeroAndGrid,
  FeaturedManufacturersSection,
} from "@/features/categories";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
  buildMetadata,
  getCategoriesDirectoryAeoFaqs,
} from "@/features/seo";

const categoriesDescription = `Browse ${categoriesData.totalCategories} flat product categories covering ${categoriesData.totalProducts.toLocaleString()} industrial, automation, electronic, aviation, and marine components.`;

export const metadata: Metadata = buildMetadata({
  title: "Categories | AllCompo Industrial Sourcing",
  description: categoriesDescription,
  path: "/categories",
  image: "/images/turbine-4.webp",
});

async function CategoriesContent() {
  await connection();
  const categoryFaqs = getCategoriesDirectoryAeoFaqs(
    CATALOG_CATEGORIES.length,
    categoriesData.totalProducts
  );

  return (
    <>
      <JsonLd
        data={[
          buildCollectionPageSchema({
            title: "Product Categories | AllCompo Industrial Sourcing",
            description: categoriesDescription,
            path: "/categories",
            items: CATALOG_CATEGORIES.map((c) => ({
              name: c.title,
              path: `/category/${c.slug}`,
            })),
          }),
          buildFaqSchema(categoryFaqs),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Categories", path: "/categories" },
          ]),
        ]}
      />
      <CategoriesHeroAndGrid />
      <FeaturedManufacturersSection />
      <AboutAndFaqSection
        aboutEyebrow="About Our Category Architecture"
        aboutTitle="Flat System Categories Built for Rapid Engineering Lookup"
        aboutParagraphs={[
          "We eliminated deep multi-level subcategory trees so procurement engineers can jump directly to the exact equipment domain—from aviation and turbine hardware to industrial automation, connectors, and NSN-indexed spares.",
          "Every category maps directly to verified component records and engineering support, allowing seamless cross-category BOM consolidation under one formal quotation.",
        ]}
        aboutHighlights={[
          { label: "Category Structure", value: "Flat System Domains" },
          { label: "Catalogued Parts", value: "Verified OEM & NSN SKUs" },
          { label: "Cross-Referencing", value: "NSN · CAGE · MS/NAS" },
          { label: "Compliance", value: "ISO 9001 Verified QA" },
        ]}
        faqTitle="Category Sourcing FAQs"
        faqDescription="Common questions on navigating our product categories, NSN cross-referencing, and multi-category BOM quotes."
        faqs={categoryFaqs}
        ctaLabel="Request Category Quote →"
      />
    </>
  );
}

export default function CategoriesPage() {
  return (
    <main>
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-xs text-[#6d737f] sm:px-6 lg:px-8">
            Loading product categories...
          </div>
        }
      >
        <CategoriesContent />
      </Suspense>
    </main>
  );
}
