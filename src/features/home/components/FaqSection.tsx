"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Reveal } from "@/components/common";
import { HOME_FAQS } from "@/data";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(HOME_FAQS[0]?.id ?? null);

  function toggleItem(id: string) {
    setOpenId((current) => (current === id ? null : id));
  }

  return (
    <section id="faq" className="border-t border-[#e2e8f0] bg-[#f4f7fb] py-20 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <Reveal className="lg:col-span-4">
          <div className="rounded-3xl border border-[#e2e8f0] bg-white p-7 shadow-xs lg:sticky lg:top-24">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#bfdbfe] bg-[#eff6ff] px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-[#1d4ed8] uppercase">
              Technical Support
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0b2545]">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#475569]">
              Answers to common questions about RFQ turnaround, OEM cross-referencing, quality
              certificates, and international shipping.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0b2545] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#1d4ed8]"
            >
              <span>Ask Engineering Desk</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08} className="space-y-3.5 lg:col-span-8">
          {HOME_FAQS.map((item, idx) => {
            const isOpen = openId === item.id;
            const num = String(idx + 1).padStart(2, "0");

            return (
              <div
                key={item.id}
                className={`rounded-2xl border bg-white px-6 py-5 shadow-2xs transition-all ${
                  isOpen
                    ? "border-[#3b82f6] ring-2 ring-[#1d4ed8]/10"
                    : "border-[#e2e8f0] hover:border-[#93c5fd]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isOpen ? "text-[#1d4ed8]" : "text-[#94a3b8]"
                      }`}
                    >
                      {num}
                    </span>
                    <span className="text-[15px] font-bold text-[#0b2545]">{item.question}</span>
                  </div>

                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border text-base font-medium transition-colors ${
                      isOpen
                        ? "border-[#1d4ed8] bg-[#1d4ed8] text-white"
                        : "border-[#e2e8f0] bg-[#f8fafc] text-[#475569]"
                    }`}
                  >
                    +
                  </motion.span>
                </button>

                {/* Keep answers in initial HTML DOM for AEO/GEO while smoothly collapsing visually */}
                <div
                  className={`grid transition-all duration-200 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                  aria-hidden={!isOpen}
                >
                  <div className="overflow-hidden">
                    <p className="pt-3.5 pl-7.5 text-sm leading-6 text-[#475569]">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
