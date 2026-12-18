"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "motion/react";
import { BRAND_DIRECTORY, CATALOG_CATEGORIES, SEARCH_FILTER_TABS } from "@/data";
import { buildQuoteMailtoHref } from "@/lib";

const EASE = [0.22, 1, 0.36, 1] as const;

const QUICK_SEARCH_EXAMPLES = [
  { label: "6ES7214-1AG40-0XB0", tab: "Part Number" },
  { label: "NAS596-16H", tab: "Part Number" },
  { label: "Siemens", tab: "OEM Brand" },
  { label: "Aviation & Turbine Parts", tab: "Category" },
] as const;

export function HeroSection() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>(SEARCH_FILTER_TABS[0] ?? "Part Number");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");

  function toSlug(value: string) {
    return value
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function handleSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = query.trim();
    const querySlug = toSlug(trimmed);

    if (activeTab === "Category") {
      if (category) {
        router.push(`/category/${category}`);
        return;
      }
      if (trimmed) {
        const matchedCat = CATALOG_CATEGORIES.find(
          (c) =>
            c.slug === querySlug ||
            c.title.toLowerCase() === trimmed.toLowerCase() ||
            c.title.toLowerCase().includes(trimmed.toLowerCase())
        );
        if (matchedCat) {
          router.push(`/category/${matchedCat.slug}`);
          return;
        }
        router.push("/404");
        return;
      }
    }

    if (activeTab === "OEM Brand" && trimmed) {
      const matchedBrand = BRAND_DIRECTORY.find(
        (b) =>
          b.slug === querySlug ||
          b.name.toLowerCase() === trimmed.toLowerCase() ||
          b.name.toLowerCase().includes(trimmed.toLowerCase())
      );
      if (matchedBrand) {
        router.push(`/brands/${matchedBrand.slug}`);
        return;
      }
      router.push("/404");
      return;
    }

    if (querySlug) {
      router.push(`/products/${querySlug}`);
      return;
    }

    if (category) {
      router.push(`/category/${category}`);
      return;
    }

    router.push("/products");
  }

  function applyQuickExample(example: (typeof QUICK_SEARCH_EXAMPLES)[number]) {
    setActiveTab(example.tab);
    setQuery(example.label);
  }

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#dbeafe] bg-gradient-to-b from-[#e8f0fe] via-[#f4f8ff] to-white pb-20 text-[#0f172a] lg:pb-24">
        {/* CAD Drafting Grid & Soft Layered Light Blooms */}
        <div aria-hidden="true" className="bg-cad-grid pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 right-0 h-[28rem] w-[28rem] rounded-full bg-[#3b82f6]/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-[#0ea5e9]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8 lg:pt-16">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Copy & Executive Metrics */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#bfdbfe] bg-white/90 px-4 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#1d4ed8] uppercase shadow-xs backdrop-blur-xs">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2563eb] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1d4ed8]" />
                </span>
                Global OEM &amp; NSN Supply Desk
              </div>

              <h1 className="mt-5 text-3xl font-extrabold leading-[1.1] tracking-tight text-[#0b2545] sm:text-5xl lg:text-[3.15rem]">
                Precision Industrial Components.{" "}
                <span className="bg-gradient-to-r from-[#1d4ed8] via-[#2563eb] to-[#0284c7] bg-clip-text text-transparent">
                  Reliable Global Sourcing.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-7 text-[#475569]">
                Verified OEM spares, rotating turbine assemblies, process valves, and automation
                switchgear—validated against your engineering specs before every quotation.
              </p>

              {/* CTA Row */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <a
                    href={buildQuoteMailtoHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-[#1d4ed8] to-[#2563eb] px-6 py-3.5 text-xs font-bold tracking-wider text-white uppercase shadow-lg shadow-blue-600/25 transition-all hover:from-[#1e40af] hover:to-[#1d4ed8]"
                  >
                    <span>Request Quotation</span>
                    <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                      →
                    </span>
                  </a>
                </motion.div>

                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#cbd5e1] bg-white px-6 py-3.5 text-xs font-bold tracking-wider text-[#0b2545] uppercase shadow-xs transition-all hover:border-[#1d4ed8] hover:bg-[#f8fbff] hover:text-[#1d4ed8]"
                  >
                    <span>Browse Catalog</span>
                  </Link>
                </motion.div>
              </div>

              {/* Architectural Capability Strip */}
              <div className="mt-10 grid grid-cols-3 divide-x divide-[#e2e8f0] rounded-2xl border border-[#dbeafe] bg-white/95 p-4 shadow-[0_10px_30px_-14px_rgba(11,37,69,0.12)] backdrop-blur-sm">
                <div className="px-2 sm:px-4">
                  <div className="text-xs font-extrabold tracking-tight text-[#0b2545] sm:text-sm">
                    OEM &amp; NSN
                  </div>
                  <div className="mt-0.5 text-[11px] font-semibold text-[#64748b] uppercase">
                    Verified Supply
                  </div>
                </div>
                <div className="px-2 sm:px-4">
                  <div className="text-xs font-extrabold tracking-tight text-[#1d4ed8] sm:text-sm">
                    EN 10204 3.1
                  </div>
                  <div className="mt-0.5 text-[11px] font-semibold text-[#64748b] uppercase">
                    Full Traceability
                  </div>
                </div>
                <div className="px-2 sm:px-4">
                  <div className="text-xs font-extrabold tracking-tight text-[#0b2545] sm:text-sm">
                    4h–24h RFQ
                  </div>
                  <div className="mt-0.5 text-[11px] font-semibold text-[#64748b] uppercase">
                    Global Dispatch
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Framed Visual with Floating Telemetry Overlay */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
              className="relative lg:col-span-6"
            >
              {/* Soft decorative glow behind image card */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#1d4ed8]/15 via-[#38bdf8]/10 to-transparent blur-2xl"
              />

              <div className="relative rounded-3xl border border-[#dbeafe] bg-white p-3 shadow-[0_24px_60px_-15px_rgba(11,37,69,0.18)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#0b2545]">
                  <Image
                    src="/images/turbine-1.webp"
                    alt="Precision machined stainless steel industrial turbine impeller inside CNC workshop"
                    fill
                    priority
                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b2545]/55 via-transparent to-transparent"
                  />

                  {/* Top-Left ISO Tag */}
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2 rounded-lg border border-white/25 bg-[#0b2545]/85 px-3 py-1.5 text-[11px] font-semibold text-white shadow-md backdrop-blur-md">
                    <span className="h-2 w-2 rounded-full bg-[#38bdf8]" />
                    ISO 9001 Traceable Channels
                  </div>

                  {/* Bottom-Right Live SLA Card */}
                  <div className="absolute right-3.5 bottom-3.5 flex items-center gap-2.5 rounded-xl border border-white/70 bg-white/95 px-3.5 py-2 shadow-lg backdrop-blur-md">
                    <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#ecfdf5] text-[#059669]">
                      <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
                      </svg>
                    </span>
                    <div>
                      <div className="text-[11px] font-bold text-[#0b2545]">4h–24h Quote Turnaround</div>
                      <div className="text-[10px] text-[#64748b]">EN 10204 3.1 &amp; CoC Verified</div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 px-3 pt-3.5 pb-1 text-xs">
                  <span className="font-semibold text-[#334155]">
                    Turbine &amp; Heavy Machinery Assemblies
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#1d4ed8]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#1d4ed8]" />
                    Worldwide Air &amp; Sea Dispatch
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Floating Elevated Discovery Command Dock */}
      <section className="relative z-20 -mt-12 pb-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
            className="rounded-2xl border border-[#bfdbfe] bg-white p-6 text-[#0f172a] shadow-[0_20px_50px_-15px_rgba(11,37,69,0.16)] sm:p-7"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-[#f1f5f9] pb-4 md:flex-row md:items-center">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] text-[#1d4ed8] ring-1 ring-[#bfdbfe]">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.85} viewBox="0 0 24 24">
                    <circle cx="11" cy="11" r="7" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="m20 20-3.5-3.5" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#0b2545]">Component Discovery</h2>
                  <p className="text-xs text-[#64748b]">
                    Search industrial SKUs by part number, OEM brand, or system category.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 rounded-xl bg-[#f1f5f9] p-1" role="tablist" aria-label="Search filter mode">
                {SEARCH_FILTER_TABS.map((tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab)}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-all ${isActive
                        ? "bg-[#1d4ed8] text-white shadow-xs"
                        : "text-[#475569] hover:text-[#0b2545]"
                        }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleSearch} className="mt-5 grid gap-3 md:grid-cols-12">
              <div className="md:col-span-6">
                <label htmlFor="component-search" className="sr-only">
                  Search by {activeTab}
                </label>
                <input
                  id="component-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Enter ${activeTab.toLowerCase()} (e.g. 6ES7214, NAS596-16H, Siemens)...`}
                  className="h-12 w-full rounded-xl border border-[#cbd5e1] bg-[#f8fafc] px-4 text-sm text-[#0f172a] placeholder:text-[#64748b] transition focus:border-[#1d4ed8] focus:bg-white focus:ring-2 focus:ring-[#1d4ed8]/20 focus:outline-none"
                />
              </div>

              <div className="md:col-span-3">
                <label htmlFor="category-filter" className="sr-only">
                  Select Category
                </label>
                <select
                  id="category-filter"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="h-12 w-full rounded-xl border border-[#cbd5e1] bg-[#f8fafc] px-3.5 text-sm text-[#0f172a] transition focus:border-[#1d4ed8] focus:bg-white focus:ring-2 focus:ring-[#1d4ed8]/20 focus:outline-none"
                >
                  <option value="">All Categories</option>
                  {CATALOG_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.slug}>
                      {cat.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-3">
                <button
                  type="submit"
                  className="h-12 w-full rounded-xl bg-gradient-to-r from-[#0b2545] to-[#1d4ed8] px-5 text-xs font-bold tracking-wider text-white uppercase shadow-md shadow-blue-900/15 transition-all hover:from-[#1d4ed8] hover:to-[#2563eb]"
                >
                  Search Catalog →
                </button>
              </div>
            </form>

            {/* Quick Clickable Sample Queries */}
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
              <span className="font-medium text-[#64748b]">Quick lookups:</span>
              {QUICK_SEARCH_EXAMPLES.map((example) => (
                <button
                  key={example.label}
                  type="button"
                  onClick={() => applyQuickExample(example)}
                  className="rounded-md border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-1 font-mono text-[11px] font-medium text-[#334155] transition hover:border-[#93c5fd] hover:bg-[#eff6ff] hover:text-[#1d4ed8]"
                >
                  {example.label}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
