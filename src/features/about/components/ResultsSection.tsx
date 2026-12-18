"use client";

import { motion } from "motion/react";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/common";
import { ABOUT_RESULTS } from "@/data";

export function ResultsSection() {
  return (
    <section
      id="results"
      className="relative overflow-hidden bg-gradient-to-br from-[#0b2545] via-[#10325e] to-[#163f75] py-16 text-white lg:py-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(56,189,248,0.16),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#60a5fa] uppercase">
              Results
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Measurable Procurement Outcomes
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-5 text-[#cbd5e1]">
            Performance metrics driven by engineering validation prior to purchase order release.
          </p>
        </Reveal>

        <StaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_RESULTS.map((metric) => (
            <StaggerItem key={metric.id}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="flex h-full flex-col rounded-xl border border-[#244e85] bg-[#0f2c52]/90 p-6 transition-colors hover:border-[#60a5fa]"
              >
                <div className="text-3xl font-bold tracking-tight text-[#60a5fa]">
                  {metric.value}
                </div>
                <h3 className="mt-3 text-sm font-semibold text-white">{metric.label}</h3>
                <p className="mt-2 text-xs leading-6 text-[#cbd5e1]">{metric.detail}</p>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
