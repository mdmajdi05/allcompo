"use client";

import { motion } from "motion/react";
import { Reveal } from "@/components/common";
import { buildQuoteMailtoHref } from "@/lib";

export function SendUsBoxSection() {
  return (
    <section id="send-us" className="bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-[#1d4ed8]/25 bg-[#0b2545] bg-gradient-to-r from-[#071a33] via-[#0e3262] to-[#1d4ed8] px-8 py-12 text-white shadow-[0_24px_60px_-15px_rgba(11,37,69,0.28)] sm:px-14 sm:py-14">
            <div aria-hidden="true" className="bg-navy-grid pointer-events-none absolute inset-0" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(56,189,248,0.28),transparent_58%)]"
            />

            {/* Decorative concentric blueprint rings */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -bottom-16 h-72 w-72 text-[#93c5fd]/20"
              fill="none"
              viewBox="0 0 240 240"
            >
              <circle cx="120" cy="120" r="64" stroke="currentColor" strokeWidth="1" />
              <circle cx="120" cy="120" r="96" stroke="currentColor" strokeWidth="1" />
              <circle cx="120" cy="120" r="118" stroke="currentColor" strokeWidth="1" />
            </svg>

            <div className="relative flex flex-col justify-between gap-9 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] text-[#bae6fd] uppercase backdrop-blur-xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
                  <span>Send Us Your Requirement</span>
                </div>

                <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
                  Need a Turbine or Industrial Part? Let&apos;s Quote It.
                </h2>

                <p className="mt-3.5 text-sm leading-7 text-[#dbeafe]">
                  Share your OEM part number, engineering drawing, or turbine frame and stage. Our
                  sourcing desk responds rapidly with availability, condition, traceability docs, and
                  lead time.
                </p>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-4 lg:items-end">
                <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
                  <a
                    href={buildQuoteMailtoHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 rounded-xl bg-white px-7 py-3.5 text-xs font-extrabold tracking-wider text-[#0b2545] uppercase shadow-lg transition hover:bg-[#eff6ff]"
                  >
                    <span>Request a Quote</span>
                    <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                      →
                    </span>
                  </a>
                </motion.div>

                <div className="flex flex-col gap-1.5 text-xs text-[#dbeafe] lg:items-end">
                  <a
                    href={buildQuoteMailtoHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-medium transition-colors hover:text-white"
                  >
                    <svg
                      className="h-4 w-4 text-[#7dd3fc]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.75}
                      viewBox="0 0 24 24"
                    >
                      <rect width="20" height="16" x="2" y="4" rx="2" />
                      <path d="m2 7 10 6 10-6" />
                    </svg>
                    <span>quotes@allcompo.com</span>
                  </a>

                  <div className="inline-flex items-center gap-2 text-[11px] text-[#bfdbfe]">
                    <svg
                      className="h-4 w-4 text-[#7dd3fc]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.75}
                      viewBox="0 0 24 24"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
                    </svg>
                    <span>Fast Technical RFQ Response · Worldwide Dispatch</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
