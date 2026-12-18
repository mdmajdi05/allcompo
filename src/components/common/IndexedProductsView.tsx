"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import type { UnifiedProductItem } from "@/data/catalog-feed";
import { buildQuoteMailtoHref } from "@/lib";

export type ProductViewMode = "cards" | "table";

interface ViewModeToggleProps {
  viewMode: ProductViewMode;
  onChange: (mode: ProductViewMode) => void;
}

/** Segmented toggle allowing users to switch between Cards and Table product layouts. */
export function ViewModeToggle({ viewMode, onChange }: ViewModeToggleProps) {
  return (
    <div
      role="group"
      aria-label="Product view layout"
      className="inline-flex items-center rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-0.5"
    >
      <button
        type="button"
        onClick={() => onChange("cards")}
        aria-pressed={viewMode === "cards"}
        className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[11px] font-semibold transition-all ${
          viewMode === "cards"
            ? "bg-[#1d4ed8] text-white shadow-xs"
            : "text-[#475569] hover:text-[#0f172a]"
        }`}
      >
        <svg
          className="h-3.5 w-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
        <span>Cards</span>
      </button>

      <button
        type="button"
        onClick={() => onChange("table")}
        aria-pressed={viewMode === "table"}
        className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[11px] font-semibold transition-all ${
          viewMode === "table"
            ? "bg-[#1d4ed8] text-white shadow-xs"
            : "text-[#475569] hover:text-[#0f172a]"
        }`}
      >
        <svg
          className="h-3.5 w-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
        </svg>
        <span>Table</span>
      </button>
    </div>
  );
}

interface IndexedProductsDisplayProps {
  items: UnifiedProductItem[];
  viewMode: ProductViewMode;
  gridClassName?: string;
  showCategoryLinks?: boolean;
  actionLabel?: string;
  emptyState?: ReactNode;
}

/** Renders catalog products in a unified card grid or table format. */
export function IndexedProductsDisplay({
  items,
  viewMode,
  gridClassName = "grid gap-5 sm:grid-cols-2 xl:grid-cols-3",
  showCategoryLinks = true,
  actionLabel = "View & Quote →",
  emptyState = null,
}: IndexedProductsDisplayProps) {
  if (items.length === 0) {
    return <>{emptyState}</>;
  }

  if (viewMode === "table") {
    return (
      <div className="overflow-hidden rounded-xl border border-[#e2e8f0] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#e2e8f0] bg-[#f8fafc] text-[10px] font-semibold tracking-wider text-[#64748b] uppercase">
                <th className="px-5 py-3.5">Part Number</th>
                <th className="px-5 py-3.5">Manufacturer</th>
                <th className="px-5 py-3.5">Category</th>
                <th className="px-5 py-3.5">NSN</th>
                <th className="px-5 py-3.5 text-right">Quotation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9]">
              {items.map((item, idx) => (
                <tr
                  key={item.id ? `${item.id}:${idx}` : `${item.slug}:${item.mpn}:${idx}`}
                  className="transition-colors hover:bg-[#f8fafc]"
                >
                  <td className="px-5 py-3 font-mono font-semibold text-[#0f172a]">
                    <Link
                      href={`/products/${item.slug}`}
                      className="inline-flex items-center gap-3 hover:text-[#1d4ed8]"
                    >
                      <span className="relative h-9 w-12 shrink-0 overflow-hidden rounded-md border border-[#e2e8f0] bg-[#f8fafc]">
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </span>
                      <span>{item.mpn}</span>
                    </Link>
                  </td>
                  <td className="px-5 py-3 text-[#475569]">{item.manufacturer}</td>
                  <td className="px-5 py-3 text-[#475569]">
                    {showCategoryLinks ? (
                      <Link
                        href={`/category/${item.categorySlug}`}
                        className="hover:text-[#1d4ed8] hover:underline"
                      >
                        {item.category}
                      </Link>
                    ) : (
                      item.category
                    )}
                  </td>
                  <td className="px-5 py-3 font-mono text-[11px] text-[#64748b]">
                    {item.nsn ?? "—"}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <a
                      href={buildQuoteMailtoHref({
                        mpn: item.mpn,
                        title: item.title,
                        brand: item.manufacturer,
                        category: item.category,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#1d4ed8] hover:text-[#0f172a]"
                    >
                      {actionLabel}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className={gridClassName}>
      {items.map((item, idx) => (
        <motion.article
          key={item.id ? `${item.id}:${idx}` : `${item.slug}:${item.mpn}:${idx}`}
          whileHover={{ y: -4 }}
          transition={{ type: "spring", stiffness: 320, damping: 26 }}
          className="group flex flex-col overflow-hidden rounded-xl border border-[#e2e8f0] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all hover:border-[#2563eb]/50 hover:shadow-[0_14px_28px_-10px_rgba(29,78,216,0.16)]"
        >
          <Link
            href={`/products/${item.slug}`}
            className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#e2e8f0] bg-[#f8fafc]"
          >
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
            />
            {item.nsn ? (
              <span className="absolute top-2.5 right-2.5 rounded-md bg-white/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0f172a] shadow-xs ring-1 ring-[#cbd5e1] backdrop-blur-xs">
                NSN
              </span>
            ) : null}
          </Link>

          <div className="flex flex-1 flex-col p-4">
            <div className="flex items-center justify-between gap-2 text-[10px] font-semibold tracking-wider uppercase">
              <span className="truncate text-[#1d4ed8]">{item.manufacturer}</span>
              <span className="shrink-0 font-mono text-[#64748b]">{item.mpn}</span>
            </div>

            <h2 className="mt-2 text-sm font-semibold leading-snug text-[#0f172a]">
              <Link href={`/products/${item.slug}`} className="transition-colors hover:text-[#1d4ed8]">
                {item.title}
              </Link>
            </h2>

            <p className="mt-1 text-[11px] text-[#64748b]">
              Category:{" "}
              {showCategoryLinks ? (
                <Link
                  href={`/category/${item.categorySlug}`}
                  className="font-medium text-[#334155] underline decoration-[#cbd5e1] underline-offset-2 hover:text-[#1d4ed8]"
                >
                  {item.category}
                </Link>
              ) : (
                item.category
              )}
            </p>

            <p className="mt-2.5 flex-1 text-xs leading-5 text-[#475569] line-clamp-2">
              {item.shortDescription}
            </p>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link
                href={`/products/${item.slug}`}
                className="rounded-lg border border-[#cbd5e1] bg-white py-2 text-center text-[11px] font-semibold text-[#0f172a] transition-colors hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
              >
                View Details
              </Link>
              <a
                href={buildQuoteMailtoHref({
                  mpn: item.mpn,
                  title: item.title,
                  brand: item.manufacturer,
                  category: item.category,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-[#1d4ed8] py-2 text-center text-[11px] font-semibold text-white shadow-xs transition-colors hover:bg-[#1e40af]"
              >
                Request a Quote
              </a>
            </div>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
