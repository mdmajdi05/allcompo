"use client";

import { motion } from "motion/react";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/common";
import { ABOUT_WHO_WE_ARE } from "@/data";

export function WhoWeAreSection() {
  return (
    <section id="who-we-are" className="border-b border-[#e2e8f0] bg-white py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl items-start gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <Reveal className="lg:col-span-5">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#1d4ed8] uppercase">
            {ABOUT_WHO_WE_ARE.eyebrow}
          </p>
          <h2 className="mt-2.5 text-2xl font-bold leading-snug tracking-tight text-[#0f172a] sm:text-3xl">
            {ABOUT_WHO_WE_ARE.heading}
          </h2>

          <div className="mt-5 space-y-4 text-sm leading-7 text-[#475569]">
            {ABOUT_WHO_WE_ARE.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#e2e8f0] pt-6">
            <div>
              <div className="text-lg font-bold tracking-tight text-[#1d4ed8] sm:text-xl">
                Verified OEMs
              </div>
              <div className="mt-1 text-xs font-medium text-[#64748b]">Global Manufacturers</div>
            </div>
            <div className="border-l border-[#e2e8f0] pl-6">
              <div className="text-lg font-bold tracking-tight text-[#1d4ed8] sm:text-xl">
                OEM &amp; NSN
              </div>
              <div className="mt-1 text-xs font-medium text-[#64748b]">Traceable Parts</div>
            </div>
          </div>
        </Reveal>

        <div className="relative lg:col-span-7">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 bottom-10 left-[35px] z-0 w-px bg-[#cbd5e1]"
          />

          <StaggerGrid className="relative z-10 space-y-4">
            {ABOUT_WHO_WE_ARE.highlights.map((item, idx) => (
              <StaggerItem key={item.title}>
                <motion.div
                  whileHover={{ y: -2 }}
                  className="flex items-start gap-4 rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-5 shadow-2xs transition-all hover:border-[#2563eb]/50 hover:bg-white hover:shadow-md"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#1d4ed8] font-mono text-xs font-semibold text-white">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-[#0f172a]">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-5 text-[#475569]">{item.description}</p>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
