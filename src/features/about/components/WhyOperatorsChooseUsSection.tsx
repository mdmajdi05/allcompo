"use client";

import { motion } from "motion/react";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/common";
import { ABOUT_OPERATOR_ADVANTAGES } from "@/data";

export function WhyOperatorsChooseUsSection() {
  return (
    <section id="why-operators-choose-us" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#1d4ed8] uppercase">
              Why Operators Choose Us
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#0f172a] sm:text-3xl">
              Built for Plant Uptime and Zero Guesswork
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-5 text-[#475569]">
            Designed around the operational realities of maintenance engineers, turnaround planners,
            and procurement desks.
          </p>
        </Reveal>

        <StaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ABOUT_OPERATOR_ADVANTAGES.map((item) => (
            <StaggerItem key={item.id}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="flex h-full flex-col rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-6 shadow-2xs transition-all hover:border-[#2563eb]/50 hover:bg-white hover:shadow-[0_12px_26px_-10px_rgba(29,78,216,0.16)]"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#1d4ed8] text-white">
                    <svg
                      className="h-3.5 w-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
                    </svg>
                  </span>
                  <h3 className="text-sm font-semibold text-[#0f172a]">{item.title}</h3>
                </div>
                <p className="mt-3 text-xs leading-6 text-[#475569]">{item.description}</p>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
