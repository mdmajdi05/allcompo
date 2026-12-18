"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Reveal } from "@/components/common";

const QA_CHECKS = [
  "Dimensional & MPN Revision Match",
  "EN 10204 3.1 Mill Certs & CoC Verified",
  "Export Crating & Desiccant Packaging",
] as const;

export function AboutSection() {
  return (
    <section id="about" className="relative bg-white py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
        {/* Left Layered Image + Overlapping QA Card */}
        <Reveal className="relative lg:col-span-6">
          <div className="relative rounded-3xl border border-[#e2e8f0] bg-[#f8fafc] p-3 shadow-[0_18px_45px_-16px_rgba(11,37,69,0.14)]">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-[#0b2545]">
              <Image
                src="/images/turbine-2.webp"
                alt="Industrial quality control metrology lab with precision metal components and calipers"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b2545]/50 via-transparent to-transparent"
              />
            </div>

            {/* Overlapping Quality Assurance Summary Card */}
            <motion.div
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 300, damping: 24 }}
              className="relative z-10 mx-2 -mt-12 rounded-2xl border border-[#1e4372] bg-gradient-to-br from-[#0b2545] to-[#123664] p-5 text-white shadow-xl sm:mx-5"
            >
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <span className="text-[11px] font-bold tracking-[0.16em] text-[#7dd3fc] uppercase">
                  Pre-Dispatch QA Protocol
                </span>
                <span className="rounded-full bg-[#10b981]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#6ee7b7]">
                  100% Audited
                </span>
              </div>

              <ul className="mt-3.5 space-y-2">
                {QA_CHECKS.map((check) => (
                  <li key={check} className="flex items-center gap-2.5 text-xs text-[#e2e8f0]">
                    <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#2563eb] text-white">
                      <svg className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
                      </svg>
                    </span>
                    <span>{check}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </Reveal>

        {/* Right Editorial Copy & Value Cards */}
        <Reveal delay={0.08} className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#bfdbfe] bg-[#eff6ff] px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-[#1d4ed8] uppercase">
            About AllCompo
          </div>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0b2545] sm:text-4xl">
            Specification Clarity Before Every Single Order
          </h2>

          <p className="mt-4 text-[15px] leading-7 text-[#475569]">
            AllCompo supports industrial plants, EPC contractors, and maintenance teams across
            core industrial categories and verified OEM spare parts. Our engineering desk validates
            drawings, pressure ratings, and material certifications before any order enters
            fulfillment.
          </p>

          <div className="mt-7 grid gap-4 border-t border-[#e2e8f0] pt-7 sm:grid-cols-2">
            <motion.div
              whileHover={{ y: -3 }}
              className="group rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-5 transition-all hover:border-[#93c5fd] hover:bg-white hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eff6ff] text-[#1d4ed8] ring-1 ring-[#bfdbfe] transition-colors group-hover:bg-[#1d4ed8] group-hover:text-white">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 4.97-4.03 9-9 9s-9-4.03-9-9 4.03-9 9-9 9 4.03 9 9Z" />
                </svg>
              </div>
              <h3 className="mt-4 text-sm font-bold text-[#0b2545]">Traceable Materials</h3>
              <p className="mt-1.5 text-xs leading-5 text-[#475569]">
                EN 10204 3.1 mill test reports, RoHS declarations, and batch heat records retained.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -3 }}
              className="group rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-5 transition-all hover:border-[#93c5fd] hover:bg-white hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#eff6ff] text-[#1d4ed8] ring-1 ring-[#bfdbfe] transition-colors group-hover:bg-[#1d4ed8] group-hover:text-white">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.75} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h4M7 4h7l5 5v11a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" />
                </svg>
              </div>
              <h3 className="mt-4 text-sm font-bold text-[#0b2545]">Quotation-First Model</h3>
              <p className="mt-1.5 text-xs leading-5 text-[#475569]">
                Every RFQ is reviewed by application engineers for exact MPN fitment and lead time.
              </p>
            </motion.div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-xl bg-[#1d4ed8] px-6 py-3 text-xs font-bold tracking-wider text-white uppercase shadow-md shadow-blue-600/20 transition-all hover:bg-[#1e40af]"
            >
              <span>More About Us</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0b2545] transition-colors hover:text-[#1d4ed8]"
            >
              <span>Read Technical Guides</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
