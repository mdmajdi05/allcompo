import type { Metadata } from "next";
import { BLOG_POSTS } from "@/data";
import { BlogListingClient } from "@/features/blog";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildCollectionPageSchema,
  buildMetadata,
} from "@/features/seo";

export const metadata: Metadata = buildMetadata({
  title: "Engineering & Procurement Blog | AllCompo",
  description:
    "Technical guides on OEM component identification, superalloy metallurgy, PLC compatibility, and industrial BOM sourcing.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <main>
      <JsonLd
        data={[
          buildCollectionPageSchema({
            title: "Engineering & Procurement Blog | AllCompo",
            description:
              "Technical guides on OEM component identification, superalloy metallurgy, PLC compatibility, and industrial BOM sourcing.",
            path: "/blog",
            items: BLOG_POSTS.map((post) => ({
              name: post.title,
              path: `/blog/${post.slug}`,
            })),
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
        ]}
      />
      <BlogListingClient />
    </main>
  );
}
