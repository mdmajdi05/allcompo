import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { BLOG_POSTS, CATALOG_PRODUCTS } from "@/data";
import { BlogDetailView } from "@/features/blog";
import {
  JsonLd,
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildMetadata,
} from "@/features/seo";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    return buildMetadata({
      title: "Article Not Found | AllCompo",
      description: "The requested engineering article could not be found.",
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: `${post.shortTitle} | AllCompo Blog`,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    image: post.image,
    type: "article",
  });
}

async function BlogDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    redirect("/404");
  }

  const relatedProduct =
    CATALOG_PRODUCTS.find((item) => item.slug === post.relatedProductSlug) ??
    CATALOG_PRODUCTS[0];

  return (
    <>
      <JsonLd
        data={[
          buildArticleSchema(post),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />
      <BlogDetailView post={post} relatedProduct={relatedProduct} />
    </>
  );
}

export default function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main>
      <Suspense
        fallback={
          <div className="mx-auto max-w-5xl px-4 py-16 text-xs text-[#6d737f] sm:px-6 lg:px-8">
            Loading technical article...
          </div>
        }
      >
        <BlogDetailContent params={params} />
      </Suspense>
    </main>
  );
}
