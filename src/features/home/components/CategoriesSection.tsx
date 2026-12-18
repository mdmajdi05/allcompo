"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/common";
import type { ProductCategoryItem } from "@/types";

interface CategoriesSectionProps {
  categories: ProductCategoryItem[];
}

export function CategoriesSection({ categories }: CategoriesSectionProps) {
  const featured = categories.filter((c) => c.featured).slice(0, 4);
  const additional = categories.filter((c) => !c.featured);

  return (
    <section id="categories" className="bg-[#f4f7fb] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#bfdbfe] bg-white px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-[#1d4ed8] uppercase">
              Browse By System
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0b2545] sm:text-4xl">
              Product Categories
            </h2>
          </div>

          <Link
            href="/categories"
            className="inline-flex items-center gap-2 rounded-xl border border-[#cbd5e1] bg-white px-4 py-2 text-xs font-bold text-[#0b2545] shadow-xs transition-all hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
          >
            <span>View All Categories</span>
            <span aria-hidden="true">→</span>
          </Link>
        </Reveal>

        {/* 4 Featured Category Photo Cards */}
        <StaggerGrid className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((category) => (
            <StaggerItem key={category.id}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-[0_8px_24px_-12px_rgba(11,37,69,0.1)] transition-all hover:border-[#3b82f6]/60 hover:shadow-[0_20px_40px_-15px_rgba(29,78,216,0.2)]"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#0b2545]">
                  <Image
                    src={category.image}
                    alt={category.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b2545]/75 via-[#0b2545]/15 to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-base font-bold text-[#0b2545] transition-colors group-hover:text-[#1d4ed8]">
                    {category.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[13px] leading-6 text-[#475569]">
                    {category.description}
                  </p>
                  <Link
                    href={`/category/${category.slug}`}
                    className="mt-5 inline-flex items-center justify-between border-t border-[#f1f5f9] pt-3.5 text-xs font-bold text-[#1d4ed8] transition-colors group-hover:text-[#0b2545]"
                  >
                    <span>Explore Category</span>
                    <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* Additional Categories Bar */}
        <Reveal
          delay={0.08}
          className="mt-8 flex flex-col justify-between gap-5 rounded-2xl border border-[#e2e8f0] bg-white p-5 shadow-xs lg:flex-row lg:items-center"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-xs font-bold tracking-wider text-[#0b2545] uppercase">
              More Systems:
            </span>
            {additional.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-3.5 py-1.5 text-xs font-medium text-[#334155] transition-all hover:border-[#1d4ed8] hover:bg-[#eff6ff] hover:text-[#1d4ed8]"
              >
                {cat.title}
              </Link>
            ))}
          </div>

          <Link
            href="/categories"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0b2545] to-[#1d4ed8] px-6 py-3 text-xs font-bold tracking-wider text-white uppercase shadow-sm transition-all hover:from-[#1d4ed8] hover:to-[#2563eb]"
          >
            <span>Explore More Category</span>
            <span aria-hidden="true">→</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
