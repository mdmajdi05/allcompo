"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/common";
import type { BrandWithCount } from "@/data/catalog-feed";

interface BrandsSectionProps {
  brands: BrandWithCount[];
}

export function BrandsSection({ brands }: BrandsSectionProps) {
  const featuredBrands = [...brands]
    .filter((b) => b.liveProductCount > 0)
    .sort((a, b) => b.liveProductCount - a.liveProductCount)
    .slice(0, 8);

  const marqueeBrands = brands.filter((b) => b.slug !== "various").slice(0, 18);

  return (
    <section id="brands" className="border-y border-[#e2e8f0] bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#bfdbfe] bg-[#eff6ff] px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-[#1d4ed8] uppercase">
              Trusted OEM Network
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0b2545] sm:text-4xl">
              Supported Global Manufacturers
            </h2>
          </div>

          <Link
            href="/brands"
            className="inline-flex items-center gap-2 rounded-xl border border-[#cbd5e1] bg-white px-4 py-2 text-xs font-bold text-[#0b2545] shadow-xs transition-all hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
          >
            <span>Explore All Brands</span>
            <span aria-hidden="true">→</span>
          </Link>
        </Reveal>

        {/* Smooth Interactive OEM Marquee Strip */}
        <div className="relative mt-9 overflow-hidden rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] py-3.5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#f8fafc] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#f8fafc] to-transparent"
          />

          <div className="animate-marquee flex w-max items-center gap-4 px-4">
            {[0, 1].map((dupIndex) =>
              marqueeBrands.map((brand) => (
                <Link
                  key={`${dupIndex}-${brand.id}`}
                  href={`/brands/${brand.slug}`}
                  className="group flex shrink-0 items-center gap-2.5 rounded-xl border border-[#e2e8f0] bg-white px-4 py-2 shadow-2xs transition hover:border-[#2563eb] hover:shadow-sm"
                >
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    width={22}
                    height={22}
                    className="h-5 w-5 object-contain grayscale transition group-hover:grayscale-0"
                  />
                  <span className="text-xs font-semibold text-[#334155] group-hover:text-[#1d4ed8]">
                    {brand.name}
                  </span>
                </Link>
              ))
            )}
          </div>
        </div>

        {/* Top 8 Leading OEM Cards */}
        <StaggerGrid className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredBrands.map((brand) => (
            <StaggerItem key={brand.id}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
              >
                <Link
                  href={`/brands/${brand.slug}`}
                  className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-4 shadow-xs transition-all hover:border-[#3b82f6]/60 hover:bg-white hover:shadow-[0_14px_30px_-14px_rgba(29,78,216,0.22)]"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#e2e8f0] bg-white p-2 shadow-2xs">
                    <Image
                      src={brand.logo}
                      alt={`${brand.name} logo`}
                      width={42}
                      height={42}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-bold text-[#0b2545] group-hover:text-[#1d4ed8]">
                      {brand.name}
                    </h3>
                    <p className="mt-0.5 truncate text-[11px] font-medium text-[#64748b]">
                      {brand.sector}
                    </p>
                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <span className="rounded-md bg-[#eff6ff] px-2 py-0.5 text-[11px] font-bold text-[#1d4ed8]">
                        OEM Spares
                      </span>
                      <span className="text-[11px] font-semibold text-[#1d4ed8] opacity-0 transition-opacity group-hover:opacity-100">
                        View →
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
