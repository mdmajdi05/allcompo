"use client";

import { motion } from "motion/react";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/common";
import { ABOUT_STAND_FOR } from "@/data";

const PRINCIPLE_TAGS = [
  "TECHNICAL VALIDATION",
  "FULL TRACEABILITY",
  "GUARANTEED TIMELINE",
  "AUDIT-READY CERTIFICATION",
] as const;

function PrincipleIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg className="h-7 w-7 text-[#2563eb]/85" fill="none" stroke="currentColor" strokeWidth={1.4} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 5h12a2 2 0 0 1 2 2v12H6a2 2 0 0 1-2-2V5Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 9h6M8 13h4m6 4 1.5 1.5 2.5-2.5" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg className="h-7 w-7 text-[#2563eb]/85" fill="none" stroke="currentColor" strokeWidth={1.4} viewBox="0 0 24 24">
        <circle cx="12" cy="9" r="5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="m9.5 9 1.7 1.7 3.3-3.4M9 13.5 8 21l4-2 4 2-1-7.5" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg className="h-7 w-7 text-[#2563eb]/85" fill="none" stroke="currentColor" strokeWidth={1.4} viewBox="0 0 24 24">
        <circle cx="10" cy="10" r="6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 7v3l2 1.5M14 14h6v6h-6z" />
      </svg>
    );
  }
  return (
    <svg className="h-7 w-7 text-[#2563eb]/85" fill="none" stroke="currentColor" strokeWidth={1.4} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 3h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 11h6M9 15h3m3 2 1.2 1.2 2.3-2.4" />
    </svg>
  );
}

export function WhatWeStandForSection() {
  return (
    <section
      id="what-we-stand-for"
      className="border-b border-[#e2e8f0] bg-[#f4f7fb] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#1d4ed8] uppercase">
            What We Stand For
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-[#0f172a] sm:text-3xl">
            Core Principles Guiding Every Quotation
          </h2>
        </Reveal>

        <StaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_STAND_FOR.map((pillar, idx) => (
            <StaggerItem key={pillar.number}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[#e2e8f0] border-t-2 border-t-[#1d4ed8] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all hover:shadow-[0_14px_28px_-10px_rgba(29,78,216,0.16)]"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#0b2545] font-mono text-[11px] font-semibold text-white">
                      {pillar.number}
                    </span>
                    <PrincipleIcon index={idx} />
                  </div>

                  <h3 className="mt-4 text-sm font-semibold text-[#0f172a]">{pillar.title}</h3>
                  <p className="mt-2 text-xs leading-6 text-[#475569]">{pillar.description}</p>
                </div>

                <div className="mt-5 pt-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md border border-[#bfdbfe] bg-[#eff6ff] px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#1d4ed8] uppercase">
                    <span aria-hidden="true">✓</span>
                    <span>{PRINCIPLE_TAGS[idx] ?? "VERIFIED"}</span>
                  </span>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
