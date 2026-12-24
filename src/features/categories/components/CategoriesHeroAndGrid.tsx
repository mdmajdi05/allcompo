"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { CATALOG_CATEGORIES } from "@/data";

const CATEGORIES_PER_PAGE = 20;

export function CategoriesHeroAndGrid() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return CATALOG_CATEGORIES;
    return CATALOG_CATEGORIES.filter(
      (cat) =>
        cat.title.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q) ||
        cat.slug.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredCategories.length / CATEGORIES_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * CATEGORIES_PER_PAGE;
  const paginatedCategories = filteredCategories.slice(
    startIdx,
    startIdx + CATEGORIES_PER_PAGE
  );

  function handlePageChange(nextPage: number) {
    setCurrentPage(nextPage);
    document.getElementById("categories-grid")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <>
      {/* Light-First Hero with Search */}
      <section className="border-b border-[#dbeafe] bg-gradient-to-b from-[#eaf2ff] via-[#f6f9ff] to-white text-[#0f172a]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 py-12 sm:px-6 lg:flex-row lg:items-end lg:px-8 lg:py-16">
          <div className="max-w-2xl">
            <nav aria-label="Breadcrumb" className="text-[11px] text-[#64748b]">
              <Link href="/" className="font-medium text-[#1d4ed8] hover:underline">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="font-semibold text-[#0f172a]">Categories</span>
            </nav>

            <h1 className="mt-4 text-3xl font-bold leading-[1.15] tracking-tight text-[#0f172a] sm:text-4xl">
              Product Categories
            </h1>
            <p className="mt-3 text-sm leading-6 text-[#475569]">
              Browse industrial, automation, electronic, and aviation component categories.
            </p>
          </div>

          <div className="w-full lg:max-w-sm">
            <label htmlFor="category-search" className="sr-only">
              Search categories
            </label>
            <div className="relative">
              <svg
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748b]"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.75}
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                id="category-search"
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search categories..."
                className="h-11 w-full rounded-xl border border-[#cbd5e1] bg-white pr-4 pl-10 text-xs text-[#0f172a] shadow-xs placeholder:text-[#64748b] focus:border-[#1d4ed8] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Clean Flat Category Cards Grid */}
      <section id="categories-grid" className="bg-[#f4f7fb] py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredCategories.length === 0 ? (
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-10 text-center shadow-xs">
              <p className="text-sm font-medium text-[#0f172a]">
                No categories matched &ldquo;{searchQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                className="mt-4 rounded-lg bg-[#1d4ed8] px-4 py-2 text-xs font-semibold text-white uppercase"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <>
              <div className="grid gap-6 md:grid-cols-2">
                {paginatedCategories.map((category) => (
                  <motion.article
                    key={category.id}
                    whileHover={{ y: -4 }}
                    transition={{ type: "spring", stiffness: 320, damping: 26 }}
                    className="group grid overflow-hidden rounded-xl border border-[#e2e8f0] bg-white shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all hover:border-[#2563eb]/50 hover:shadow-[0_14px_28px_-10px_rgba(29,78,216,0.16)] sm:grid-cols-12"
                  >
                    <div className="relative min-h-[190px] bg-[#f1f5f9] sm:col-span-5">
                      <Image
                        src={category.image}
                        alt={category.imageAlt}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 40vw, 22vw"
                      />
                    </div>

                    <div className="flex flex-col justify-between p-6 sm:col-span-7">
                      <div>
                        <h2 className="text-base font-semibold text-[#0f172a]">
                          {category.title}
                        </h2>
                        <p className="mt-2 text-xs leading-5 text-[#475569]">
                          {category.description}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-[#f1f5f9] pt-3.5">
                        <Link
                          href={`/category/${category.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1d4ed8] transition-colors group-hover:text-[#1e40af]"
                        >
                          Explore Category <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>

              {totalPages > 1 ? (
                <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-xl border border-[#e2e8f0] bg-white px-5 py-4 text-xs shadow-xs sm:flex-row">
                  <div className="text-[#64748b]">
                    Showing{" "}
                    <span className="font-semibold text-[#0f172a]">{startIdx + 1}</span>–
                    <span className="font-semibold text-[#0f172a]">
                      {Math.min(startIdx + CATEGORIES_PER_PAGE, filteredCategories.length)}
                    </span>{" "}
                    of{" "}
                    <span className="font-semibold text-[#0f172a]">
                      {filteredCategories.length}
                    </span>{" "}
                    categories
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handlePageChange(1)}
                      disabled={safePage <= 1}
                      className="rounded-lg border border-[#cbd5e1] bg-white px-3 py-1.5 font-semibold text-[#0f172a] transition-colors hover:border-[#1d4ed8] hover:text-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      First
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePageChange(Math.max(1, safePage - 1))}
                      disabled={safePage <= 1}
                      className="rounded-lg border border-[#cbd5e1] bg-white px-3 py-1.5 font-semibold text-[#0f172a] transition-colors hover:border-[#1d4ed8] hover:text-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Prev
                    </button>
                    <span className="px-2.5 font-mono text-[11px] font-semibold text-[#0f172a]">
                      Page {safePage} / {totalPages}
                    </span>
                    <button
                      type="button"
                      onClick={() => handlePageChange(Math.min(totalPages, safePage + 1))}
                      disabled={safePage >= totalPages}
                      className="rounded-lg border border-[#cbd5e1] bg-white px-3 py-1.5 font-semibold text-[#0f172a] transition-colors hover:border-[#1d4ed8] hover:text-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Next
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePageChange(totalPages)}
                      disabled={safePage >= totalPages}
                      className="rounded-lg border border-[#cbd5e1] bg-white px-3 py-1.5 font-semibold text-[#0f172a] transition-colors hover:border-[#1d4ed8] hover:text-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Last
                    </button>
                  </div>
                </div>
              ) : null}
            </>
          )}
        </div>
      </section>
    </>
  );
}
