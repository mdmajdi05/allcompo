"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import { BRAND_SECTORS } from "@/data";
import type { BrandWithCount } from "@/data/catalog-feed";

interface BrandsDirectoryClientProps {
  brands: BrandWithCount[];
}

export function BrandsDirectoryClient({ brands }: BrandsDirectoryClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialSector = searchParams.get("sector");
  const validInitialSector =
    initialSector && BRAND_SECTORS.includes(initialSector) ? initialSector : "All Brands";

  const [activeSector, setActiveSector] = useState<string>(validInitialSector);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredBrands = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return brands.filter((brand) => {
      if (activeSector !== "All Brands" && brand.sector !== activeSector) {
        return false;
      }
      if (!q) return true;
      return (
        brand.name.toLowerCase().includes(q) ||
        brand.description.toLowerCase().includes(q) ||
        brand.sector.toLowerCase().includes(q) ||
        brand.productLines.some((line) => line.toLowerCase().includes(q))
      );
    });
  }, [brands, activeSector, searchQuery]);

  const groupedBySector = useMemo(() => {
    const map = new Map<string, BrandWithCount[]>();
    for (const brand of filteredBrands) {
      const list = map.get(brand.sector) ?? [];
      list.push(brand);
      map.set(brand.sector, list);
    }
    return Array.from(map.entries());
  }, [filteredBrands]);

  return (
    <>
      {/* Light-First Hero */}
      <section className="border-b border-[#dbeafe] bg-gradient-to-b from-[#eaf2ff] via-[#f6f9ff] to-white text-[#0f172a]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 py-12 sm:px-6 lg:flex-row lg:items-end lg:px-8 lg:py-16">
          <div className="max-w-2xl">
            <nav aria-label="Breadcrumb" className="text-[11px] text-[#64748b]">
              <Link href="/" className="font-medium text-[#1d4ed8] hover:underline">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="font-semibold text-[#0f172a]">Brands</span>
            </nav>

            <h1 className="mt-4 text-3xl font-bold leading-[1.15] tracking-tight text-[#0f172a] sm:text-4xl">
              Supported Industrial OEM Brands
            </h1>
            <p className="mt-3 text-sm leading-6 text-[#475569]">
              Leading industrial OEM manufacturers covering turbines, rotating equipment,
              automation, instrumentation, and flow control — available through our catalogued
              inventory and on-demand OEM sourcing.
            </p>
          </div>

          <div className="w-full lg:max-w-sm">
            <label htmlFor="brand-search" className="sr-only">
              Search brands or product lines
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
                id="brand-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search brand or product line..."
                className="h-11 w-full rounded-xl border border-[#cbd5e1] bg-white pr-4 pl-10 text-xs text-[#0f172a] shadow-xs placeholder:text-[#64748b] focus:border-[#1d4ed8] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar + Sector Directory */}
      <section className="bg-[#f4f7fb] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#e2e8f0] pb-5">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter brands by sector">
              {BRAND_SECTORS.map((sector) => {
                const isActive = activeSector === sector;
                return (
                  <button
                    key={sector}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveSector(sector)}
                    className={`rounded-lg px-3.5 py-2 text-[11px] font-semibold transition-all ${
                      isActive
                        ? "bg-[#1d4ed8] text-white shadow-xs"
                        : "border border-[#cbd5e1] bg-white text-[#475569] hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
                    }`}
                  >
                    {sector}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                aria-label="Jump to brand"
                defaultValue=""
                onChange={(e) => {
                  const selected = brands.find((b) => b.name === e.target.value);
                  if (!selected) return;
                  router.push(`/brands/${selected.slug}`);
                }}
                className="h-9 rounded-lg border border-[#cbd5e1] bg-white px-3 text-xs text-[#0f172a] focus:border-[#1d4ed8] focus:outline-none"
              >
                <option value="">Jump to Brand...</option>
                {brands.map((brand) => (
                  <option key={brand.id} value={brand.name}>
                    {brand.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredBrands.length === 0 ? (
            <div className="mt-8 rounded-xl border border-[#e2e8f0] bg-white p-10 text-center shadow-xs">
              <p className="text-sm font-semibold text-[#0f172a]">
                No matching brands found for &ldquo;{searchQuery}&rdquo;.
              </p>
              <p className="mt-1.5 text-xs text-[#475569]">
                Our procurement desk sources across 4,000+ manufacturers—send your MPN directly or
                search the full product catalogue.
              </p>
              <div className="mt-5 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setActiveSector("All Brands");
                    setSearchQuery("");
                  }}
                  className="rounded-lg border border-[#cbd5e1] bg-white px-4 py-2 text-xs font-semibold text-[#0f172a]"
                >
                  Reset Filters
                </button>
                <Link
                  href="/products"
                  className="rounded-lg bg-[#1d4ed8] px-4 py-2 text-xs font-semibold text-white"
                >
                  Search Full Catalogue
                </Link>
              </div>
            </div>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {groupedBySector.map(([sectorName, sectorBrands]) => (
                <motion.section
                  key={sectorName}
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  className="rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-shadow hover:shadow-[0_14px_28px_-10px_rgba(29,78,216,0.14)]"
                >
                  <div className="flex items-center justify-between border-b-2 border-[#1d4ed8] pb-3">
                    <h2 className="text-sm font-semibold text-[#0f172a]">{sectorName}</h2>
                  </div>

                  <ul className="mt-3 divide-y divide-[#f1f5f9]">
                    {sectorBrands.map((brand) => {
                      const hasParts = brand.liveProductCount > 0;
                      const targetHref = `/brands/${brand.slug}`;
                      return (
                        <li key={brand.id}>
                          <Link
                            href={targetHref}
                            className="group flex items-center justify-between gap-3 py-2.5 transition-colors hover:bg-[#f8fafc]"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <div className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded border border-[#e2e8f0] bg-white p-1">
                                <Image
                                  src={brand.logo}
                                  alt={`${brand.name} logo`}
                                  width={28}
                                  height={28}
                                  className="h-full w-full object-contain"
                                />
                              </div>
                              <div className="min-w-0">
                                <span className="block truncate text-xs font-semibold text-[#0f172a] group-hover:text-[#1d4ed8]">
                                  {brand.name}
                                </span>
                                <span className="block truncate text-[10px] text-[#64748b]">
                                  {brand.productLines.slice(0, 2).join(" · ")}
                                </span>
                              </div>
                            </div>

                            {hasParts ? (
                              <span className="shrink-0 rounded-md bg-[#eff6ff] px-2 py-0.5 text-[11px] font-semibold text-[#1d4ed8]">
                                View Spares →
                              </span>
                            ) : (
                              <span className="shrink-0 text-[10px] font-medium text-[#64748b]">
                                Quote on RFQ →
                              </span>
                            )}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </motion.section>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Brand Verification Assurance */}
      <section className="border-t border-[#e2e8f0] bg-white py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-6">
            <span className="font-mono text-[11px] font-semibold tracking-widest text-[#1d4ed8]">
              01
            </span>
            <h3 className="mt-3 text-sm font-semibold text-[#0f172a]">Traceable OEM Provenance</h3>
            <p className="mt-2 text-xs leading-6 text-[#475569]">
              Every brand-specific order is sourced through audited distribution channels with serial
              and batch documentation intact.
            </p>
          </div>
          <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-6">
            <span className="font-mono text-[11px] font-semibold tracking-widest text-[#1d4ed8]">
              02
            </span>
            <h3 className="mt-3 text-sm font-semibold text-[#0f172a]">
              Obsolete &amp; Legacy Replacement
            </h3>
            <p className="mt-2 text-xs leading-6 text-[#475569]">
              Need discontinued PLCs, relays, or mechanical seals? Our desk identifies direct
              successor MPNs or vetted equivalents.
            </p>
          </div>
          <div className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-6">
            <span className="font-mono text-[11px] font-semibold tracking-widest text-[#1d4ed8]">
              03
            </span>
            <h3 className="mt-3 text-sm font-semibold text-[#0f172a]">
              Multi-Brand BOM Consolidation
            </h3>
            <p className="mt-2 text-xs leading-6 text-[#475569]">
              Combine GE, Siemens, ABB, Swagelok, and Honeywell line items onto one consolidated
              commercial quotation and export shipment.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-[#dbeafe] bg-[#eaf2ff] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#0f172a] sm:text-2xl">
              Looking for a Manufacturer Not Listed Above?
            </h2>
            <p className="mt-1.5 text-xs text-[#475569]">
              Send your manufacturer name and part numbers to our global sourcing desk.
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 rounded-lg bg-[#1d4ed8] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase shadow-sm transition-colors hover:bg-[#1e40af]"
          >
            Request Brand Quote →
          </Link>
        </div>
      </section>
    </>
  );
}
