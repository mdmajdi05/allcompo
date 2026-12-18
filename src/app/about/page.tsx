import type { Metadata } from "next";
import {
  AboutHeroSection,
  ResultsSection,
  WhatWeStandForSection,
  WhoWeAreSection,
  WhyOperatorsChooseUsSection,
} from "@/features/about";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildMetadata,
  buildWebPageSchema,
} from "@/features/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us | AllCompo Industrial Sourcing",
  description:
    "Dependable industrial procurement built on technical verification, traceable materials, and engineering-led quotation support.",
  path: "/about",
  image: "/images/turbine-3.webp",
});

export default function AboutPage() {
  return (
    <main>
      <JsonLd
        data={[
          buildWebPageSchema({
            type: "AboutPage",
            title: "About Us | AllCompo Industrial Sourcing",
            description:
              "Dependable industrial procurement built on technical verification, traceable materials, and engineering-led quotation support.",
            path: "/about",
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
        ]}
      />
      <AboutHeroSection />
      <WhoWeAreSection />
      <WhatWeStandForSection />
      <WhyOperatorsChooseUsSection />
      <ResultsSection />
    </main>
  );
}
