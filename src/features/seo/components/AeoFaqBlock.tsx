import Link from "next/link";
import type { FaqItem } from "@/types";

interface AeoFaqBlockProps {
  eyebrow?: string;
  heading: string;
  description?: string;
  faqs: FaqItem[];
  ctaHref?: string;
  ctaLabel?: string;
}

/** Renders SSR-indexed Q&A blocks structured for Answer Engine Optimization (AEO) and GEO retrieval. */
export function AeoFaqBlock({
  eyebrow = "Procurement Answers",
  heading,
  description,
  faqs,
  ctaHref = "/contact",
  ctaLabel = "Ask Engineering Desk →",
}: AeoFaqBlockProps) {
  if (faqs.length === 0) return null;

  return (
    <section className="mt-10 rounded-xl border border-[#e2e8f0] bg-white p-6 shadow-xs lg:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#f1f5f9] pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-[10px] font-semibold tracking-[0.16em] text-[#1d4ed8] uppercase">
            {eyebrow}
          </p>
          <h2 className="mt-1.5 text-lg font-semibold tracking-tight text-[#0f172a]">
            {heading}
          </h2>
          {description ? (
            <p className="mt-1 max-w-2xl text-xs leading-5 text-[#475569]">{description}</p>
          ) : null}
        </div>
        <Link
          href={ctaHref}
          className="shrink-0 text-xs font-semibold text-[#1d4ed8] transition-colors hover:text-[#0f172a]"
        >
          {ctaLabel}
        </Link>
      </div>

      <dl className="mt-6 grid gap-5 md:grid-cols-3">
        {faqs.map((faq) => (
          <div
            key={faq.id}
            className="rounded-lg border border-[#e2e8f0] bg-[#f8fafc] p-4 transition-colors hover:border-[#2563eb]/40"
          >
            <dt className="text-xs font-semibold leading-5 text-[#0f172a]">{faq.question}</dt>
            <dd className="mt-2 text-xs leading-5 text-[#475569]">{faq.answer}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
