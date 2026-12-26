import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { AboutAndFaqSection } from "@/components/common";
import categoriesData from "@/data/categories.json";
import { getBrandsWithLiveCounts, queryProducts } from "@/data/catalog-feed";
import { ProductCatalogueClient } from "@/features/products";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
  buildMetadata,
  getProductsCatalogueAeoFaqs,
} from "@/features/seo";

const productsDescription = `Browse and filter ${categoriesData.totalProducts.toLocaleString()}+ OEM spare parts, automation hardware, turbine components, and process instrumentation across ${categoriesData.totalCategories} flat product categories.`;

export const metadata: Metadata = buildMetadata({
  title: "Products Catalogue | AllCompo Industrial Sourcing",
  description: productsDescription,
  path: "/products",
  image: "/images/product-box.webp",
});

async function ProductsContent() {
  await connection();
  const brands = getBrandsWithLiveCounts();
  const initialFeed = queryProducts({ page: 1, pageSize: 24 });
  const productFaqs = getProductsCatalogueAeoFaqs(
    categoriesData.totalProducts,
    categoriesData.totalCategories,
    brands.length
  );

  return (
    <>
      <JsonLd
        data={[
          buildCollectionPageSchema({
            title: "Industrial Product Catalogue | AllCompo",
            description: productsDescription,
            path: "/products",
            items: initialFeed.items.map((item) => ({
              name: item.title,
              path: `/products/${item.slug}`,
            })),
          }),
          buildFaqSchema(productFaqs),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
          ]),
        ]}
      />
      <ProductCatalogueClient
        totalExtractedProducts={categoriesData.totalProducts}
        brands={brands.map(({ name, slug, liveProductCount }) => ({
          name,
          slug,
          liveProductCount,
        }))}
        initialFeedItems={initialFeed.items}
        initialFeedTotal={initialFeed.total}
        initialFeedTotalPages={initialFeed.totalPages}
      />
      <AboutAndFaqSection
        aboutEyebrow="About Our Product Catalogue"
        aboutTitle="Engineering-Verified Parts Built for Zero-Guesswork Procurement"
        aboutParagraphs={[
          "AllCompo's product catalogue unifies curated industrial assemblies and OEM and NSN-indexed spare parts into one searchable index with instant Cards and Table inspection.",
          "Every part request is verified for dimensional tolerances, alloy grades, electrical ratings, and datasheet compatibility before our commercial team confirms pricing and delivery.",
        ]}
        aboutHighlights={[
          { label: "Catalogue Coverage", value: "OEM & NSN Hardware" },
          { label: "Quotation Basis", value: "Formal Technical RFQ" },
          { label: "Dispatch Terms", value: "EXW · FOB · CIF · DDP" },
          { label: "Audit Trail", value: "CoC & Material Test Logs" },
        ]}
        faqTitle="Product Catalogue FAQs"
        faqDescription="How to search MPNs and NSNs, request formal quotations, and verify compliance certificates."
        faqs={productFaqs}
        ctaLabel="Submit Custom BOM Quote →"
      />
    </>
  );
}

export default function ProductsPage() {
  return (
    <main>
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-xs text-[#6d737f] sm:px-6 lg:px-8">
            Loading industrial product catalogue...
          </div>
        }
      >
        <ProductsContent />
      </Suspense>
    </main>
  );
}
