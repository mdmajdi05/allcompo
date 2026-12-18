import type { NextRequest } from "next/server";
import { CATALOG_CATEGORIES } from "@/data";
import { queryProducts } from "@/data/catalog-feed";

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const type = sp.get("type") ?? "products";
  const q = sp.get("q") ?? "";

  if (type === "categories") {
    const query = q.trim().toLowerCase();
    const items = query
      ? CATALOG_CATEGORIES.filter(
          (c) =>
            c.title.toLowerCase().includes(query) ||
            c.description.toLowerCase().includes(query) ||
            c.slug.toLowerCase().includes(query)
        )
      : CATALOG_CATEGORIES;

    return Response.json({
      total: items.length,
      items,
    });
  }

  const page = Number(sp.get("page") ?? "1") || 1;
  const pageSize = Number(sp.get("pageSize") ?? "24") || 24;
  const category = sp.getAll("category").filter(Boolean);
  const manufacturer = sp.getAll("manufacturer").filter(Boolean);
  const attribute = sp.getAll("attribute").filter(Boolean);
  const sortParam = sp.get("sort");
  const sort =
    sortParam === "name-asc" || sortParam === "manufacturer-asc" ? sortParam : "relevance";

  const result = queryProducts({
    q,
    categorySlug: category,
    manufacturer,
    attribute,
    sort,
    page,
    pageSize,
  });

  return Response.json(result);
}
