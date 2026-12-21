import * as XLSX from "xlsx";
import type { SeoDetailsReport, SeoLinkItem } from "../types";

const MAX_EXCEL_CELL_LENGTH = 32000;

function safeCell(value: string | number | boolean | null | undefined): string | number {
  if (value === null || value === undefined || value === "") return "N/A";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "number") return value;
  return value.length > MAX_EXCEL_CELL_LENGTH
    ? `${value.slice(0, MAX_EXCEL_CELL_LENGTH)}... [truncated]`
    : value;
}

function joinList(items: string[], separator = "\n"): string {
  if (!items || items.length === 0) return "N/A";
  const joined = items.join(separator);
  return joined.length > MAX_EXCEL_CELL_LENGTH
    ? `${joined.slice(0, MAX_EXCEL_CELL_LENGTH)}... [truncated]`
    : joined;
}

function appendSheetWithAutoWidth(
  workbook: XLSX.WorkBook,
  sheetName: string,
  rows: Record<string, string | number>[],
  emptyHeaders?: string[]
) {
  const worksheet =
    rows.length > 0
      ? XLSX.utils.json_to_sheet(rows)
      : XLSX.utils.aoa_to_sheet([emptyHeaders ?? ["Info"], ...(emptyHeaders ? [] : [["No records"]])]);

  const headers = rows.length > 0 ? Object.keys(rows[0]) : (emptyHeaders ?? ["Info"]);
  worksheet["!cols"] = headers.map((header) => {
    let maxLen = header.length;
    for (const row of rows) {
      const val = String(row[header] ?? "");
      const firstLineLen = val.split("\n")[0]?.length ?? 0;
      const effectiveLen = Math.min(Math.max(firstLineLen, Math.min(val.length, 48)), 60);
      if (effectiveLen > maxLen) {
        maxLen = effectiveLen;
      }
    }
    return { wch: Math.min(Math.max(maxLen + 3, 12), 62) };
  });

  // Excel sheet names must be <= 31 chars and cannot contain : \ / ? * [ ]
  const sanitizedName = sheetName.replace(/[:\\/?*[\]]/g, "-").slice(0, 31);
  XLSX.utils.book_append_sheet(workbook, worksheet, sanitizedName);
}

interface FlattenedLinkRow extends Record<string, string | number> {
  "Page Label": string;
  "Page Path": string;
  "Page Type": string;
  "Section Name": string;
  Component: string;
  "Link Label": string;
  Href: string;
}

function flattenLinks(
  report: SeoDetailsReport,
  kind: SeoLinkItem["kind"]
): FlattenedLinkRow[] {
  const rows: FlattenedLinkRow[] = [];
  for (const group of report.pageSections) {
    for (const section of group.sections) {
      const links = kind === "internal" ? section.internalLinks : section.externalLinks;
      for (const link of links) {
        rows.push({
          "Page Label": group.pageLabel,
          "Page Path": group.pagePath,
          "Page Type": group.pageType,
          "Section Name": section.sectionName,
          Component: section.componentName,
          "Link Label": safeCell(link.label) as string,
          Href: safeCell(link.href) as string,
        });
      }
    }
  }
  return rows;
}

export function buildSeoExcelFilename(siteUrl: string): string {
  let host = "seo-details";
  try {
    host = new URL(siteUrl).hostname.replace(/[^a-z0-9.-]+/gi, "-");
  } catch {
    host = "seo-details";
  }
  const dateStamp = new Date().toISOString().slice(0, 10);
  return `${host}-seo-details-${dateStamp}.xlsx`;
}

/**
 * Exports the full SeoDetailsReport into a multi-sheet .xlsx workbook and triggers a browser download.
 */
export function exportSeoDetailsToExcel(report: SeoDetailsReport): void {
  const workbook = XLSX.utils.book_new();

  // 1. Overview Sheet
  const overviewRows: Record<string, string | number>[] = [
    { Metric: "Site Origin (metadataBase)", Value: report.generatedForSiteUrl },
    { Metric: "Exported At (UTC)", Value: new Date().toISOString() },
    { Metric: "Total Website URLs", Value: report.overview.totalWebsiteUrls },
    { Metric: "Inspected Route Count", Value: report.overview.inspectedRouteCount },
    { Metric: "Chunked Product URLs", Value: report.overview.chunkedProductUrls },
    { Metric: "Pages with Metadata", Value: report.overview.pagesWithMetadata },
    { Metric: "Missing Titles / Descriptions", Value: report.overview.missingTitlesOrDescriptions },
    { Metric: "Total Schemas Implemented", Value: report.overview.totalSchemasImplemented },
    { Metric: "Total URLs in Sitemaps", Value: report.overview.totalUrlsInSitemap },
    { Metric: "Total Warnings", Value: report.overview.totalWarnings },
    { Metric: "Page Section Templates Audited", Value: report.pageSections.length },
  ];

  const pageTypeCounts = new Map<string, number>();
  const statusCounts = new Map<string, number>();
  for (const r of report.records) {
    pageTypeCounts.set(r.pageType, (pageTypeCounts.get(r.pageType) ?? 0) + 1);
    statusCounts.set(r.status, (statusCounts.get(r.status) ?? 0) + 1);
  }
  for (const [status, count] of statusCounts.entries()) {
    overviewRows.push({ Metric: `Routes Status: ${status}`, Value: count });
  }
  for (const [pageType, count] of pageTypeCounts.entries()) {
    overviewRows.push({ Metric: `Page Type: ${pageType}`, Value: count });
  }
  appendSheetWithAutoWidth(workbook, "Overview", overviewRows);

  // 2. Routes & Metadata Sheet
  const routeRows = report.records.map((r) => ({
    Path: r.path,
    Slug: r.slug,
    "Page Type": r.pageType,
    "Source File": r.source,
    Status: r.status,
    "Meta Title": safeCell(r.metaTitle),
    "Title Length": r.metaTitle ? r.metaTitle.length : 0,
    "Meta Description": safeCell(r.metaDescription),
    "Description Length": r.metaDescription ? r.metaDescription.length : 0,
    "Canonical URL": safeCell(r.canonicalUrl),
    Robots: r.robots,
    "OG Title": safeCell(r.ogTitle),
    "OG Description": safeCell(r.ogDescription),
    "OG Image": safeCell(r.ogImage),
    Schemas: joinList(r.schemas, ", "),
    "In Sitemap": safeCell(r.inSitemap),
    Issues: joinList(r.issues, "; "),
  }));
  appendSheetWithAutoWidth(workbook, "Routes & Metadata", routeRows, [
    "Path",
    "Slug",
    "Page Type",
    "Source File",
    "Status",
    "Meta Title",
    "Title Length",
    "Meta Description",
    "Description Length",
    "Canonical URL",
    "Robots",
    "OG Title",
    "OG Description",
    "OG Image",
    "Schemas",
    "In Sitemap",
    "Issues",
  ]);

  // 3. Page Sections Sheet
  const sectionRows: Record<string, string | number>[] = [];
  for (const group of report.pageSections) {
    for (const sec of group.sections) {
      sectionRows.push({
        "Page Label": group.pageLabel,
        "Page Path": group.pagePath,
        "Page Type": group.pageType,
        "Section Name": sec.sectionName,
        Component: sec.componentName,
        "SEO Importance": sec.seoImportance,
        "Optimization Status": sec.optimizationStatus,
        "SEO Note": safeCell(sec.seoNote),
        "Content Summary": safeCell(sec.contentSummary),
        "Target Keywords": joinList(sec.targetKeywords, ", "),
        "H1 Count": sec.h1.length,
        "H1 Texts": joinList(sec.h1),
        "H2 Count": sec.h2.length,
        "H2 Texts": joinList(sec.h2),
        "H3 Count": sec.h3.length,
        "H3 Texts": joinList(sec.h3),
        "H4 Count": sec.h4.length,
        "H4 Texts": joinList(sec.h4),
        "P Count": sec.p.length,
        "P Texts": joinList(sec.p),
        "Internal Links Count": sec.internalLinks.length,
        "External Links Count": sec.externalLinks.length,
        "Images Count": sec.images.length,
        "Missing Elements": joinList(sec.missingElements, "; "),
      });
    }
  }
  appendSheetWithAutoWidth(workbook, "Page Sections", sectionRows);

  // 4. Internal Links Sheet
  appendSheetWithAutoWidth(workbook, "Internal Links", flattenLinks(report, "internal"), [
    "Page Label",
    "Page Path",
    "Page Type",
    "Section Name",
    "Component",
    "Link Label",
    "Href",
  ]);

  // 5. External Links Sheet
  appendSheetWithAutoWidth(workbook, "External Links", flattenLinks(report, "external"), [
    "Page Label",
    "Page Path",
    "Page Type",
    "Section Name",
    "Component",
    "Link Label",
    "Href",
  ]);

  // 6. Images & Alt Text Sheet
  const imageRows: Record<string, string | number>[] = [];
  for (const group of report.pageSections) {
    for (const sec of group.sections) {
      for (const img of sec.images) {
        imageRows.push({
          "Page Label": group.pageLabel,
          "Page Path": group.pagePath,
          "Page Type": group.pageType,
          "Section Name": sec.sectionName,
          Component: sec.componentName,
          "Image Src": img.src,
          "Alt Text": safeCell(img.alt),
          "Has Alt": safeCell(Boolean(img.alt && img.alt.trim())),
          Priority: safeCell(Boolean(img.priority)),
        });
      }
    }
  }
  appendSheetWithAutoWidth(workbook, "Images & Alt Text", imageRows, [
    "Page Label",
    "Page Path",
    "Page Type",
    "Section Name",
    "Component",
    "Image Src",
    "Alt Text",
    "Has Alt",
    "Priority",
  ]);

  // 7. Schemas Sheet
  const schemaRows = report.schemas.map((s) => ({
    "Schema Type": s.schemaType,
    Scope: s.scope,
    "Route Count": s.routeCount,
    "Pages Used On": s.pagesUsedOn,
    Notes: s.notes,
  }));
  appendSheetWithAutoWidth(workbook, "Schemas", schemaRows);

  // 8. Technical SEO Sheet
  const technicalRows = report.technical.map((t) => ({
    "Check Name": t.name,
    "Endpoint / Setting": t.endpointOrSetting,
    Configured: safeCell(t.configured),
    "Value Summary": t.valueSummary,
    Details: t.details,
  }));
  appendSheetWithAutoWidth(workbook, "Technical SEO", technicalRows);

  // 9. SEO Issues Sheet
  const issueRows = report.issues.map((issue) => ({
    ID: issue.id,
    Severity: issue.severity,
    Category: issue.category,
    "Route Path": issue.routePath,
    Message: issue.message,
  }));
  appendSheetWithAutoWidth(workbook, "SEO Issues", issueRows, [
    "ID",
    "Severity",
    "Category",
    "Route Path",
    "Message",
  ]);

  // 10. Keywords Sheet
  const keywordRows = report.keywords.map((kw) => ({
    Keyword: kw.keyword,
    Intent: kw.intent,
    Priority: kw.priority,
    "Target Page": kw.targetPage,
    "In Title": safeCell(kw.inTitle),
    "In Description": safeCell(kw.inDescription),
    "In H1": safeCell(kw.inH1),
    "In Opening 100 Words": safeCell(kw.inOpening100Words),
    "In URL Slug": safeCell(kw.inUrlSlug),
    Uses: kw.uses,
    "Density (%)": `${kw.densityPercent.toFixed(2)}%`,
  }));
  appendSheetWithAutoWidth(workbook, "Keywords", keywordRows, [
    "Keyword",
    "Intent",
    "Priority",
    "Target Page",
    "In Title",
    "In Description",
    "In H1",
    "In Opening 100 Words",
    "In URL Slug",
    "Uses",
    "Density (%)",
  ]);

  XLSX.writeFile(workbook, buildSeoExcelFilename(report.generatedForSiteUrl));
}
