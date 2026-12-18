"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function AboutHeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#dbeafe] bg-gradient-to-b from-[#eaf2ff] via-[#f6f9ff] to-white text-[#0f172a]">
      {/* Subtle blueprint grid & sky glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#cbd5e138_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e138_1px,transparent_1px)] bg-[size:48px_48px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 -bottom-24 h-80 w-80 rounded-full bg-[#3b82f6]/12 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE }}
          className="lg:col-span-7"
        >
          <nav
            aria-label="Breadcrumb"
            className="inline-flex items-center rounded-full border border-[#bfdbfe] bg-[#eff6ff] px-3.5 py-1 text-[11px] text-[#475569]"
          >
            <Link href="/" className="font-medium text-[#1d4ed8] hover:underline">
              Home
            </Link>
            <span className="mx-2 text-[#94a3b8]">/</span>
            <span className="font-semibold text-[#0f172a]">About Us</span>
          </nav>

          <h1 className="mt-5 text-3xl font-bold leading-[1.14] tracking-tight text-[#0f172a] sm:text-4xl lg:text-[2.6rem]">
            Dependable Industrial Procurement Built on{" "}
            <span className="text-[#1d4ed8]">Technical Verification</span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#475569]">
            AllCompo supports plant operators, EPC contractors, and maintenance engineers with
            structured OEM spare parts sourcing and clear commercial quotations.
          </p>

          {/* 3 Verification Pill Badges */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#cbd5e1] bg-white px-3 py-1.5 text-[11px] font-medium text-[#334155] shadow-2xs">
              <svg className="h-3.5 w-3.5 text-[#1d4ed8]" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3 5 6v6c0 4.5 3 8.4 7 9.5 4-1.1 7-5 7-9.5V6l-7-3Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="m9.5 12 1.8 1.8 3.4-3.6" />
              </svg>
              <span>ISO 9001 Certified</span>
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#cbd5e1] bg-white px-3 py-1.5 text-[11px] font-medium text-[#334155] shadow-2xs">
              <svg className="h-3.5 w-3.5 text-[#1d4ed8]" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
              </svg>
              <span>24h Engineering Verification</span>
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#cbd5e1] bg-white px-3 py-1.5 text-[11px] font-medium text-[#334155] shadow-2xs">
              <svg className="h-3.5 w-3.5 text-[#1d4ed8]" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h16.8M3.6 15h16.8M12 3a13.5 13.5 0 0 0 0 18M12 3a13.5 13.5 0 0 1 0 18" />
              </svg>
              <span>Global Supply Network</span>
            </span>
          </div>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <Link
              href="/#how-it-works"
              className="rounded-lg bg-[#1d4ed8] px-5 py-2.5 text-xs font-semibold tracking-wide text-white shadow-sm transition-colors hover:bg-[#1e40af]"
            >
              Explore Our Process
            </Link>
            <Link
              href="#who-we-are"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0f172a] transition-colors hover:text-[#1d4ed8]"
            >
              <span>Learn More</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </motion.div>

        {/* Right Framed Image with QA Verified Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
          className="lg:col-span-5"
        >
          <div className="rounded-2xl border border-[#e2e8f0] bg-white p-2 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.14)]">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#f1f5f9]">
              <Image
                src="/images/turbine-3.webp"
                alt="Industrial quality control metrology lab with precision machined parts"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />

              {/* QA Verified Floating Badge */}
              <div className="absolute right-3 bottom-3 flex items-center gap-2.5 rounded-xl border border-[#e2e8f0] bg-white/95 px-3 py-2 shadow-md backdrop-blur-md">
                <div className="flex h-6 w-6 items-center justify-center rounded-md border border-[#bfdbfe] bg-[#eff6ff] text-[#1d4ed8]">
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3 5 6v6c0 4.5 3 8.4 7 9.5 4-1.1 7-5 7-9.5V6l-7-3Z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="m9.5 12 1.8 1.8 3.4-3.6" />
                  </svg>
                </div>
                <div>
                  <div className="text-[10px] font-bold tracking-wider text-[#0f172a] uppercase">
                    QA Verified
                  </div>
                  <div className="mt-0.5 flex items-center gap-1">
                    <span className="h-1 w-6 rounded bg-[#2563eb]" />
                    <span className="h-1 w-3 rounded bg-[#cbd5e1]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
