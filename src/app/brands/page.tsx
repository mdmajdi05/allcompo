import { Suspense } from "react";
import type { Metadata } from "next";
import { connection } from "next/server";
import { AboutAndFaqSection } from "@/components/common";
import { getBrandsWithLiveCounts } from "@/data/catalog-feed";
import { BrandsDirectoryClient } from "@/features/brands";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
  buildMetadata,
  getBrandsDirectoryAeoFaqs,
} from "@/features/seo";

export const metadata: Metadata = buildMetadata({
  title: "OEM Brands | AllCompo Industrial Sourcing",
  description:
    "Explore supported industrial OEM manufacturers including GE, Siemens, ABB, Flender, Honeywell, Swagelok, and Allen-Bradley.",
  path: "/brands",
});

async function BrandsContent() {
  await connection();
  const brands = getBrandsWithLiveCounts();
  const brandFaqs = getBrandsDirectoryAeoFaqs(brands.length);

  return (
    <>
      <JsonLd
        data={[
          buildCollectionPageSchema({
            title: "OEM Brands | AllCompo Industrial Sourcing",
            description:
              "Explore supported industrial OEM manufacturers including GE, Siemens, ABB, Flender, Honeywell, Swagelok, and Allen-Bradley.",
            path: "/brands",
            items: brands
              .filter((b) => b.slug !== "various")
              .map((b) => ({
                name: b.name,
                path: `/brands/${b.slug}`,
              })),
          }),
          buildFaqSchema(brandFaqs),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Brands", path: "/brands" },
          ]),
        ]}
      />
      <BrandsDirectoryClient brands={brands} />
      <AboutAndFaqSection
        aboutEyebrow="About OEM Brand Sourcing"
        aboutTitle="Direct Multi-Manufacturer Procurement with Technical Traceability"
        aboutParagraphs={[
          "AllCompo connects plant maintenance teams, EPC contractors, and OEM integrators with authentic spares across global turbine, automation, instrumentation, and rotating-equipment manufacturers.",
          "Rather than operating as an unverified broker, our engineering desk validates frame numbers, voltage classes, flange ratings, and lot provenance before issuing every brand quotation.",
        ]}
        aboutHighlights={[
          { label: "Directory Manufacturers", value: "Leading Global OEMs" },
          { label: "Extended Sourcing", value: "Multi-Brand Coverage" },
          { label: "Quotation SLA", value: "4h Single-SKU · 24–48h BOM" },
          { label: "Documentation", value: "CoC & EN 10204 3.1 Ready" },
        ]}
        faqTitle="OEM Brand Sourcing FAQs"
        faqDescription="Answers regarding manufacturer coverage, obsolete part replacements, and multi-brand quotation consolidation."
        faqs={brandFaqs}
        ctaLabel="Request Brand Quote →"
      />
    </>
  );
}

export default function BrandsPage() {
  return (
    <main>
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-xs text-[#6d737f] sm:px-6 lg:px-8">
            Loading OEM brands directory...
          </div>
        }
      >
        <BrandsContent />
      </Suspense>
    </main>
  );
}
