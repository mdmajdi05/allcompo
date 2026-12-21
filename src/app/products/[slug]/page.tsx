import { Suspense } from "react";
import type { Metadata } from "next";
import { CATALOG_PRODUCTS } from "@/data";
import categoriesData from "@/data/categories.json";
import {
  getBrandsWithLiveCounts,
  queryProducts,
  resolveProductBySlug,
} from "@/data/catalog-feed";
import { ProductCatalogueClient, ProductDetailView } from "@/features/products";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildFaqSchema,
  buildMetadata,
  buildProductSchema,
  getProductAeoFaqs,
} from "@/features/seo";

export function generateStaticParams() {
  return CATALOG_PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const resolved = resolveProductBySlug(slug);

  if (!resolved) {
    return buildMetadata({
      title: `${slug.toUpperCase()} | Products | AllCompo`,
      description: `Search results and technical quotation lookup for ${slug}.`,
      path: `/products/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `${resolved.product.title} | AllCompo`,
    description: resolved.product.shortDescription,
    path: `/products/${resolved.product.slug}`,
    image: resolved.product.image,
  });
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const resolved = resolveProductBySlug(slug);

  if (resolved) {
    return (
      <>
        <JsonLd
          data={[
            buildProductSchema(resolved.product),
            buildFaqSchema(getProductAeoFaqs(resolved.product)),
            buildBreadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Products", path: "/products" },
              {
                name: resolved.product.category,
                path: `/category/${resolved.product.categorySlug}`,
              },
              {
                name: resolved.product.mpn,
                path: `/products/${resolved.product.slug}`,
              },
            ]),
          ]}
        />
        <ProductDetailView product={resolved.product} relatedProducts={resolved.related} />
      </>
    );
  }

  const decoded = decodeURIComponent(slug);
  let searchQuery = decoded;
  let feed = queryProducts({ q: searchQuery, page: 1, pageSize: 24 });

  if (feed.total === 0 && decoded.includes("-")) {
    const spaced = decoded.replace(/-/g, " ");
    const spacedFeed = queryProducts({ q: spaced, page: 1, pageSize: 24 });
    if (spacedFeed.total > 0) {
      searchQuery = spaced;
      feed = spacedFeed;
    }
  }

  const brands = getBrandsWithLiveCounts();

  return (
    <>
      <JsonLd
        data={[
          buildCollectionPageSchema({
            title: `Search results for ${searchQuery} | AllCompo`,
            description: `Industrial component search and quotation lookup for ${searchQuery}.`,
            path: `/products/${slug}`,
            items: feed.items.map((item) => ({
              name: item.title,
              path: `/products/${item.slug}`,
            })),
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: searchQuery, path: `/products/${slug}` },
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
        initialQuery={searchQuery}
        initialFeedItems={feed.items}
        initialFeedTotal={feed.total}
        initialFeedTotalPages={feed.totalPages}
      />
    </>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main>
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-xs text-[#6d737f] sm:px-6 lg:px-8">
            Loading component specifications...
          </div>
        }
      >
        <ProductDetailContent params={params} />
      </Suspense>
    </main>
  );
}
