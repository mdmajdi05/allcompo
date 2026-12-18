"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/common";
import { ENGINEERING_SUPPORT_ITEMS } from "@/data";

export function EngineeringSupportSection() {
  return (
    <section
      id="engineering-support"
      className="relative overflow-hidden bg-[#0b2545] bg-gradient-to-br from-[#071a33] via-[#0b2545] to-[#123768] py-20 text-white lg:py-24"
    >
      <div aria-hidden="true" className="bg-navy-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#38bdf8]/12 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <Reveal className="lg:col-span-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/35 bg-[#38bdf8]/10 px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] text-[#7dd3fc] uppercase">
            Engineering Desk
          </span>

          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Application Engineers Behind Every Quote
          </h2>

          <p className="mt-4 text-[15px] leading-7 text-[#cbd5e1]">
            Our technical desk reviews frame designations, electrical ratings, and material
            certificates before any order enters fulfillment.
          </p>

          <div className="mt-8 flex flex-wrap gap-3.5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-6 py-3 text-xs font-bold tracking-wider text-white uppercase shadow-lg shadow-blue-900/30 transition hover:from-[#1d4ed8] hover:to-[#1e40af]"
            >
              <span>Contact Engineers</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-xs font-bold tracking-wider text-white uppercase backdrop-blur-xs transition hover:border-[#38bdf8] hover:bg-white/10"
            >
              <span>Technical Guides</span>
            </Link>
          </div>
        </Reveal>

        <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {ENGINEERING_SUPPORT_ITEMS.map((item) => (
            <StaggerItem key={item.code}>
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="group flex h-full flex-col rounded-2xl border border-white/15 bg-[#0d2a50]/90 p-6 shadow-lg backdrop-blur-sm transition-all hover:border-[#38bdf8]/70 hover:bg-[#113564]"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-md border border-[#38bdf8]/30 bg-[#38bdf8]/15 px-2.5 py-1 font-mono text-[10px] font-bold tracking-widest text-[#7dd3fc] uppercase">
                    {item.code}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[#38bdf8] opacity-60 transition group-hover:opacity-100" />
                </div>
                <h3 className="mt-4 text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-[13px] leading-6 text-[#cbd5e1]">{item.description}</p>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
