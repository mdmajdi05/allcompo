"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type {
  SeoDetailsReport,
  SeoPageSectionGroup,
  SeoPageType,
  SeoRouteRecord,
  SeoStatus,
} from "../types";
import { SectionSeoCard } from "./SectionSeoCard";
import { exportSeoDetailsToExcel } from "../lib/export-seo-excel";

const PAGE_TYPES: Array<"All" | SeoPageType> = [
  "All",
  "Home",
  "About",
  "Contact",
  "Blog",
  "Product",
  "Category",
  "Brand",
  "System",
];

const STATUS_FILTERS: Array<"All" | SeoStatus> = [
  "All",
  "Healthy",
  "Warning",
  "NoIndex",
];

function StatusBadge({ status }: { status: SeoStatus }) {
  if (status === "Healthy") {
    return (
      <span className="inline-flex items-center rounded border border-[#bbf7d0] bg-[#f0fdf4] px-2 py-0.5 text-[11px] font-semibold text-[#15803d]">
        Healthy
      </span>
    );
  }
  if (status === "NoIndex") {
    return (
      <span className="inline-flex items-center rounded border border-[#cbd5e1] bg-[#f8fafc] px-2 py-0.5 text-[11px] font-semibold text-[#475569]">
        NoIndex
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded border border-[#fde68a] bg-[#fffbeb] px-2 py-0.5 text-[11px] font-semibold text-[#b45309]">
      Warning
    </span>
  );
}

function resolvePageSectionGroup(
  record: SeoRouteRecord,
  pageSections: SeoPageSectionGroup[]
): SeoPageSectionGroup | null {
  const path = record.path;
  let targetPageId: string | null = null;
  if (path === "/") targetPageId = "home";
  else if (path === "/about") targetPageId = "about";
  else if (path === "/products") targetPageId = "products";
  else if (path.startsWith("/products/")) targetPageId = "product-detail";
  else if (path === "/categories") targetPageId = "categories";
  else if (path.startsWith("/category/")) targetPageId = "category-detail";
  else if (path === "/brands") targetPageId = "brands";
  else if (path.startsWith("/brands/")) targetPageId = "brand-detail";
  else if (path === "/blog") targetPageId = "blog";
  else if (path.startsWith("/blog/")) targetPageId = "blog-detail";
  else if (path === "/contact") targetPageId = "contact";
  else if (path === "/html-sitemap") targetPageId = "html-sitemap";

  if (!targetPageId) return null;
  return pageSections.find((g) => g.pageId === targetPageId) ?? null;
}

function ExpandableMetaDetails({
  record,
  sectionGroup,
}: {
  record: SeoRouteRecord;
  sectionGroup: SeoPageSectionGroup | null;
}) {
  const [selectedSection, setSelectedSection] = useState<string>("All");
  const visibleSections = sectionGroup
    ? selectedSection === "All"
      ? sectionGroup.sections
      : sectionGroup.sections.filter((s) => s.sectionName === selectedSection)
    : [];

  return (
    <div className="space-y-5 bg-[#f8fafc] p-5 text-xs">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-3">
          <div>
            <div className="text-[10px] font-bold tracking-wider text-[#64748b] uppercase">
              Meta Title{" "}
              {record.metaTitle ? (
                <span className="font-mono text-[#1d4ed8]">({record.metaTitle.length} chars)</span>
              ) : null}
            </div>
            <div className="mt-1 font-medium text-[#0b2545]">
              {record.metaTitle ?? "Unavailable"}
            </div>
          </div>

          <div>
            <div className="text-[10px] font-bold tracking-wider text-[#64748b] uppercase">
              Meta Description{" "}
              {record.metaDescription ? (
                <span className="font-mono text-[#1d4ed8]">
                  ({record.metaDescription.length} chars)
                </span>
              ) : null}
            </div>
            <div className="mt-1 leading-5 text-[#334155]">
              {record.metaDescription ?? "Unavailable"}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <div className="text-[10px] font-bold tracking-wider text-[#64748b] uppercase">
                Canonical URL
              </div>
              <div className="mt-1 break-all font-mono text-[11px] text-[#0b2545]">
                {record.canonicalUrl ?? "Unavailable"}
              </div>
            </div>

            <div>
              <div className="text-[10px] font-bold tracking-wider text-[#64748b] uppercase">
                Meta Robots
              </div>
              <div className="mt-1 font-mono text-[11px] font-semibold text-[#0b2545]">
                {record.robots}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <div className="text-[10px] font-bold tracking-wider text-[#64748b] uppercase">
              Open Graph Title
            </div>
            <div className="mt-1 font-medium text-[#0b2545]">
              {record.ogTitle ?? "Unavailable"}
            </div>
          </div>

          <div>
            <div className="text-[10px] font-bold tracking-wider text-[#64748b] uppercase">
              Open Graph Description
            </div>
            <div className="mt-1 leading-5 text-[#334155]">
              {record.ogDescription ?? "Unavailable"}
            </div>
          </div>

          <div>
            <div className="text-[10px] font-bold tracking-wider text-[#64748b] uppercase">
              Open Graph Image
            </div>
            <div className="mt-1 break-all font-mono text-[11px] text-[#1d4ed8]">
              {record.ogImage ?? "Unavailable"}
            </div>
          </div>

          <div>
            <div className="text-[10px] font-bold tracking-wider text-[#64748b] uppercase">
              JSON-LD Schemas ({record.schemas.length}) · Source: {record.source}
            </div>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {record.schemas.map((schema) => (
                <span
                  key={schema}
                  className="rounded border border-[#bfdbfe] bg-[#eff6ff] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1d4ed8]"
                >
                  {schema}
                </span>
              ))}
            </div>
          </div>

          {record.issues.length > 0 ? (
            <div className="rounded-md border border-[#fde68a] bg-[#fffbeb] p-3">
              <div className="text-[10px] font-bold tracking-wider text-[#b45309] uppercase">
                Route Warnings
              </div>
              <ul className="mt-1 list-disc space-y-1 pl-4 text-[11px] text-[#92400e]">
                {record.issues.map((issue) => (
                  <li key={issue}>{issue}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>

      {/* Hierarchical Page -> Sections -> Individual SEO Details */}
      <div className="border-t border-[#e2e8f0] pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[10px] font-bold tracking-wider text-[#64748b] uppercase">
              Page Sections Breakdown ({sectionGroup ? sectionGroup.totalSections : 0})
            </div>
            <p className="mt-0.5 text-[11px] text-[#475569]">
              Expand any section below to inspect its SEO status, H1–H4 headings, internal/external
              links, images &amp; alt text, keyword focus, and missing elements.
            </p>
          </div>
          {sectionGroup ? (
            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label={`Filter sections for ${record.path}`}
                value={selectedSection}
                onChange={(e) => setSelectedSection(e.target.value)}
                className="rounded border border-[#cbd5e1] bg-white px-2.5 py-1 text-[11px] font-medium text-[#0b2545] focus:border-[#1d4ed8] focus:outline-none"
              >
                <option value="All">All Sections ({sectionGroup.totalSections})</option>
                {sectionGroup.sections.map((sec) => (
                  <option key={sec.id} value={sec.sectionName}>
                    {sec.sectionName}
                  </option>
                ))}
              </select>
              <span className="rounded border border-[#cbd5e1] bg-white px-2 py-0.5 font-mono text-[10px] text-[#0b2545]">
                H1: {sectionGroup.totalH1} · H2: {sectionGroup.totalH2} · H3: {sectionGroup.totalH3} · P: {sectionGroup.totalP}
              </span>
              <span className="rounded border border-[#cbd5e1] bg-white px-2 py-0.5 font-mono text-[10px] text-[#0b2545]">
                In: {sectionGroup.totalInternalLinks} · Ex: {sectionGroup.totalExternalLinks} · Img:{" "}
                {sectionGroup.totalImages}
              </span>
            </div>
          ) : null}
        </div>

        {sectionGroup ? (
          <div className="mt-3 space-y-2.5">
            {visibleSections.map((sec) => (
              <SectionSeoCard
                key={sec.id}
                section={sec}
                collapsible
                defaultOpen={selectedSection !== "All"}
                showPageBadge={false}
              />
            ))}
          </div>
        ) : (
          <p className="mt-2 rounded border border-[#e2e8f0] bg-white px-3 py-2 text-[11px] text-[#64748b]">
            N/A — System or utility route without content sections.
          </p>
        )}
      </div>
    </div>
  );
}

interface SeoDetailsClientProps {
  report: SeoDetailsReport;
}

export function SeoDetailsClient({ report }: SeoDetailsClientProps) {
  const router = useRouter();
  const [locking, setLocking] = useState(false);
  const [exporting, setExporting] = useState(false);

  async function handleLock() {
    setLocking(true);
    try {
      await fetch("/api/seo-auth/logout", { method: "POST" });
    } finally {
      router.refresh();
    }
  }

  function handleExportExcel() {
    setExporting(true);
    try {
      exportSeoDetailsToExcel(report);
    } finally {
      setExporting(false);
    }
  }
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<"All" | SeoPageType>("All");
  const [selectedStatus, setSelectedStatus] = useState<"All" | SeoStatus>("All");
  const [expandedIds, setExpandedIds] = useState<string[]>([report.records[0]?.id ?? "home"]);
  const [showAllRoutes, setShowAllRoutes] = useState(false);
  const [keywordSearch, setKeywordSearch] = useState("");
  const [keywordIntent, setKeywordIntent] = useState<string>("All");
  const [keywordPriority, setKeywordPriority] = useState<string>("All");
  const [keywordPage, setKeywordPage] = useState(1);
  const [keywordsPerPage, setKeywordsPerPage] = useState(25);

  const filteredKeywords = useMemo(() => {
    const q = keywordSearch.trim().toLowerCase();
    return report.keywords.filter((kw) => {
      if (keywordIntent !== "All" && kw.intent !== keywordIntent) return false;
      if (keywordPriority !== "All" && kw.priority !== keywordPriority) return false;
      if (!q) return true;
      return (
        kw.keyword.toLowerCase().includes(q) || kw.targetPage.toLowerCase().includes(q)
      );
    });
  }, [report.keywords, keywordSearch, keywordIntent, keywordPriority]);

  const totalKeywordPages = Math.max(1, Math.ceil(filteredKeywords.length / keywordsPerPage));
  const safeKeywordPage = Math.min(keywordPage, totalKeywordPages);
  const keywordStartIdx = (safeKeywordPage - 1) * keywordsPerPage;
  const visibleKeywords = filteredKeywords.slice(
    keywordStartIdx,
    keywordStartIdx + keywordsPerPage
  );

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return report.records.filter((record) => {
      if (selectedType !== "All" && record.pageType !== selectedType) {
        return false;
      }
      if (selectedStatus !== "All" && record.status !== selectedStatus) {
        return false;
      }
      if (!q) return true;
      return (
        record.path.toLowerCase().includes(q) ||
        record.slug.toLowerCase().includes(q) ||
        (record.metaTitle ?? "").toLowerCase().includes(q) ||
        (record.metaDescription ?? "").toLowerCase().includes(q) ||
        record.schemas.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [report.records, searchQuery, selectedType, selectedStatus]);

  const visibleRecords = showAllRoutes ? filteredRecords : filteredRecords.slice(0, 25);

  function toggleRow(id: string) {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  function expandAllVisible() {
    setExpandedIds(visibleRecords.map((r) => r.id));
  }

  function collapseAll() {
    setExpandedIds([]);
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-20 text-[#0f172a]">
      {/* Header */}
      <section className="border-b border-[#e2e8f0] bg-white py-10 lg:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-[#64748b]">
            <Link href="/" className="font-semibold text-[#1d4ed8] hover:underline">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="font-semibold text-[#0b2545]">SEO Details</span>
          </nav>

          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#1d4ed8] uppercase">
                Read-Only SEO Audit Dashboard
              </p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0b2545] sm:text-4xl">
                SEO Details &amp; Technical Coverage
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm leading-6 text-[#475569]">
                Centralized inspection of live route metadata, Open Graph tags, JSON-LD structured
                data, XML/HTML sitemaps, and detected SEO warnings.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-md border border-[#e2e8f0] bg-[#f8fafc] px-4 py-3 text-xs">
                <div className="text-[10px] font-bold tracking-wider text-[#64748b] uppercase">
                  Active metadataBase Origin
                </div>
                <div className="mt-0.5 font-mono font-semibold text-[#0b2545]">
                  {report.generatedForSiteUrl}
                </div>
              </div>

              <button
                type="button"
                onClick={handleExportExcel}
                disabled={exporting}
                className="inline-flex items-center gap-2 rounded-md bg-[#15803d] px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#166534] disabled:opacity-50"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 16V4m0 12l-4-4m4 4l4-4M4 20h16"
                  />
                </svg>
                {exporting ? "Exporting..." : "Export to Excel"}
              </button>

              <button
                type="button"
                onClick={handleLock}
                disabled={locking}
                className="rounded-md border border-[#cbd5e1] bg-white px-4 py-3 text-xs font-semibold text-[#0b2545] transition-colors hover:border-[#b91c1c] hover:text-[#b91c1c] disabled:opacity-50"
              >
                {locking ? "Locking..." : "Lock Page"}
              </button>
            </div>
          </div>

          {/* Section Jump Links */}
          <div className="mt-7 flex flex-wrap gap-2 border-t border-[#f1f5f9] pt-5 text-xs">
            {[
              { label: "1. Overview", href: "#seo-overview" },
              { label: "2. Routes & Meta Table", href: "#seo-routes" },
              { label: "3. Schema Details", href: "#seo-schemas" },
              { label: "4. Technical SEO", href: "#seo-technical" },
              { label: `5. SEO Issues (${report.issues.length})`, href: "#seo-issues" },
              { label: `6. Keywords (${report.keywords.length})`, href: "#seo-keywords" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-md border border-[#cbd5e1] bg-white px-3 py-1.5 font-semibold text-[#0b2545] transition-colors hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 pt-10 sm:px-6 lg:px-8">
        {/* 1. SEO Overview Cards */}
        <section id="seo-overview" aria-labelledby="overview-heading">
          <h2 id="overview-heading" className="text-lg font-bold text-[#0b2545]">
            1. SEO Overview
          </h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="rounded-lg border border-[#e2e8f0] bg-white p-5">
              <div className="text-[11px] font-semibold tracking-wider text-[#64748b] uppercase">
                Total Website URLs
              </div>
              <div className="mt-2 text-2xl font-bold text-[#0b2545]">
                {report.overview.totalWebsiteUrls.toLocaleString("en-US")}
              </div>
              <div className="mt-1 text-[11px] text-[#64748b]">
                {report.overview.inspectedRouteCount} inspected +{" "}
                {report.overview.chunkedProductUrls.toLocaleString("en-US")} chunked MPNs
              </div>
            </div>

            <div className="rounded-lg border border-[#e2e8f0] bg-white p-5">
              <div className="text-[11px] font-semibold tracking-wider text-[#64748b] uppercase">
                Pages with Metadata
              </div>
              <div className="mt-2 text-2xl font-bold text-[#1d4ed8]">
                {report.overview.pagesWithMetadata} / {report.overview.inspectedRouteCount}
              </div>
              <div className="mt-1 text-[11px] text-[#64748b]">
                Title, description &amp; OG tags
              </div>
            </div>

            <div className="rounded-lg border border-[#e2e8f0] bg-white p-5">
              <div className="text-[11px] font-semibold tracking-wider text-[#64748b] uppercase">
                Missing Title / Desc
              </div>
              <div
                className={`mt-2 text-2xl font-bold ${report.overview.missingTitlesOrDescriptions > 0
                  ? "text-[#b45309]"
                  : "text-[#15803d]"
                  }`}
              >
                {report.overview.missingTitlesOrDescriptions}
              </div>
              <div className="mt-1 text-[11px] text-[#64748b]">
                Across inspected routes
              </div>
            </div>

            <div className="rounded-lg border border-[#e2e8f0] bg-white p-5">
              <div className="text-[11px] font-semibold tracking-wider text-[#64748b] uppercase">
                Schemas Implemented
              </div>
              <div className="mt-2 text-2xl font-bold text-[#0b2545]">
                {report.overview.totalSchemasImplemented}
              </div>
              <div className="mt-1 text-[11px] text-[#64748b]">
                JSON-LD structured types
              </div>
            </div>

            <div className="rounded-lg border border-[#e2e8f0] bg-white p-5">
              <div className="text-[11px] font-semibold tracking-wider text-[#64748b] uppercase">
                URLs in Sitemaps
              </div>
              <div className="mt-2 text-2xl font-bold text-[#0b2545]">
                {report.overview.totalUrlsInSitemap.toLocaleString("en-US")}
              </div>
              <div className="mt-1 text-[11px] text-[#64748b]">
                Core XML + chunked product sitemaps
              </div>
            </div>
          </div>
        </section>

        {/* 2 & 3. Routes, Slugs & Meta Information Table */}
        <section id="seo-routes" aria-labelledby="routes-heading">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 id="routes-heading" className="text-lg font-bold text-[#0b2545]">
                2. URL, Slug &amp; Meta Information ({visibleRecords.length} of{" "}
                {filteredRecords.length} shown)
              </h2>
              <p className="mt-1 text-xs text-[#64748b]">
                Click any row&rsquo;s <strong>Inspect</strong> button to expand full Meta,
                Canonical, Robots, Open Graph, and JSON-LD details.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={expandAllVisible}
                className="rounded-md border border-[#cbd5e1] bg-white px-3 py-1.5 text-xs font-semibold text-[#0b2545] hover:border-[#1d4ed8]"
              >
                Expand All
              </button>
              <button
                type="button"
                onClick={collapseAll}
                className="rounded-md border border-[#cbd5e1] bg-white px-3 py-1.5 text-xs font-semibold text-[#475569] hover:border-[#0b2545]"
              >
                Collapse All
              </button>
            </div>
          </div>

          {/* Search & Filters */}
          <div className="mt-4 rounded-lg border border-[#e2e8f0] bg-white p-4">
            <div className="grid gap-3 md:grid-cols-12">
              <div className="md:col-span-6">
                <label htmlFor="seo-search" className="sr-only">
                  Search by URL, slug, title, or schema
                </label>
                <input
                  id="seo-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search URL, slug, meta title, description, or schema..."
                  className="h-10 w-full rounded-md border border-[#cbd5e1] bg-[#f8fafc] px-3.5 text-xs text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#1d4ed8] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="md:col-span-3">
                <label htmlFor="seo-type-filter" className="sr-only">
                  Filter by page type
                </label>
                <select
                  id="seo-type-filter"
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value as "All" | SeoPageType)}
                  className="h-10 w-full rounded-md border border-[#cbd5e1] bg-[#f8fafc] px-3 text-xs text-[#0f172a] focus:border-[#1d4ed8] focus:outline-none"
                >
                  {PAGE_TYPES.map((type) => (
                    <option key={type} value={type}>
                      Page Type: {type}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-3">
                <label htmlFor="seo-status-filter" className="sr-only">
                  Filter by SEO status
                </label>
                <select
                  id="seo-status-filter"
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value as "All" | SeoStatus)}
                  className="h-10 w-full rounded-md border border-[#cbd5e1] bg-[#f8fafc] px-3 text-xs text-[#0f172a] focus:border-[#1d4ed8] focus:outline-none"
                >
                  {STATUS_FILTERS.map((status) => (
                    <option key={status} value={status}>
                      SEO Status: {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Responsive Table */}
          <div className="mt-4 overflow-hidden rounded-lg border border-[#e2e8f0] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-xs">
                <thead className="border-b border-[#e2e8f0] bg-[#f8fafc] text-[10px] font-bold tracking-wider text-[#64748b] uppercase">
                  <tr>
                    <th className="px-4 py-3">URL / Slug</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Meta Title</th>
                    <th className="px-4 py-3">Sitemap</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0]">
                  {filteredRecords.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-xs text-[#64748b]">
                        No routes matched your current search or filters.
                      </td>
                    </tr>
                  ) : (
                    visibleRecords.map((record) => {
                      const isExpanded = expandedIds.includes(record.id);
                      const sectionGroup = resolvePageSectionGroup(record, report.pageSections);
                      return (
                        <FragmentRow
                          key={record.id}
                          record={record}
                          sectionGroup={sectionGroup}
                          isExpanded={isExpanded}
                          onToggle={() => toggleRow(record.id)}
                        />
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {filteredRecords.length > 25 ? (
              <div className="flex flex-col items-center justify-between gap-3 border-t border-[#e2e8f0] bg-[#f8fafc] px-4 py-3 text-xs sm:flex-row">
                <span className="text-[#64748b]">
                  Showing{" "}
                  <span className="font-semibold text-[#0b2545]">
                    {visibleRecords.length}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-[#0b2545]">
                    {filteredRecords.length}
                  </span>{" "}
                  routes
                </span>
                <button
                  type="button"
                  onClick={() => setShowAllRoutes((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#cbd5e1] bg-white px-3 py-1.5 font-semibold text-[#0b2545] transition-colors hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
                >
                  <span>
                    {showAllRoutes
                      ? "Show Less"
                      : `Show More (${filteredRecords.length - 25} more)`}
                  </span>
                  <svg
                    className={`h-3.5 w-3.5 transition-transform ${
                      showAllRoutes ? "rotate-180" : ""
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
              </div>
            ) : null}
          </div>

          <p className="mt-3 text-xs text-[#64748b]">
            Note: In addition to the {report.overview.inspectedRouteCount} primary routes above,{" "}
            {report.overview.chunkedProductUrls.toLocaleString("en-US")} raw MPN slugs are served
            dynamically via <code className="font-mono text-[#0b2545]">/products/[slug]</code>{" "}
            (indexed in chunked XML sitemaps at{" "}
            <code className="font-mono text-[#0b2545]">/sitemaps/products/[chunk].xml</code>).
          </p>
        </section>

        {/* 3. Schema Details */}
        <section id="seo-schemas" aria-labelledby="schemas-heading">
          <h2 id="schemas-heading" className="text-lg font-bold text-[#0b2545]">
            3. JSON-LD Schema Details
          </h2>
          <p className="mt-1 text-xs text-[#64748b]">
            All structured data schemas actively emitted via{" "}
            <code className="font-mono text-[#0b2545]">src/features/seo/schemas.ts</code>.
          </p>

          <div className="mt-4 overflow-hidden rounded-lg border border-[#e2e8f0] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left text-xs">
                <thead className="border-b border-[#e2e8f0] bg-[#f8fafc] text-[10px] font-bold tracking-wider text-[#64748b] uppercase">
                  <tr>
                    <th className="px-4 py-3">Schema Type</th>
                    <th className="px-4 py-3">Scope</th>
                    <th className="px-4 py-3">Routes</th>
                    <th className="px-4 py-3">Pages Used On</th>
                    <th className="px-4 py-3">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0]">
                  {report.schemas.map((schema) => (
                    <tr key={schema.schemaType} className="hover:bg-[#f8fafc]">
                      <td className="px-4 py-3 font-mono font-bold text-[#1d4ed8]">
                        {schema.schemaType}
                      </td>
                      <td className="px-4 py-3 font-medium text-[#0b2545]">{schema.scope}</td>
                      <td className="px-4 py-3 font-mono text-[#475569]">{schema.routeCount}</td>
                      <td className="px-4 py-3 text-[#334155]">{schema.pagesUsedOn}</td>
                      <td className="px-4 py-3 text-[#64748b]">{schema.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredKeywords.length > 0 ? (
              <div className="flex flex-col items-center justify-between gap-3 border-t border-[#e2e8f0] bg-[#f8fafc] px-4 py-3 text-xs sm:flex-row">
                <div className="text-[#64748b]">
                  Showing{" "}
                  <span className="font-semibold text-[#0b2545]">
                    {keywordStartIdx + 1}
                  </span>
                  –
                  <span className="font-semibold text-[#0b2545]">
                    {Math.min(keywordStartIdx + keywordsPerPage, filteredKeywords.length)}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-[#0b2545]">
                    {filteredKeywords.length}
                  </span>{" "}
                  keywords
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setKeywordPage(1)}
                    disabled={safeKeywordPage <= 1}
                    className="rounded border border-[#cbd5e1] bg-white px-2.5 py-1 font-medium text-[#0b2545] hover:border-[#1d4ed8] hover:text-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    First
                  </button>
                  <button
                    type="button"
                    onClick={() => setKeywordPage((p) => Math.max(1, p - 1))}
                    disabled={safeKeywordPage <= 1}
                    className="rounded border border-[#cbd5e1] bg-white px-2.5 py-1 font-medium text-[#0b2545] hover:border-[#1d4ed8] hover:text-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Prev
                  </button>
                  <span className="px-2 font-mono text-[11px] text-[#0b2545]">
                    {safeKeywordPage} / {totalKeywordPages}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setKeywordPage((p) => Math.min(totalKeywordPages, p + 1))
                    }
                    disabled={safeKeywordPage >= totalKeywordPages}
                    className="rounded border border-[#cbd5e1] bg-white px-2.5 py-1 font-medium text-[#0b2545] hover:border-[#1d4ed8] hover:text-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                  </button>
                  <button
                    type="button"
                    onClick={() => setKeywordPage(totalKeywordPages)}
                    disabled={safeKeywordPage >= totalKeywordPages}
                    className="rounded border border-[#cbd5e1] bg-white px-2.5 py-1 font-medium text-[#0b2545] hover:border-[#1d4ed8] hover:text-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Last
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </section>

        {/* 4. Technical SEO */}
        <section id="seo-technical" aria-labelledby="technical-heading">
          <h2 id="technical-heading" className="text-lg font-bold text-[#0b2545]">
            4. Technical SEO Configuration
          </h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {report.technical.map((item) => (
              <div
                key={item.name}
                className="flex flex-col justify-between rounded-lg border border-[#e2e8f0] bg-white p-5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#0b2545]">{item.name}</h3>
                    <span
                      className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${item.configured
                        ? "border border-[#bbf7d0] bg-[#f0fdf4] text-[#15803d]"
                        : "border border-[#fde68a] bg-[#fffbeb] text-[#b45309]"
                        }`}
                    >
                      {item.configured ? "Active" : "Missing"}
                    </span>
                  </div>
                  <div className="mt-1.5 font-mono text-[11px] text-[#1d4ed8]">
                    {item.valueSummary}
                  </div>
                  <p className="mt-2 text-xs leading-5 text-[#475569]">{item.details}</p>
                </div>

                <div className="mt-4 border-t border-[#f1f5f9] pt-2.5 font-mono text-[10px] text-[#64748b]">
                  {item.endpointOrSetting}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. SEO Issues */}
        <section id="seo-issues" aria-labelledby="issues-heading">
          <h2 id="issues-heading" className="text-lg font-bold text-[#0b2545]">
            5. SEO Issues &amp; Warnings ({report.issues.length})
          </h2>

          <div className="mt-4 divide-y divide-[#e2e8f0] overflow-hidden rounded-lg border border-[#e2e8f0] bg-white">
            {report.issues.length === 0 ? (
              <div className="p-6 text-xs font-medium text-[#15803d]">
                No SEO warnings or duplicate metadata issues detected across inspected routes.
              </div>
            ) : (
              report.issues.map((issue) => (
                <div
                  key={issue.id}
                  className="flex flex-col justify-between gap-2 px-5 py-4 text-xs sm:flex-row sm:items-center"
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 shrink-0 rounded px-2 py-0.5 text-[10px] font-bold uppercase ${issue.severity === "warning"
                        ? "border border-[#fde68a] bg-[#fffbeb] text-[#b45309]"
                        : "border border-[#bfdbfe] bg-[#eff6ff] text-[#1d4ed8]"
                        }`}
                    >
                      {issue.severity}
                    </span>
                    <div>
                      <div className="font-semibold text-[#0b2545]">
                        {issue.category}{" "}
                        <span className="font-mono text-[11px] font-normal text-[#64748b]">
                          ({issue.routePath})
                        </span>
                      </div>
                      <p className="mt-0.5 text-[#475569]">{issue.message}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* 6. Keywords */}
        <section id="seo-keywords" aria-labelledby="keywords-heading">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 id="keywords-heading" className="text-lg font-bold text-[#0b2545]">
                6. Keywords ({filteredKeywords.length} of {report.keywords.length})
              </h2>
              <p className="mt-1 text-xs text-[#64748b]">
                Exact phrase matches only, including menu and footer text. Write naturally and avoid
                stuffing.
              </p>
            </div>

            <div className="text-xs text-[#64748b]">
              Page <span className="font-semibold text-[#0b2545]">{safeKeywordPage}</span> of{" "}
              <span className="font-semibold text-[#0b2545]">{totalKeywordPages}</span>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3 rounded-lg border border-[#e2e8f0] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
              <input
                type="search"
                value={keywordSearch}
                onChange={(e) => {
                  setKeywordSearch(e.target.value);
                  setKeywordPage(1);
                }}
                placeholder="Search keyword or target page..."
                className="h-9 w-full rounded-md border border-[#cbd5e1] bg-[#f8fafc] px-3 text-xs text-[#0f172a] placeholder:text-[#94a3b8] focus:border-[#1d4ed8] focus:bg-white focus:outline-none sm:max-w-xs"
              />

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <select
                  value={keywordIntent}
                  onChange={(e) => {
                    setKeywordIntent(e.target.value);
                    setKeywordPage(1);
                  }}
                  aria-label="Filter by keyword intent"
                  className="h-9 rounded-md border border-[#cbd5e1] bg-white px-3 text-xs font-medium text-[#0b2545] focus:border-[#1d4ed8] focus:outline-none"
                >
                  <option value="All">Intent: All</option>
                  <option value="commercial">commercial</option>
                  <option value="transactional">transactional</option>
                  <option value="informational">informational</option>
                  <option value="navigational">navigational</option>
                </select>

                <select
                  value={keywordPriority}
                  onChange={(e) => {
                    setKeywordPriority(e.target.value);
                    setKeywordPage(1);
                  }}
                  aria-label="Filter by keyword priority"
                  className="h-9 rounded-md border border-[#cbd5e1] bg-white px-3 text-xs font-medium text-[#0b2545] focus:border-[#1d4ed8] focus:outline-none"
                >
                  <option value="All">Priority: All</option>
                  <option value="high">high</option>
                  <option value="medium">medium</option>
                  <option value="low">low</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-[#64748b]">Rows:</span>
              <select
                value={keywordsPerPage}
                onChange={(e) => {
                  setKeywordsPerPage(Number(e.target.value));
                  setKeywordPage(1);
                }}
                aria-label="Keywords per page"
                className="h-9 rounded-md border border-[#cbd5e1] bg-white px-2.5 text-xs font-medium text-[#0b2545] focus:border-[#1d4ed8] focus:outline-none"
              >
                <option value={25}>25</option>
                <option value={50}>50</option>
                <option value={100}>100</option>
              </select>
            </div>
          </div>

          <div className="mt-4 overflow-hidden rounded-lg border border-[#e2e8f0] bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[960px] text-left text-xs">
                <thead className="border-b border-[#e2e8f0] bg-[#f8fafc] text-[11px] font-bold tracking-wider text-[#64748b] uppercase">
                  <tr>
                    <th className="px-4 py-3">Keyword</th>
                    <th className="px-4 py-3">Intent</th>
                    <th className="px-4 py-3">Priority</th>
                    <th className="px-4 py-3">Target page</th>
                    <th className="px-4 py-3">In title</th>
                    <th className="px-4 py-3">In description</th>
                    <th className="px-4 py-3">In H1</th>
                    <th className="px-4 py-3">In opening 100 words</th>
                    <th className="px-4 py-3">In URL slug</th>
                    <th className="px-4 py-3">Uses (density)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0]">
                  {visibleKeywords.map((kw) => (
                    <tr key={kw.id} className="hover:bg-[#f8fafc]">
                      <td className="px-4 py-3 font-medium text-[#0b2545]">{kw.keyword}</td>
                      <td className="px-4 py-3 text-[#475569]">{kw.intent}</td>
                      <td className="px-4 py-3 text-[#475569]">{kw.priority}</td>
                      <td className="px-4 py-3 font-mono text-[11px] text-[#1d4ed8]">
                        <Link href={kw.targetPage} className="hover:underline">
                          {kw.targetPage}
                        </Link>
                      </td>
                      <td className="px-4 py-3">
                        <KeywordMatchPill matched={kw.inTitle} />
                      </td>
                      <td className="px-4 py-3">
                        <KeywordMatchPill matched={kw.inDescription} />
                      </td>
                      <td className="px-4 py-3">
                        <KeywordMatchPill matched={kw.inH1} />
                      </td>
                      <td className="px-4 py-3">
                        <KeywordMatchPill matched={kw.inOpening100Words} />
                      </td>
                      <td className="px-4 py-3">
                        <KeywordMatchPill matched={kw.inUrlSlug} />
                      </td>
                      <td className="px-4 py-3 font-mono text-[11px] text-[#0b2545]">
                        {kw.uses} ({kw.densityPercent.toFixed(2)}%)
                      </td>
                    </tr>
                  ))}
                  {visibleKeywords.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="px-4 py-6 text-center text-xs text-[#64748b]">
                        No keywords match your current filter.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>

            {filteredKeywords.length > 0 ? (
              <div className="flex flex-col items-center justify-between gap-3 border-t border-[#e2e8f0] bg-[#f8fafc] px-4 py-3 text-xs sm:flex-row">
                <div className="text-[#64748b]">
                  Showing{" "}
                  <span className="font-semibold text-[#0b2545]">
                    {keywordStartIdx + 1}
                  </span>
                  –
                  <span className="font-semibold text-[#0b2545]">
                    {Math.min(keywordStartIdx + keywordsPerPage, filteredKeywords.length)}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-[#0b2545]">
                    {filteredKeywords.length}
                  </span>{" "}
                  keywords
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setKeywordPage(1)}
                    disabled={safeKeywordPage <= 1}
                    className="rounded border border-[#cbd5e1] bg-white px-2.5 py-1 font-medium text-[#0b2545] hover:border-[#1d4ed8] hover:text-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    First
                  </button>
                  <button
                    type="button"
                    onClick={() => setKeywordPage((p) => Math.max(1, p - 1))}
                    disabled={safeKeywordPage <= 1}
                    className="rounded border border-[#cbd5e1] bg-white px-2.5 py-1 font-medium text-[#0b2545] hover:border-[#1d4ed8] hover:text-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Prev
                  </button>
                  <span className="px-2 font-mono text-[11px] text-[#0b2545]">
                    {safeKeywordPage} / {totalKeywordPages}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setKeywordPage((p) => Math.min(totalKeywordPages, p + 1))
                    }
                    disabled={safeKeywordPage >= totalKeywordPages}
                    className="rounded border border-[#cbd5e1] bg-white px-2.5 py-1 font-medium text-[#0b2545] hover:border-[#1d4ed8] hover:text-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                  </button>
                  <button
                    type="button"
                    onClick={() => setKeywordPage(totalKeywordPages)}
                    disabled={safeKeywordPage >= totalKeywordPages}
                    className="rounded border border-[#cbd5e1] bg-white px-2.5 py-1 font-medium text-[#0b2545] hover:border-[#1d4ed8] hover:text-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Last
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </div>
  );
}

function KeywordMatchPill({ matched }: { matched: boolean }) {
  return matched ? (
    <span className="inline-flex items-center rounded-full border border-[#bbf7d0] bg-[#f0fdf4] px-2.5 py-0.5 text-[11px] font-semibold text-[#15803d]">
      Yes
    </span>
  ) : (
    <span className="inline-flex items-center rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-0.5 text-[11px] font-semibold text-[#64748b]">
      No
    </span>
  );
}

function FragmentRow({
  record,
  sectionGroup,
  isExpanded,
  onToggle,
}: {
  record: SeoRouteRecord;
  sectionGroup: SeoPageSectionGroup | null;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <>
      <tr className="hover:bg-[#f8fafc]">
        <td className="px-4 py-3 font-mono font-semibold text-[#1d4ed8]">
          <Link href={record.path} className="hover:underline">
            {record.path}
          </Link>
        </td>
        <td className="px-4 py-3 font-medium text-[#0b2545]">{record.pageType}</td>
        <td className="max-w-xs truncate px-4 py-3 text-[#334155]" title={record.metaTitle ?? ""}>
          {record.metaTitle ?? <span className="text-[#b45309]">Missing</span>}
        </td>
        <td className="px-4 py-3">
          {record.inSitemap ? (
            <span className="font-semibold text-[#15803d]">Yes</span>
          ) : (
            <span className="text-[#64748b]">No</span>
          )}
        </td>
        <td className="px-4 py-3">
          <StatusBadge status={record.status} />
        </td>
        <td className="px-4 py-3 text-right">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isExpanded}
            className="rounded border border-[#cbd5e1] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0b2545] hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
          >
            {isExpanded ? "Hide" : "Inspect"}
          </button>
        </td>
      </tr>
      {isExpanded ? (
        <tr>
          <td colSpan={6} className="border-t border-[#e2e8f0] p-0">
            <ExpandableMetaDetails record={record} sectionGroup={sectionGroup} />
          </td>
        </tr>
      ) : null}
    </>
  );
}
