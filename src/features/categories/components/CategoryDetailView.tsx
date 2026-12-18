"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  IndexedProductsDisplay,
  ViewModeToggle,
  type ProductViewMode,
} from "@/components/common";
import type { UnifiedProductItem } from "@/data/catalog-feed";
import { AeoFaqBlock, getCategoryAeoFaqs } from "@/features/seo";

interface CategoryBrandLink {
  name: string;
  slug: string;
  count: number;
}

interface CategoryDetailViewProps {
  title: string;
  slug: string;
  description: string;
  image: string;
  products: UnifiedProductItem[];
  topBrands?: CategoryBrandLink[];
  totalProducts: number;
  page: number;
  totalPages: number;
}

export function CategoryDetailView({
  title,
  slug,
  description,
  image,
  products,
  topBrands = [],
  totalProducts,
  page,
  totalPages,
}: CategoryDetailViewProps) {
  const [viewMode, setViewMode] = useState<ProductViewMode>("cards");
  const categoryFaqs = getCategoryAeoFaqs(title, totalProducts);

  return (
    <>
      {/* Light-First Header */}
      <section className="border-b border-[#dbeafe] bg-gradient-to-b from-[#eaf2ff] via-[#f6f9ff] to-white text-[#0f172a]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-14">
          <div className="lg:col-span-8">
            <nav aria-label="Breadcrumb" className="text-[11px] text-[#64748b]">
              <Link href="/" className="font-medium text-[#1d4ed8] hover:underline">
                Home
              </Link>
              <span className="mx-2">/</span>
              <Link href="/categories" className="font-medium text-[#1d4ed8] hover:underline">
                Categories
              </Link>
              <span className="mx-2">/</span>
              <span className="font-semibold text-[#0f172a]">{title}</span>
            </nav>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#bfdbfe] bg-[#eff6ff] px-3 py-1 text-[10px] font-semibold tracking-wider text-[#1d4ed8] uppercase">
              <span>System Category</span>
            </div>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">
              {title}
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#475569]">{description}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href={`/contact?category=${slug}`}
                className="rounded-lg bg-[#1d4ed8] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase shadow-sm transition-colors hover:bg-[#1e40af]"
              >
                Request {title} Quote
              </Link>
              <Link
                href="/products"
                className="rounded-lg border border-[#cbd5e1] bg-white px-5 py-2.5 text-xs font-semibold tracking-wider text-[#0f172a] uppercase shadow-xs transition-colors hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
              >
                Full Catalogue
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white p-2 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.12)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#f1f5f9]">
                <Image
                  src={image}
                  alt={title}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unified Products in this Category */}
      <section className="bg-[#f4f7fb] py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#e2e8f0] bg-white px-5 py-4 shadow-xs sm:flex-row sm:items-center">
            <div>
              <h2 className="text-base font-semibold text-[#0f172a]">
                Products in {title}
              </h2>
              <p className="text-[11px] text-[#64748b]">
                Page {page} of {totalPages} · All parts supplied with formal technical quotation
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <ViewModeToggle viewMode={viewMode} onChange={setViewMode} />
              <Link
                href="/products"
                className="text-xs font-semibold text-[#1d4ed8] hover:text-[#0f172a]"
              >
                Open in Full Catalogue →
              </Link>
            </div>
          </div>

          <div className="mt-6">
            <IndexedProductsDisplay
              items={products}
              viewMode={viewMode}
              gridClassName="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            />
          </div>

          {totalPages > 1 ? (
            <div className="mt-6 flex items-center justify-between rounded-xl border border-[#e2e8f0] bg-white px-5 py-3.5 text-xs text-[#64748b] shadow-xs">
              <span>
                Page {page} of {totalPages}
              </span>
              <div className="flex gap-2">
                {page > 1 ? (
                  <Link
                    href={`/category/${slug}?page=${page - 1}`}
                    className="rounded-lg border border-[#cbd5e1] bg-white px-3 py-1.5 text-[11px] font-medium text-[#0f172a] hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
                  >
                    Previous
                  </Link>
                ) : null}
                {page < totalPages ? (
                  <Link
                    href={`/category/${slug}?page=${page + 1}`}
                    className="rounded-lg bg-[#1d4ed8] px-3 py-1.5 text-[11px] font-medium text-white hover:bg-[#1e40af]"
                  >
                    Next
                  </Link>
                ) : null}
              </div>
            </div>
          ) : null}

          {/* GEO Summary Strip & AEO Category Q&A */}
          <dl className="mt-10 grid gap-4 rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-xs sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-[10px] font-semibold tracking-wider text-[#64748b] uppercase">
                Indexed Components
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#0f172a]">
                Verified {title} Spares
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold tracking-wider text-[#64748b] uppercase">
                Quotation Turnaround
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#0f172a]">
                4h Single-SKU · 24–48h BOM
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold tracking-wider text-[#64748b] uppercase">
                Traceability &amp; QA
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#0f172a]">
                EN 10204 3.1 / CoC Ready
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold tracking-wider text-[#64748b] uppercase">
                Incoterms Supported
              </dt>
              <dd className="mt-1 text-sm font-semibold text-[#0f172a]">
                EXW · FOB · CIF · DDP
              </dd>
            </div>
          </dl>

          {topBrands.length > 0 ? (
            <div className="mt-8 rounded-xl border border-[#e2e8f0] bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xs font-semibold tracking-wider text-[#0f172a] uppercase">
                  OEM Brands Available in {title}
                </h2>
                <Link href="/brands" className="text-[11px] font-semibold text-[#1d4ed8] hover:underline">
                  All Brands →
                </Link>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {topBrands.map((brand) => (
                  <Link
                    key={brand.slug}
                    href={`/brands/${brand.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-1.5 text-xs font-medium text-[#0f172a] transition-colors hover:border-[#2563eb] hover:bg-[#eff6ff] hover:text-[#1d4ed8]"
                  >
                    <span>{brand.name}</span>
                    <span className="text-[10px] text-[#64748b]">({brand.count})</span>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}

          <AeoFaqBlock
            heading={`${title} Sourcing FAQs`}
            description={`Direct answers for procurement engineers sourcing ${title} on a formal quotation basis.`}
            faqs={categoryFaqs}
            ctaHref={`/contact?category=${slug}`}
            ctaLabel={`Request ${title} Quote →`}
          />
        </div>
      </section>
    </>
  );
}
