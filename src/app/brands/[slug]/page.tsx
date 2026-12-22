import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { BRAND_DIRECTORY } from "@/data";
import categoriesData from "@/data/categories.json";
import { getBrandsWithLiveCounts, queryProducts } from "@/data/catalog-feed";
import { ProductCatalogueClient } from "@/features/products";
import {
  JsonLd,
  buildBrandSchema,
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
  buildMetadata,
  getBrandAeoFaqs,
} from "@/features/seo";

export function generateStaticParams() {
  return BRAND_DIRECTORY.map((brand) => ({
    slug: brand.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const brand = BRAND_DIRECTORY.find((b) => b.slug === slug);

  if (!brand) {
    return buildMetadata({
      title: "Brand Not Found | AllCompo",
      description: "The requested OEM manufacturer page could not be found.",
      path: `/brands/${slug}`,
      noIndex: true,
    });
  }

  const fullTitle = `${brand.name} Industrial Parts & Spares | AllCompo`;
  const title =
    fullTitle.length <= 65
      ? fullTitle
      : `${brand.name} Parts & Spares | AllCompo`;

  return buildMetadata({
    title,
    description: `${brand.name} (${brand.sector}) OEM spare parts, components, and technical quotation catalogue.`,
    path: `/brands/${brand.slug}`,
  });
}

async function BrandProductsContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brands = getBrandsWithLiveCounts();
  const activeBrand = brands.find((b) => b.slug === slug);

  if (!activeBrand) {
    redirect("/404");
  }

  const initialFeed = queryProducts({
    manufacturer: activeBrand.name,
    page: 1,
    pageSize: 24,
  });

  return (
    <>
      <JsonLd
        data={[
          buildBrandSchema(activeBrand),
          buildCollectionPageSchema({
            title: `${activeBrand.name} Products & Spares | AllCompo`,
            description: activeBrand.description,
            path: `/brands/${activeBrand.slug}`,
            items: initialFeed.items.map((item) => ({
              name: item.title,
              path: `/products/${item.slug}`,
            })),
          }),
          buildFaqSchema(getBrandAeoFaqs(activeBrand)),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Brands", path: "/brands" },
            { name: activeBrand.name, path: `/brands/${activeBrand.slug}` },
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
        activeBrand={activeBrand}
        initialFeedItems={initialFeed.items}
        initialFeedTotal={initialFeed.total}
        initialFeedTotalPages={initialFeed.totalPages}
      />
    </>
  );
}

export default function BrandDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main>
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-xs text-[#6d737f] sm:px-6 lg:px-8">
            Loading brand product catalogue...
          </div>
        }
      >
        <BrandProductsContent params={params} />
      </Suspense>
    </main>
  );
}
