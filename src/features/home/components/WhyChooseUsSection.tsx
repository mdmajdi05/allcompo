"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/common";
import { WHY_CHOOSE_US_PILLARS } from "@/data";

function PillarIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M12 3 4 6.5v5.5c0 4.6 3.4 8.7 8 10 4.6-1.3 8-5.4 8-10V6.5L12 3Z" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3.5 2" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h10" />
      </svg>
    );
  }
  return (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h11v7H3v-7Zm11 2h4l3 2.5V17h-7v-5ZM7 17a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm10 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z" />
    </svg>
  );
}

const SLA_METRICS = [
  { value: "< 4 Hours", label: "Single-SKU Quote SLA" },
  { value: "100%", label: "Batch & Cert Traceability" },
  { value: "OEM & NSN", label: "Direct Channel Network" },
  { value: "Global", label: "AOG & Shutdown Freight" },
] as const;

export function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left Executive SLA Spotlight Card */}
          <Reveal className="lg:col-span-5">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-[#0b2545] bg-gradient-to-br from-[#071a33] via-[#0b2545] to-[#163d73] p-8 text-white shadow-xl">
              <div aria-hidden="true" className="bg-navy-grid pointer-events-none absolute inset-0" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-[#38bdf8]/20 blur-3xl"
              />

              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/35 bg-[#38bdf8]/15 px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-[#7dd3fc] uppercase">
                  Why Choose AllCompo
                </span>

                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white">
                  Structured Sourcing Built for Technical Teams
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#cbd5e1]">
                  Every quote passes technical validation—eliminating incorrect revisions,
                  unverified surplus risk, and costly turnaround delays on critical equipment.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-3.5">
                  {SLA_METRICS.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl border border-white/15 bg-white/5 p-3.5 backdrop-blur-xs"
                    >
                      <div className="text-lg font-extrabold text-[#7dd3fc]">{metric.value}</div>
                      <div className="mt-0.5 text-[11px] font-medium text-[#cbd5e1]">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative mt-8 border-t border-white/15 pt-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold tracking-wider text-[#0b2545] uppercase shadow-sm transition hover:bg-[#eff6ff]"
                >
                  <span>Start Technical RFQ</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Right 2x2 Interactive Pillar Cards */}
          <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {WHY_CHOOSE_US_PILLARS.map((pillar, idx) => (
              <StaggerItem key={pillar.number}>
                <motion.article
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-6 shadow-xs transition-all hover:border-[#3b82f6]/60 hover:bg-white hover:shadow-[0_18px_36px_-14px_rgba(29,78,216,0.2)]"
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1d4ed8] to-[#38bdf8] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#eff6ff] text-[#1d4ed8] ring-1 ring-[#bfdbfe] transition-colors group-hover:bg-[#1d4ed8] group-hover:text-white">
                      <PillarIcon index={idx} />
                    </div>
                    <span className="font-mono text-xs font-bold text-[#94a3b8]">
                      {pillar.number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-base font-bold text-[#0b2545]">{pillar.title}</h3>
                  <p className="mt-2.5 text-[13px] leading-6 text-[#475569]">
                    {pillar.description}
                  </p>
                </motion.article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
