import type { Metadata } from "next";
import { HOME_FAQS, HOW_IT_WORKS_STEPS } from "@/data";
import { getBrandsWithLiveCounts, getHomeDataSnapshot } from "@/data/catalog-feed";
import {
  AboutSection,
  BrandsSection,
  CategoriesSection,
  EngineeringSupportSection,
  FaqSection,
  HeroSection,
  HowItWorksSection,
  ProductsSection,
  SendUsBoxSection,
  TestimonialsSection,
  WhyChooseUsSection,
} from "@/features/home";
import {
  JsonLd,
  SITE_CONFIG,
  buildFaqSchema,
  buildHowToSchema,
  buildMetadata,
} from "@/features/seo";

export const metadata: Metadata = buildMetadata({
  title: `${SITE_CONFIG.shortName} | ${SITE_CONFIG.tagline}`,
  description: SITE_CONFIG.description,
  path: "/",
});

export default function HomePage() {
  const snapshot = getHomeDataSnapshot();
  const brands = getBrandsWithLiveCounts();

  return (
    <main>
      <JsonLd
        data={[
          buildFaqSchema(HOME_FAQS),
          buildHowToSchema(
            "Four-Step Industrial Quotation Process",
            "How to submit BOMs or OEM part numbers and receive verified formal quotations from AllCompo.",
            HOW_IT_WORKS_STEPS
          ),
        ]}
      />
      <HeroSection />
      <AboutSection />
      <HowItWorksSection />
      <CategoriesSection categories={snapshot.categories} />
      <BrandsSection brands={brands} />
      <ProductsSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <EngineeringSupportSection />
      <SendUsBoxSection />
      <FaqSection />
    </main>
  );
}
