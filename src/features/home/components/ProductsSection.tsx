"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/common";
import { FEATURED_PRODUCTS } from "@/data";
import { buildQuoteMailtoHref } from "@/lib";

export function ProductsSection() {
  return (
    <section id="products" className="bg-[#f4f7fb] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#bfdbfe] bg-white px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-[#1d4ed8] uppercase">
              Featured Hardware
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0b2545] sm:text-4xl">
              Verified OEM Components
            </h2>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#0b2545] ring-1 ring-[#cbd5e1] shadow-xs transition-all hover:text-[#1d4ed8] hover:ring-[#1d4ed8]"
          >
            <span>Browse All Parts</span>
            <span aria-hidden="true">→</span>
          </Link>
        </Reveal>

        {/* 4 Clean Featured Component Cards */}
        <StaggerGrid className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_PRODUCTS.map((product) => (
            <StaggerItem key={product.id}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-[0_8px_24px_-12px_rgba(11,37,69,0.1)] transition-all hover:border-[#3b82f6]/60 hover:shadow-[0_20px_40px_-15px_rgba(29,78,216,0.2)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#e2e8f0] bg-[#f8fafc]">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <span className="absolute top-3 left-3 rounded-md border border-[#e2e8f0] bg-white/95 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0b2545] shadow-xs backdrop-blur-xs">
                    {product.sku}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <span className="inline-block w-fit rounded-md bg-[#eff6ff] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#1d4ed8] uppercase">
                    {product.category}
                  </span>

                  <h3 className="mt-2.5 text-base font-bold leading-snug text-[#0b2545] transition-colors group-hover:text-[#1d4ed8]">
                    {product.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[13px] leading-6 text-[#475569]">
                    {product.specSummary}
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center justify-center rounded-xl border border-[#cbd5e1] bg-white py-2.5 text-xs font-bold text-[#0b2545] transition-colors hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
                    >
                      View Specs
                    </Link>
                    <a
                      href={buildQuoteMailtoHref({
                        mpn: product.sku,
                        title: product.title,
                        category: product.category,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-xl bg-[#0b2545] py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#1d4ed8]"
                    >
                      Get Quote
                    </a>
                  </div>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
