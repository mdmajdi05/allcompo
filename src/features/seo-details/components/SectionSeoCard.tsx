"use client";

import { useState } from "react";
import type {
  SectionOptimizationStatus,
  SeoSectionAnalysis,
} from "../types";

function OptimizationBadge({ status }: { status: SectionOptimizationStatus }) {
  if (status === "Optimized") {
    return (
      <span className="inline-flex items-center rounded border border-[#bbf7d0] bg-[#f0fdf4] px-2 py-0.5 text-[10px] font-semibold text-[#15803d]">
        Optimized
      </span>
    );
  }
  if (status === "Needs Attention") {
    return (
      <span className="inline-flex items-center rounded border border-[#fde68a] bg-[#fffbeb] px-2 py-0.5 text-[10px] font-semibold text-[#b45309]">
        Needs Attention
      </span>
    );
  }
  return (
    <span className="inline-flex items-center rounded border border-[#cbd5e1] bg-[#f8fafc] px-2 py-0.5 text-[10px] font-semibold text-[#64748b]">
      N/A
    </span>
  );
}

function TagRow({
  tag,
  items,
  badgeClass,
}: {
  tag: "H1" | "H2" | "H3" | "H4" | "P";
  items: string[];
  badgeClass: string;
}) {
  return (
    <div className="flex flex-col gap-1.5 py-2 sm:flex-row sm:items-start sm:gap-4">
      <div className="flex w-20 shrink-0 items-center justify-between gap-1.5">
        <span
          className={`inline-flex items-center rounded border px-1.5 py-0.5 font-mono text-[10px] font-bold ${badgeClass}`}
        >
          {tag}
        </span>
        <span className="font-mono text-[10px] text-[#64748b]">
          {items.length > 0 ? items.length : "N/A"}
        </span>
      </div>

      <div className="min-w-0 flex-1 text-xs">
        {items.length === 0 ? (
          <span className="text-[#94a3b8]">N/A</span>
        ) : (
          <ul className="space-y-1 text-[#0b2545]">
            {items.slice(0, 6).map((text, idx) => (
              <li key={`${tag}-${idx}`} className="leading-5">
                {text}
              </li>
            ))}
            {items.length > 6 ? (
              <li className="text-[11px] font-semibold text-[#1d4ed8]">
                +{items.length - 6} more {tag} items
              </li>
            ) : null}
          </ul>
        )}
      </div>
    </div>
  );
}

export function SectionSeoCard({
  section,
  collapsible = false,
  defaultOpen = true,
  showPageBadge = true,
}: {
  section: SeoSectionAnalysis;
  collapsible?: boolean;
  defaultOpen?: boolean;
  showPageBadge?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const headingTotal = section.h1.length + section.h2.length + section.h3.length + section.h4.length;

  return (
    <div className="rounded-lg border border-[#e2e8f0] bg-white">
      {/* Header */}
      <div
        className={`flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between ${
          open ? "border-b border-[#e2e8f0]" : ""
        }`}
      >
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            {showPageBadge ? (
              <span className="rounded border border-[#cbd5e1] bg-[#f8fafc] px-2 py-0.5 font-mono text-[10px] font-semibold text-[#0b2545]">
                {section.pageLabel}
              </span>
            ) : null}
            <h4 className="text-sm font-bold text-[#0b2545]">{section.sectionName}</h4>
            <span className="font-mono text-[11px] text-[#64748b]">{section.componentName}</span>
          </div>
          <p className="mt-0.5 text-xs text-[#64748b]">{section.seoNote}</p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] text-[#475569]">
            H:{headingTotal} · P:{section.p.length} · In:{section.internalLinks.length} · Ex:
            {section.externalLinks.length} · Img:{section.images.length}
          </span>
          <span
            className={`inline-flex items-center rounded border px-2 py-0.5 text-[10px] font-semibold ${
              section.seoImportance === "Important"
                ? "border-[#bfdbfe] bg-[#eff6ff] text-[#1d4ed8]"
                : "border-[#cbd5e1] bg-[#f8fafc] text-[#64748b]"
            }`}
          >
            {section.seoImportance === "Important" ? "SEO: Important" : "SEO: N/A"}
          </span>
          <OptimizationBadge status={section.optimizationStatus} />
          {collapsible ? (
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="rounded border border-[#cbd5e1] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0b2545] hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
            >
              {open ? "Hide" : "Details"}
            </button>
          ) : null}
        </div>
      </div>

      {open ? (
        <div className="divide-y divide-[#f1f5f9] px-4 py-2 text-xs">
          {/* Headings & Paragraph Copy */}
          <div className="divide-y divide-[#f1f5f9]">
            <TagRow
              tag="H1"
              items={section.h1}
              badgeClass="border-[#bfdbfe] bg-[#eff6ff] text-[#1d4ed8]"
            />
            <TagRow
              tag="H2"
              items={section.h2}
              badgeClass="border-[#c7d2fe] bg-[#eef2ff] text-[#4338ca]"
            />
            <TagRow
              tag="H3"
              items={section.h3}
              badgeClass="border-[#ddd6fe] bg-[#f5f3ff] text-[#6d28d9]"
            />
            <TagRow
              tag="H4"
              items={section.h4}
              badgeClass="border-[#cbd5e1] bg-[#f8fafc] text-[#475569]"
            />
            <TagRow
              tag="P"
              items={section.p}
              badgeClass="border-[#bae6fd] bg-[#f0f9ff] text-[#0369a1]"
            />
          </div>

          {/* Internal & External Links */}
          <div className="grid gap-4 py-3 md:grid-cols-2">
            <div>
              <div className="text-[10px] font-bold tracking-wider text-[#64748b] uppercase">
                Internal Links ({section.internalLinks.length > 0 ? section.internalLinks.length : "N/A"})
              </div>
              {section.internalLinks.length === 0 ? (
                <p className="mt-1 text-[#94a3b8]">N/A</p>
              ) : (
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {section.internalLinks.slice(0, 8).map((link, idx) => (
                    <span
                      key={`${link.href}-${idx}`}
                      className="inline-flex items-center gap-1 rounded border border-[#e2e8f0] bg-[#f8fafc] px-2 py-0.5 text-[11px]"
                    >
                      <span className="font-medium text-[#0b2545]">{link.label}</span>
                      <span className="font-mono text-[10px] text-[#1d4ed8]">{link.href}</span>
                    </span>
                  ))}
                  {section.internalLinks.length > 8 ? (
                    <span className="text-[11px] font-semibold text-[#1d4ed8]">
                      +{section.internalLinks.length - 8} more
                    </span>
                  ) : null}
                </div>
              )}
            </div>

            <div>
              <div className="text-[10px] font-bold tracking-wider text-[#64748b] uppercase">
                External Links ({section.externalLinks.length > 0 ? section.externalLinks.length : "N/A"})
              </div>
              {section.externalLinks.length === 0 ? (
                <p className="mt-1 text-[#94a3b8]">N/A</p>
              ) : (
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {section.externalLinks.slice(0, 8).map((link, idx) => (
                    <span
                      key={`${link.href}-${idx}`}
                      className="inline-flex items-center gap-1 rounded border border-[#e2e8f0] bg-[#f8fafc] px-2 py-0.5 text-[11px]"
                    >
                      <span className="font-medium text-[#0b2545]">{link.label}</span>
                      <span className="font-mono text-[10px] text-[#b45309]">{link.href}</span>
                    </span>
                  ))}
                  {section.externalLinks.length > 8 ? (
                    <span className="text-[11px] font-semibold text-[#b45309]">
                      +{section.externalLinks.length - 8} more
                    </span>
                  ) : null}
                </div>
              )}
            </div>
          </div>

          {/* Images & Alt Text */}
          <div className="py-3">
            <div className="text-[10px] font-bold tracking-wider text-[#64748b] uppercase">
              Images &amp; Alt Text ({section.images.length > 0 ? section.images.length : "N/A"})
            </div>
            {section.images.length === 0 ? (
              <p className="mt-1 text-[#94a3b8]">N/A</p>
            ) : (
              <ul className="mt-1.5 space-y-1">
                {section.images.slice(0, 5).map((img, idx) => (
                  <li key={`${img.src}-${idx}`} className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] text-[#1d4ed8]">{img.src}</span>
                    <span className="text-[#475569]">
                      — {img.alt ? `"${img.alt}"` : "Missing alt"}
                    </span>
                    {img.priority ? (
                      <span className="rounded bg-[#eff6ff] px-1.5 py-0.5 text-[10px] font-semibold text-[#1d4ed8]">
                        Priority
                      </span>
                    ) : null}
                  </li>
                ))}
                {section.images.length > 5 ? (
                  <li className="text-[11px] font-semibold text-[#1d4ed8]">
                    +{section.images.length - 5} more images
                  </li>
                ) : null}
              </ul>
            )}
          </div>

          {/* Keywords & Missing Elements */}
          <div className="grid gap-4 py-3 md:grid-cols-2">
            <div>
              <div className="text-[10px] font-bold tracking-wider text-[#64748b] uppercase">
                Target Keywords &amp; Content
              </div>
              <p className="mt-1 text-[#334155]">{section.contentSummary}</p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {section.targetKeywords.map((kw) => (
                  <span
                    key={kw}
                    className="rounded border border-[#e2e8f0] bg-[#f8fafc] px-2 py-0.5 text-[10px] font-medium text-[#0b2545]"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <div className="text-[10px] font-bold tracking-wider text-[#64748b] uppercase">
                Missing SEO Elements / Issues
              </div>
              {section.seoImportance === "N/A" ? (
                <p className="mt-1 text-[#64748b]">N/A — Non-SEO section.</p>
              ) : section.missingElements.length === 0 ? (
                <p className="mt-1 font-medium text-[#15803d]">
                  None — All checked SEO elements present.
                </p>
              ) : (
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[#b45309]">
                  {section.missingElements.map((issue) => (
                    <li key={issue}>{issue}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
