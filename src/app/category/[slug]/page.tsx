import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CATALOG_CATEGORIES } from "@/data";
import { getTopBrandsForCategory, resolveCategoryBySlug } from "@/data/catalog-feed";
import { CategoryDetailView } from "@/features/categories";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
  buildMetadata,
  getCategoryAeoFaqs,
} from "@/features/seo";

export function generateStaticParams() {
  return CATALOG_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolved = resolveCategoryBySlug(slug, 1);

  if (!resolved) {
    return buildMetadata({
      title: "Category Not Found | AllCompo",
      description: "The requested industrial product category could not be found.",
      path: `/category/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `${resolved.title} | Categories | AllCompo`,
    description: resolved.description,
    path: `/category/${resolved.slug}`,
    image: resolved.image,
  });
}

async function CategoryDetailContent({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { slug } = await params;
  const sp = await searchParams;
  const page = Number(sp.page ?? "1") || 1;

  const resolved = resolveCategoryBySlug(slug, page);

  if (!resolved) {
    redirect("/404");
  }

  const topBrands = getTopBrandsForCategory(resolved.slug, 8);

  return (
    <>
      <JsonLd
        data={[
          buildCollectionPageSchema({
            title: `${resolved.title} | AllCompo`,
            description: resolved.description,
            path: `/category/${resolved.slug}`,
            items: resolved.products.map((item) => ({
              name: item.title,
              path: `/products/${item.slug}`,
            })),
          }),
          buildFaqSchema(getCategoryAeoFaqs(resolved.title, resolved.totalProducts)),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Categories", path: "/categories" },
            { name: resolved.title, path: `/category/${resolved.slug}` },
          ]),
        ]}
      />
      <CategoryDetailView
        title={resolved.title}
        slug={resolved.slug}
        description={resolved.description}
        image={resolved.image}
        products={resolved.products}
        topBrands={topBrands}
        totalProducts={resolved.totalProducts}
        page={resolved.page}
        totalPages={resolved.totalPages}
      />
    </>
  );
}

export default function CategorySlugPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  return (
    <main>
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-xs text-[#6d737f] sm:px-6 lg:px-8">
            Loading category products...
          </div>
        }
      >
        <CategoryDetailContent params={params} searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
