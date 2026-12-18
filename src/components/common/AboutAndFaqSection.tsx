"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import type { FaqItem } from "@/types";
import { buildQuoteMailtoHref } from "@/lib";

export interface AboutHighlight {
  label: string;
  value: string;
}

interface AboutAndFaqSectionProps {
  aboutEyebrow?: string;
  aboutTitle: string;
  aboutParagraphs: string[];
  aboutHighlights: AboutHighlight[];
  faqEyebrow?: string;
  faqTitle: string;
  faqDescription: string;
  faqs: FaqItem[];
  ctaHref?: string;
  ctaLabel?: string;
}

/** Shared About summary and interactive AEO FAQ accordion for catalogue landing pages. */
export function AboutAndFaqSection({
  aboutEyebrow = "About AllCompo Sourcing",
  aboutTitle,
  aboutParagraphs,
  aboutHighlights,
  faqEyebrow = "Frequently Asked Questions",
  faqTitle,
  faqDescription,
  faqs,
  ctaHref = buildQuoteMailtoHref(),
  ctaLabel = "Request Quotation →",
}: AboutAndFaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  function toggleFaq(id: string) {
    setOpenId((curr) => (curr === id ? null : id));
  }

  return (
    <>
      {/* About Part */}
      <section className="border-t border-[#e2e8f0] bg-white py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#1d4ed8] uppercase">
              {aboutEyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0f172a] sm:text-3xl">
              {aboutTitle}
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-7 text-[#475569]">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              {ctaHref.startsWith("mailto:") || ctaHref.startsWith("http") ? (
                <a
                  href={ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-[#1d4ed8] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase shadow-sm transition-colors hover:bg-[#1e40af]"
                >
                  {ctaLabel}
                </a>
              ) : (
                <Link
                  href={ctaHref}
                  className="rounded-lg bg-[#1d4ed8] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase shadow-sm transition-colors hover:bg-[#1e40af]"
                >
                  {ctaLabel}
                </Link>
              )}
              <Link
                href="/about"
                className="text-xs font-semibold text-[#0f172a] transition-colors hover:text-[#1d4ed8]"
              >
                About Our Verification Process →
              </Link>
            </div>
          </div>

          <dl className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {aboutHighlights.map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.18 }}
                className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-5 shadow-xs transition-colors hover:border-[#2563eb]/40"
              >
                <dt className="text-[10px] font-semibold tracking-wider text-[#64748b] uppercase">
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-base font-semibold text-[#0f172a]">{item.value}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="border-t border-[#e2e8f0] bg-[#f4f7fb] py-14 lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-[#1d4ed8] uppercase">
              {faqEyebrow}
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#0f172a]">
              {faqTitle}
            </h2>
            <p className="mt-3 text-xs leading-6 text-[#475569]">{faqDescription}</p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1d4ed8] transition-colors hover:text-[#0f172a]"
            >
              Ask Engineering Desk →
            </Link>
          </div>

          <div className="space-y-3 lg:col-span-8">
            {faqs.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#e2e8f0] bg-white px-5 py-4 shadow-xs transition-colors hover:border-[#2563eb]/50"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(item.id)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-semibold text-[#0f172a]">{item.question}</span>
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-sm font-medium transition-colors ${
                        isOpen
                          ? "border-[#1d4ed8] bg-[#eff6ff] text-[#1d4ed8]"
                          : "border-[#e2e8f0] bg-[#f8fafc] text-[#475569]"
                      }`}
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>

                  <div
                    className={`grid transition-all duration-200 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                    aria-hidden={!isOpen}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-3 pr-8 text-xs leading-6 text-[#475569]">{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
