"use client";

import { motion } from "motion/react";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/common";
import { TESTIMONIALS } from "@/data";

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="border-y border-[#dbeafe] bg-gradient-to-b from-[#f4f7fb] to-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#bfdbfe] bg-white px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-[#1d4ed8] uppercase">
              Client Proof
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0b2545] sm:text-4xl">
              Trusted by Plant &amp; Procurement Teams
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 rounded-xl border border-[#e2e8f0] bg-white px-4 py-2.5 shadow-2xs">
            <div className="flex items-center gap-0.5 text-[#2563eb]" aria-label="5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} className="h-3.5 w-3.5 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292Z" />
                </svg>
              ))}
            </div>
            <span className="text-xs font-bold text-[#0b2545]">Verified Industrial Buyers</span>
          </div>
        </Reveal>

        <StaggerGrid className="mt-10 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <StaggerItem key={item.id}>
              <motion.blockquote
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white p-7 shadow-[0_8px_24px_-12px_rgba(11,37,69,0.08)] transition-all hover:border-[#3b82f6]/60 hover:shadow-[0_20px_40px_-15px_rgba(29,78,216,0.18)]"
              >
                {/* Decorative top accent gradient */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1d4ed8] via-[#2563eb] to-[#38bdf8] opacity-75 transition-opacity group-hover:opacity-100"
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#bfdbfe] bg-[#eff6ff] px-3 py-1 text-[10px] font-bold tracking-wider text-[#1d4ed8] uppercase">
                      {item.sector}
                    </span>

                    <svg
                      aria-hidden="true"
                      className="h-7 w-7 text-[#dbeafe]"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M10 11H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v7c0 2.76-2.24 5-5 5v-2a3 3 0 0 0 3-3v-3Zm9 0h-4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v7c0 2.76-2.24 5-5 5v-2a3 3 0 0 0 3-3v-3Z" />
                    </svg>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-[#334155]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <footer className="mt-7 flex items-center gap-3.5 border-t border-[#f1f5f9] pt-5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0b2545] to-[#1d4ed8] text-xs font-bold text-white shadow-xs">
                    {getInitials(item.author)}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold text-[#0b2545]">
                      {item.author}
                    </div>
                    <div className="truncate text-xs text-[#64748b]">
                      {item.role} · {item.company}
                    </div>
                  </div>
                </footer>
              </motion.blockquote>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
