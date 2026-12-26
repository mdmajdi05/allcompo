"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  IndexedProductsDisplay,
  ViewModeToggle,
  type ProductViewMode,
} from "@/components/common";
import { CATALOG_CATEGORIES, CATALOG_PRODUCTS } from "@/data";
import { buildQuoteMailtoHref } from "@/lib";
import type {
  BrandWithCount,
  ProductSortOption,
  UnifiedProductItem,
} from "@/data/catalog-feed";
import { AeoFaqBlock, getBrandAeoFaqs } from "@/features/seo";
import {
  addRecentSearch,
  setSortBy,
  setViewMode,
  useAppDispatch,
  useAppSelector,
} from "@/store";

const TECHNICAL_ATTRIBUTES = [
  "24V DC Control Supply",
  "High-Temp Superalloy",
  "DIN Rail Mount",
  "30 Bar Rated",
] as const;

const MANUFACTURERS = Array.from(
  new Set(CATALOG_PRODUCTS.map((product) => product.manufacturer))
);

interface CatalogueBrandOption {
  name: string;
  slug?: string;
  liveProductCount: number;
}

interface ProductCatalogueClientProps {
  totalExtractedProducts: number;
  brands?: CatalogueBrandOption[];
  activeBrand?: BrandWithCount;
  initialQuery?: string;
  initialFeedItems: UnifiedProductItem[];
  initialFeedTotal: number;
  initialFeedTotalPages: number;
}

export function ProductCatalogueClient({
  brands = [],
  activeBrand,
  initialQuery = "",
  initialFeedItems,
  initialFeedTotalPages,
}: ProductCatalogueClientProps) {
  const searchParams = useSearchParams();
  const urlQuery = initialQuery || searchParams.get("q") || "";
  const urlCategory = searchParams.get("category") ?? "";
  const urlManufacturer = activeBrand?.name ?? searchParams.get("manufacturer") ?? "";

  const [searchQuery, setSearchQuery] = useState(urlQuery);
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    urlCategory ? [urlCategory] : []
  );
  const [selectedBrands, setSelectedBrands] = useState<string[]>(
    urlManufacturer ? [urlManufacturer] : []
  );
  const [brandFilterQuery, setBrandFilterQuery] = useState("");
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [showAllBrands, setShowAllBrands] = useState(false);
  const [showTechAttributes, setShowTechAttributes] = useState(false);
  const [selectedAttributes, setSelectedAttributes] = useState<string[]>([]);
  const dispatch = useAppDispatch();
  const sortBy = useAppSelector((state) => state.catalog.sortBy);
  const viewMode = useAppSelector((state) => state.catalog.viewMode);

  const [debouncedQuery, setDebouncedQuery] = useState(urlQuery);
  const [feedPage, setFeedPage] = useState(1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
      if (searchQuery.trim().length >= 2) {
        dispatch(addRecentSearch(searchQuery));
      }
    }, 180);
    return () => clearTimeout(timer);
  }, [searchQuery, dispatch]);

  const syncKey = `${urlQuery}|${urlCategory}|${urlManufacturer}`;
  const [prevSyncKey, setPrevSyncKey] = useState(syncKey);
  if (syncKey !== prevSyncKey) {
    setPrevSyncKey(syncKey);
    setSearchQuery(urlQuery);
    setSelectedCategories(urlCategory ? [urlCategory] : []);
    setSelectedBrands(urlManufacturer ? [urlManufacturer] : []);
    setFeedPage(1);
  }

  const initialServerMfr = activeBrand?.name ?? "";
  const catsKey = [...selectedCategories].sort().join("|");
  const brandsKey = [...selectedBrands].sort().join("|");

  const isDefaultFeedView =
    debouncedQuery === initialQuery &&
    catsKey === "" &&
    brandsKey === initialServerMfr &&
    selectedAttributes.length === 0 &&
    sortBy === "relevance" &&
    feedPage === 1;

  const sortedAttrsKey = [...selectedAttributes].sort().join("|");

  const { data: fetchedFeed, isFetching: feedLoading } = useQuery({
    queryKey: [
      "catalog-products",
      {
        q: debouncedQuery,
        catsKey,
        brandsKey,
        attrsKey: sortedAttrsKey,
        sortBy,
        feedPage,
      },
    ],
    enabled: !isDefaultFeedView,
    placeholderData: keepPreviousData,
    queryFn: async ({ signal }) => {
      const params = new URLSearchParams({
        type: "products",
        q: debouncedQuery,
        sort: sortBy,
        page: String(feedPage),
        pageSize: "24",
      });
      for (const cat of selectedCategories) {
        params.append("category", cat);
      }
      for (const brand of selectedBrands) {
        params.append("manufacturer", brand);
      }
      for (const attr of selectedAttributes) {
        params.append("attribute", attr);
      }
      const res = await fetch(`/api/catalog?${params.toString()}`, { signal });
      if (!res.ok) {
        throw new Error(`Catalog request failed: ${res.status}`);
      }
      return (await res.json()) as {
        items: UnifiedProductItem[];
        total: number;
        totalPages: number;
      };
    },
  });

  const sidebarBrands = useMemo(() => {
    const list = brands
      .filter((b) => b.slug !== "various")
      .map((b) => ({ name: b.name, count: b.liveProductCount }));
    const seen = new Set(list.map((b) => b.name.toLowerCase()));

    for (const mfr of MANUFACTURERS) {
      if (!seen.has(mfr.toLowerCase())) {
        list.push({ name: mfr, count: 0 });
        seen.add(mfr.toLowerCase());
      }
    }

    return list.sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, [brands]);

  const visibleSidebarBrands = useMemo(() => {
    const q = brandFilterQuery.trim().toLowerCase();
    if (q) {
      return sidebarBrands.filter((b) => b.name.toLowerCase().includes(q));
    }
    if (showAllBrands) {
      return sidebarBrands;
    }
    const selectedSet = new Set(selectedBrands.map((b) => b.toLowerCase()));
    const selectedItems = sidebarBrands.filter((b) => selectedSet.has(b.name.toLowerCase()));
    const unselectedItems = sidebarBrands.filter((b) => !selectedSet.has(b.name.toLowerCase()));
    return [...selectedItems, ...unselectedItems].slice(0, 5);
  }, [sidebarBrands, brandFilterQuery, showAllBrands, selectedBrands]);

  const feedItems = isDefaultFeedView
    ? initialFeedItems
    : (fetchedFeed?.items ?? initialFeedItems);
  const feedTotalPages = isDefaultFeedView
    ? initialFeedTotalPages
    : (fetchedFeed?.totalPages ?? initialFeedTotalPages);

  function toggleFilter(value: string, list: string[], setter: (next: string[]) => void) {
    setFeedPage(1);
    if (list.includes(value)) {
      setter(list.filter((item) => item !== value));
    } else {
      setter([...list, value]);
    }
  }

  function clearAllFilters() {
    setSearchQuery("");
    setDebouncedQuery("");
    setSelectedCategories([]);
    setSelectedBrands([]);
    setBrandFilterQuery("");
    setSelectedAttributes([]);
    dispatch(setSortBy("relevance"));
    setFeedPage(1);
  }

  return (
    <div className="bg-[#f4f7fb] py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-[#e2e8f0] pb-6">
          <nav aria-label="Breadcrumb" className="text-[11px] text-[#64748b]">
            <Link href="/" className="font-medium text-[#1d4ed8] hover:underline">
              Home
            </Link>
            <span className="mx-2">/</span>
            {activeBrand ? (
              <>
                <Link href="/brands" className="font-medium text-[#1d4ed8] hover:underline">
                  Brands
                </Link>
                <span className="mx-2">/</span>
                <span className="font-semibold text-[#0f172a]">{activeBrand.name}</span>
              </>
            ) : (
              <span className="font-semibold text-[#0f172a]">Products</span>
            )}
          </nav>

          {activeBrand ? (
            <div className="mt-4 flex flex-col justify-between gap-5 rounded-lg border border-[#e2e8f0] bg-white p-5 lg:flex-row lg:items-center">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-2">
                    <Image
                      src={activeBrand.logo}
                      alt={`${activeBrand.name} logo`}
                      width={36}
                      height={36}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase">
                      <span className="text-[#1d4ed8]">{activeBrand.sector}</span>
                      <span className="text-[#cbd5e1]">·</span>
                      <span className="text-[#64748b]">{activeBrand.origin}</span>
                    </div>
                    <h1 className="mt-0.5 text-xl font-bold tracking-tight text-[#0b2545] sm:text-2xl">
                      {activeBrand.name} Products &amp; Spares
                    </h1>
                  </div>
                </div>

                <p className="mt-3 max-w-3xl text-xs leading-5 text-[#475569]">
                  {activeBrand.description} Supplied on formal RFQ with CoC &amp; EN 10204 3.1
                  traceability.
                </p>

                {activeBrand.productLines.length > 0 ? (
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-[10px] font-bold tracking-wider text-[#64748b] uppercase">
                      Lines:
                    </span>
                    {activeBrand.productLines.map((line) => (
                      <span
                        key={line}
                        className="rounded border border-[#e2e8f0] bg-[#f8fafc] px-2 py-0.5 text-[11px] font-medium text-[#0b2545]"
                      >
                        {line}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2.5 lg:flex-col lg:items-end">
                <a
                  href={buildQuoteMailtoHref({ brand: activeBrand.name })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1d4ed8] px-4 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#1e40af]"
                >
                  <span>Request {activeBrand.name} Quote</span>
                  <span aria-hidden="true">→</span>
                </a>
                <Link
                  href="/brands"
                  className="inline-flex items-center justify-center rounded-md border border-[#cbd5e1] bg-white px-4 py-2 text-xs font-semibold text-[#0b2545] transition-colors hover:border-[#0b2545]"
                >
                  All Brands →
                </Link>
              </div>
            </div>
          ) : (
            <>
              <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#0f172a] sm:text-3xl">
                Industrial Product Catalogue
              </h1>
              <p className="mt-2 max-w-3xl text-xs leading-6 text-[#475569]">
                Search OEM spare parts, automation hardware, turbine components, and process
                instrumentation by part number, category, or brand. All items are supplied on a
                formal quotation basis.
              </p>
            </>
          )}
        </div>

        {/* Main 2-Column Layout */}
        <div className="mt-8 grid items-start gap-7 lg:grid-cols-12">
          {/* Left Fixed Filter Sidebar */}
          <aside className="lg:sticky lg:top-20 lg:col-span-3 lg:self-start">
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
              <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-2.5">
                <h2 className="text-xs font-semibold text-[#0f172a]">Filter Catalogue</h2>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-[11px] font-semibold text-[#1d4ed8] hover:underline"
                >
                  Clear All
                </button>
              </div>

              {/* Categories */}
              <div className="mt-3.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-[10px] font-semibold tracking-[0.14em] text-[#64748b] uppercase">
                    Categories
                  </h3>
                  {selectedCategories.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategories([]);
                        setFeedPage(1);
                      }}
                      className="text-[10px] font-semibold text-[#1d4ed8] hover:underline"
                    >
                      Clear ({selectedCategories.length})
                    </button>
                  ) : null}
                </div>
                <div className="mt-1.5 space-y-0.5">
                  {(showAllCategories
                    ? CATALOG_CATEGORIES
                    : CATALOG_CATEGORIES.slice(0, 15)
                  ).map((cat) => (
                    <label
                      key={cat.id}
                      className="-mx-1.5 flex cursor-pointer items-center justify-between gap-2 rounded-md px-1.5 py-0.5 text-[11px] text-[#334155] transition-colors hover:bg-[#f8fafc]"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(cat.slug)}
                          onChange={() =>
                            toggleFilter(cat.slug, selectedCategories, setSelectedCategories)
                          }
                          className="h-3.5 w-3.5 shrink-0 accent-[#1d4ed8]"
                        />
                        <span className="truncate">{cat.title}</span>
                      </span>
                    </label>
                  ))}
                </div>
                {CATALOG_CATEGORIES.length > 15 ? (
                  <button
                    type="button"
                    onClick={() => setShowAllCategories((prev) => !prev)}
                    className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#1d4ed8] hover:underline"
                  >
                    <span>
                      {showAllCategories
                        ? "Less"
                        : `More (${CATALOG_CATEGORIES.length - 15})`}
                    </span>
                    <svg
                      className={`h-3 w-3 transition-transform ${
                        showAllCategories ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                ) : null}
              </div>

              {/* Brands */}
              <div className="mt-3.5 border-t border-[#f1f5f9] pt-3.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-[10px] font-semibold tracking-[0.14em] text-[#64748b] uppercase">
                    Brands
                  </h3>
                  {selectedBrands.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedBrands([]);
                        setFeedPage(1);
                      }}
                      className="text-[10px] font-semibold text-[#1d4ed8] hover:underline"
                    >
                      Clear ({selectedBrands.length})
                    </button>
                  ) : null}
                </div>

                <input
                  type="search"
                  aria-label="Filter brands list"
                  value={brandFilterQuery}
                  onChange={(e) => setBrandFilterQuery(e.target.value)}
                  placeholder="Find a brand..."
                  className="mt-2 h-7 w-full rounded-md border border-[#cbd5e1] bg-[#f8fafc] px-2.5 text-[11px] text-[#0f172a] placeholder:text-[#64748b] focus:border-[#1d4ed8] focus:bg-white focus:outline-none"
                />

                <div
                  className={`mt-2 space-y-0.5 ${
                    showAllBrands || brandFilterQuery.trim()
                      ? "max-h-44 overflow-y-auto pr-1.5 [scrollbar-color:#cbd5e1_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#cbd5e1] [&::-webkit-scrollbar-track]:bg-transparent"
                      : ""
                  }`}
                >
                  {visibleSidebarBrands.map((brand) => {
                    const isChecked = selectedBrands.some(
                      (b) => b.toLowerCase() === brand.name.toLowerCase()
                    );
                    return (
                      <label
                        key={brand.name}
                        className="-mx-1.5 flex cursor-pointer items-center justify-between gap-2 rounded-md px-1.5 py-0.5 text-[11px] text-[#334155] transition-colors hover:bg-[#f8fafc]"
                      >
                        <span className="flex min-w-0 items-center gap-2">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {
                              setFeedPage(1);
                              setSelectedBrands((prev) =>
                                isChecked
                                  ? prev.filter(
                                      (item) => item.toLowerCase() !== brand.name.toLowerCase()
                                    )
                                  : [...prev, brand.name]
                              );
                            }}
                            className="h-3.5 w-3.5 shrink-0 accent-[#1d4ed8]"
                          />
                          <span className="truncate">{brand.name}</span>
                        </span>
                      </label>
                    );
                  })}
                  {visibleSidebarBrands.length === 0 ? (
                    <p className="py-1 text-[11px] text-[#64748b]">No matching brands.</p>
                  ) : null}
                </div>

                {!brandFilterQuery.trim() && sidebarBrands.length > 5 ? (
                  <button
                    type="button"
                    onClick={() => setShowAllBrands((prev) => !prev)}
                    className="mt-2 w-full rounded-md border border-[#e2e8f0] bg-[#f8fafc] py-1 text-[11px] font-semibold text-[#0f172a] transition-colors hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
                  >
                    {showAllBrands ? "Show fewer brands" : "Show all brands"}
                  </button>
                ) : null}
              </div>

              {/* Technical Attributes */}
              <div className="mt-3.5 border-t border-[#f1f5f9] pt-3.5">
                <button
                  type="button"
                  onClick={() => setShowTechAttributes((prev) => !prev)}
                  className="flex w-full items-center justify-between text-left"
                  aria-expanded={showTechAttributes}
                >
                  <span className="text-[10px] font-semibold tracking-[0.14em] text-[#64748b] uppercase">
                    Technical Attributes
                    {selectedAttributes.length > 0 ? ` (${selectedAttributes.length})` : ""}
                  </span>
                  <span className="text-xs font-medium text-[#64748b]">
                    {showTechAttributes ? "−" : "+"}
                  </span>
                </button>
                {showTechAttributes || selectedAttributes.length > 0 ? (
                  <div className="mt-2 space-y-0.5">
                    {TECHNICAL_ATTRIBUTES.map((attr) => (
                      <label
                        key={attr}
                        className="-mx-1.5 flex cursor-pointer items-center gap-2 rounded-md px-1.5 py-0.5 text-[11px] text-[#334155] transition-colors hover:bg-[#f8fafc]"
                      >
                        <input
                          type="checkbox"
                          checked={selectedAttributes.includes(attr)}
                          onChange={() =>
                            toggleFilter(attr, selectedAttributes, setSelectedAttributes)
                          }
                          className="h-3.5 w-3.5 accent-[#1d4ed8]"
                        />
                        <span>{attr}</span>
                      </label>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </aside>

          {/* Right Unified Catalogue Content */}
          <div className="lg:col-span-9">
            {/* Search + Count + Sort + View Toggle Bar */}
            <div className="rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-[0_2px_10px_rgba(15,23,42,0.04)]">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1">
                  <svg
                    className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#64748b]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.75}
                    viewBox="0 0 24 24"
                  >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.5-3.5" />
                  </svg>
                  <input
                    type="search"
                    aria-label="Filter by MPN, product name, or brand"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setFeedPage(1);
                    }}
                    placeholder="Filter by MPN, product name, NSN, or brand..."
                    className="h-9 w-full rounded-lg border border-[#cbd5e1] bg-[#f8fafc] pr-3 pl-9 text-xs text-[#0f172a] placeholder:text-[#64748b] focus:border-[#1d4ed8] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                  <select
                    aria-label="Sort products"
                    value={sortBy}
                    onChange={(e) => {
                      dispatch(setSortBy(e.target.value as ProductSortOption));
                      setFeedPage(1);
                    }}
                    className="h-9 rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-3 text-xs text-[#0f172a] focus:border-[#1d4ed8] focus:outline-none"
                  >
                    <option value="relevance">Sort: Relevance</option>
                    <option value="name-asc">Sort: Name (A–Z)</option>
                    <option value="manufacturer-asc">Sort: Manufacturer</option>
                  </select>

                  <ViewModeToggle
                    viewMode={viewMode}
                    onChange={(mode: ProductViewMode) => dispatch(setViewMode(mode))}
                  />
                </div>
              </div>
            </div>

            {/* Unified Products Grid / Table */}
            <div className="mt-6">
              {feedLoading ? (
                <div className="rounded-xl border border-[#e2e8f0] bg-white p-10 text-center text-xs text-[#64748b]">
                  Searching indexed parts...
                </div>
              ) : (
                <IndexedProductsDisplay
                  items={feedItems}
                  viewMode={viewMode}
                  gridClassName="grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
                  emptyState={
                    searchQuery.trim() ? (
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => {
                              setSearchQuery("");
                              setFeedPage(1);
                            }}
                            className="inline-flex items-center gap-2 rounded-full border border-[#bfdbfe] bg-[#eff6ff] px-3 py-1 text-xs font-medium text-[#1d4ed8] transition-colors hover:bg-[#dbeafe]"
                          >
                            <span>&ldquo;{searchQuery.trim()}&rdquo;</span>
                            <span aria-hidden="true">×</span>
                          </button>
                          <button
                            type="button"
                            onClick={clearAllFilters}
                            className="text-xs font-medium text-[#1d4ed8] hover:underline"
                          >
                            Clear filters
                          </button>
                        </div>

                        <div className="max-w-sm overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white text-left shadow-[0_10px_30px_-12px_rgba(15,23,42,0.1)]">
                          <div className="aspect-[16/10] w-full overflow-hidden bg-[#f1f5f9]">
                            <Image
                              src="/images/product-box.webp"
                              alt={`On-request sourcing for ${searchQuery.trim()}`}
                              width={640}
                              height={400}
                              className="h-full w-full object-cover"
                            />
                          </div>

                          <div className="p-5">
                            <span className="inline-flex items-center rounded-md bg-[#eff6ff] px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[#1d4ed8] uppercase">
                              AllCompo Sourcing Desk
                            </span>

                            <h3 className="mt-3 break-all text-lg font-bold text-[#0f172a]">
                              {searchQuery.trim()}
                            </h3>
                            <p className="mt-1 font-mono text-xs text-[#64748b]">
                              P/N: {searchQuery.trim()} · Sourced on request
                            </p>

                            <p className="mt-2.5 text-xs leading-5 text-[#475569]">
                              Our sourcing team will confirm availability, condition,
                              traceability documentation, and lead time for this reference.
                            </p>

                            <div className="mt-3.5">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ecfdf5] px-3 py-1 text-[11px] font-semibold text-[#047857]">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                                Quote Ready
                              </span>
                            </div>

                            <div className="mt-4 grid grid-cols-2 gap-2.5">
                              <a
                                href={buildQuoteMailtoHref({
                                  mpn: searchQuery.trim(),
                                  brand: selectedBrands[0],
                                })}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center rounded-lg bg-[#0b2545] px-3 py-2.5 text-center text-xs font-semibold text-white transition-colors hover:bg-[#1d4ed8]"
                              >
                                Request a Quote
                              </a>
                              <Link
                                href={`/contact?sku=${encodeURIComponent(searchQuery.trim())}`}
                                className="inline-flex items-center justify-center rounded-lg bg-[#1d4ed8] px-3 py-2.5 text-center text-xs font-semibold text-white transition-colors hover:bg-[#1e40af]"
                              >
                                Contact Desk
                              </Link>
                            </div>

                            <button
                              type="button"
                              onClick={clearAllFilters}
                              className="mt-2.5 w-full rounded-lg border border-[#cbd5e1] bg-white px-3 py-2 text-xs font-medium text-[#334155] transition-colors hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
                            >
                              Clear search &amp; reset filters
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-xl border border-[#e2e8f0] bg-white p-10 text-center text-xs text-[#475569]">
                        {selectedBrands.length > 0 ? (
                          <div className="space-y-3">
                            <p>
                              No directly indexed stock parts matched{" "}
                              <span className="font-semibold text-[#0f172a]">
                                {selectedBrands.join(", ")}
                              </span>
                              . We source OEM &amp; legacy spares directly on RFQ.
                            </p>
                            <div className="flex flex-wrap justify-center gap-3">
                              <a
                                href={buildQuoteMailtoHref({ brand: selectedBrands[0] })}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-lg bg-[#1d4ed8] px-4 py-2 text-[11px] font-semibold text-white hover:bg-[#1e40af]"
                              >
                                Request {selectedBrands[0]} Quote →
                              </a>
                              <button
                                type="button"
                                onClick={clearAllFilters}
                                className="rounded-lg border border-[#cbd5e1] bg-white px-4 py-2 text-[11px] font-semibold text-[#0f172a] hover:border-[#1d4ed8]"
                              >
                                Show All Brands
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            No part numbers matched your current filter.{" "}
                            <button
                              type="button"
                              onClick={clearAllFilters}
                              className="font-semibold text-[#1d4ed8] underline"
                            >
                              Reset filters
                            </button>
                          </>
                        )}
                      </div>
                    )
                  }
                />
              )}
            </div>

            {/* Unified Pagination */}
            <div className="mt-6 flex items-center justify-between rounded-xl border border-[#e2e8f0] bg-white px-5 py-3.5 text-xs text-[#64748b] shadow-xs">
              <span>
                Page {feedPage} of {feedTotalPages.toLocaleString()}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={feedPage <= 1}
                  onClick={() => setFeedPage((p) => Math.max(1, p - 1))}
                  className="rounded-lg border border-[#cbd5e1] bg-white px-3 py-1.5 text-[11px] font-medium text-[#0f172a] disabled:opacity-45"
                >
                  Previous
                </button>
                <button
                  type="button"
                  disabled={feedPage >= feedTotalPages}
                  onClick={() => setFeedPage((p) => Math.min(feedTotalPages, p + 1))}
                  className="rounded-lg bg-[#1d4ed8] px-3 py-1.5 text-[11px] font-medium text-white disabled:opacity-45"
                >
                  Next
                </button>
              </div>
            </div>

            {activeBrand ? (
              <>
                <dl className="mt-8 grid gap-4 rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-xs sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <dt className="text-[10px] font-semibold tracking-wider text-[#64748b] uppercase">
                      OEM Manufacturer
                    </dt>
                    <dd className="mt-1 text-xs font-semibold text-[#0f172a]">
                      {activeBrand.name}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-semibold tracking-wider text-[#64748b] uppercase">
                      Primary Sector
                    </dt>
                    <dd className="mt-1 text-xs font-semibold text-[#0f172a]">
                      {activeBrand.sector}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-semibold tracking-wider text-[#64748b] uppercase">
                      Origin &amp; Channel
                    </dt>
                    <dd className="mt-1 text-xs font-semibold text-[#0f172a]">
                      {activeBrand.origin}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-semibold tracking-wider text-[#64748b] uppercase">
                      Product Lines
                    </dt>
                    <dd className="mt-1 text-xs font-semibold text-[#0f172a]">
                      {activeBrand.productLines.join(" · ")}
                    </dd>
                  </div>
                </dl>

                <AeoFaqBlock
                  eyebrow="Brand Sourcing Answers"
                  heading={`${activeBrand.name} Procurement FAQs`}
                  description={`Lead times, legacy replacements, and technical documentation for ${activeBrand.name} components.`}
                  faqs={getBrandAeoFaqs(activeBrand)}
                  ctaHref={`/contact?brand=${encodeURIComponent(activeBrand.name)}`}
                  ctaLabel={`Request ${activeBrand.name} Quote →`}
                />
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
