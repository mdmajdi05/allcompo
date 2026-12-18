"use client";

import { motion } from "motion/react";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/common";
import { HOW_IT_WORKS_STEPS } from "@/data";

function StepBadgeIcon({ index }: { index: number }) {
  if (index === 0) {
    return (
      <svg className="h-4 w-4 text-[#7dd3fc]" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h4M7 4h7l5 5v11a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg className="h-4 w-4 text-[#7dd3fc]" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="3" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
      </svg>
    );
  }
  if (index === 2) {
    return (
      <svg className="h-4 w-4 text-[#7dd3fc]" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m-6 4h6m-6 4h3M6 3h12a1 1 0 0 1 1 1v16l-3-2-3 2-3-2-3 2V4a1 1 0 0 1 1-1Z" />
      </svg>
    );
  }
  return (
    <svg className="h-4 w-4 text-[#7dd3fc]" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3 5 6v6c0 4.5 3 8.4 7 9.5 4-1.1 7-5 7-9.5V6l-7-3Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m9.5 12 1.8 1.8 3.4-3.6" />
    </svg>
  );
}

function StepMiniWidget({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="w-24 rounded-xl border border-white/15 bg-[#071a33]/90 px-2.5 py-2 backdrop-blur-xs">
        <div className="flex items-center justify-between text-[9px] font-bold tracking-wider text-[#bfdbfe]">
          <span>BOM</span>
          <span className="text-[#38bdf8]">✓</span>
        </div>
        <div className="mt-1.5 space-y-1">
          <div className="h-1 w-full rounded bg-[#1d4ed8]/60" />
          <div className="h-1 w-3/4 rounded bg-[#38bdf8]/60" />
        </div>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="w-22 rounded-xl border border-white/15 bg-[#071a33]/90 px-2.5 py-2 backdrop-blur-xs">
        <div className="flex items-center gap-1.5 text-[10px] font-bold text-white">
          <svg className="h-3.5 w-3.5 text-[#38bdf8]" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
          </svg>
          <span>24h SLA</span>
        </div>
        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#1e3a5f]">
          <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#2563eb] to-[#38bdf8]" />
        </div>
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className="w-24 rounded-xl border border-white/15 bg-[#071a33]/90 px-2.5 py-2 backdrop-blur-xs">
        <div className="text-[9px] font-bold tracking-wider text-[#bfdbfe]">PROFORMA</div>
        <div className="mt-1.5 space-y-1">
          <div className="h-1 w-full rounded bg-[#2563eb]/60" />
          <div className="h-1 w-2/3 rounded bg-[#38bdf8]" />
        </div>
      </div>
    );
  }
  return (
    <div className="w-24 rounded-xl border border-white/15 bg-[#071a33]/90 px-2.5 py-2 backdrop-blur-xs">
      <div className="flex items-center justify-between text-[#38bdf8]">
        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3 5 6v6c0 4.5 3 8.4 7 9.5 4-1.1 7-5 7-9.5V6l-7-3Z" />
        </svg>
        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.5 12 4 3 8.5v7L12 20l9-4.5v-7ZM3 8.5 12 13l9-4.5M12 13v7" />
        </svg>
        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.7} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 7h11v8H3V7Zm11 2h4l3 3v3h-7V9Zm-8 8a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm11 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
        </svg>
      </div>
      <div className="mt-1.5 h-1.5 w-full rounded-full bg-gradient-to-r from-[#10b981] to-[#38bdf8]" />
    </div>
  );
}

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-[#0b2545] bg-gradient-to-br from-[#071a33] via-[#0b2545] to-[#123768] py-20 text-white lg:py-24"
    >
      <div aria-hidden="true" className="bg-navy-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.16),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/30 bg-[#38bdf8]/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] text-[#7dd3fc] uppercase">
              Procurement Workflow
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Four-Step Quotation Process
            </h2>
          </div>
          <p className="max-w-md text-xs leading-6 text-[#cbd5e1] sm:text-sm">
            Structured engineering verification from initial part inquiry to traceable export
            dispatch.
          </p>
        </Reveal>

        <div className="relative mt-12">
          {/* Desktop connecting illuminated pipeline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-12 right-20 left-20 z-0 hidden h-[2px] bg-gradient-to-r from-[#38bdf8]/20 via-[#38bdf8]/80 to-[#38bdf8]/20 lg:block"
          />

          <StaggerGrid className="relative z-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((item, idx) => (
              <StaggerItem key={item.step}>
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0d2a50]/90 p-6 shadow-xl backdrop-blur-sm transition-all hover:border-[#38bdf8]/70 hover:bg-[#10325e]"
                >
                  {/* Top luminous highlight edge on hover */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#38bdf8] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {idx < HOW_IT_WORKS_STEPS.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="absolute top-[43px] -right-[14px] z-20 hidden h-3 w-3 rounded-full border-2 border-[#0b2545] bg-[#38bdf8] shadow-[0_0_12px_rgba(56,189,248,0.95)] lg:block"
                    />
                  ) : null}

                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#38bdf8]/35 bg-[#38bdf8]/15 px-3 py-1.5 text-[11px] font-bold tracking-[0.14em] text-[#bae6fd] uppercase">
                      <StepBadgeIcon index={idx} />
                      <span>{item.step}</span>
                    </span>

                    <StepMiniWidget index={idx} />
                  </div>

                  <h3 className="mt-6 text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-2.5 text-[13px] leading-6 text-[#cbd5e1]">{item.description}</p>
                </motion.article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
