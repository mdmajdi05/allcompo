"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion } from "motion/react";
import { Reveal } from "@/components/common";
import { CATALOG_CATEGORIES } from "@/data";
import { buildQuoteMailtoHref } from "@/lib";

const ENQUIRY_TYPES = [
  "Single-SKU Quote",
  "Multi-Line BOM",
  "General Business Enquiry",
  "Urgent Line-Down / AOG",
] as const;

const PROCESS_NOTES = [
  "Engineer validates MPN, revision, or NSN match",
  "Certified channel stock, condition & CoC verified",
  "Formal proforma pricing & lead time dispatched",
] as const;

export function ContactSectionClient() {
  const searchParams = useSearchParams();
  const skuParam = searchParams.get("sku") ?? searchParams.get("mpn") ?? "";
  const brandParam = searchParams.get("brand") ?? "";
  const categoryParam = searchParams.get("category") ?? "";
  const matchedCat = categoryParam
    ? CATALOG_CATEGORIES.find((c) => c.slug === categoryParam)
    : undefined;
  const initialRef =
    skuParam ||
    brandParam ||
    (matchedCat ? `Category: ${matchedCat.title}` : categoryParam);

  const [enquiryType, setEnquiryType] =
    useState<(typeof ENQUIRY_TYPES)[number]>(
      skuParam ? "Single-SKU Quote" : "General Business Enquiry"
    );
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [reference, setReference] = useState(initialRef);
  const [prevInitialRef, setPrevInitialRef] = useState(initialRef);
  if (initialRef !== prevInitialRef) {
    setPrevInitialRef(initialRef);
    setReference(initialRef);
  }
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      {/* CAD Grid Light Hero */}
      <section className="relative overflow-hidden border-b border-[#dbeafe] bg-gradient-to-b from-[#e8f0fe] via-[#f4f8ff] to-white text-[#0f172a]">
        <div aria-hidden="true" className="bg-cad-grid pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#3b82f6]/12 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
          <nav aria-label="Breadcrumb" className="text-xs text-[#64748b]">
            <Link href="/" className="font-semibold text-[#1d4ed8] hover:underline">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="font-semibold text-[#0b2545]">Contact</span>
          </nav>

          <div className="mt-5 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#bfdbfe] bg-white px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] text-[#1d4ed8] uppercase shadow-2xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1d4ed8]" />
                Procurement &amp; Engineering Desk
              </span>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0b2545] sm:text-5xl">
                Contact Our{" "}
                <span className="bg-gradient-to-r from-[#1d4ed8] to-[#0284c7] bg-clip-text text-transparent">
                  Procurement Desk
                </span>
              </h1>

              <p className="mt-4 text-sm leading-7 text-[#475569] sm:text-base">
                Connect directly with our sourcing specialists for technical part verification,
                multi-line BOM pricing, supplier coordination, or expedited dispatch.
              </p>
            </div>

            {/* Compact SLA Strip */}
            <div className="grid shrink-0 grid-cols-3 divide-x divide-[#dbeafe] rounded-2xl border border-[#bfdbfe] bg-white/95 p-4 shadow-sm backdrop-blur-xs">
              <div className="px-3 sm:px-4">
                <div className="text-base font-extrabold text-[#1d4ed8] sm:text-lg">&lt; 4 hrs</div>
                <div className="text-[10px] font-semibold text-[#64748b] uppercase">Single SKU</div>
              </div>
              <div className="px-3 sm:px-4">
                <div className="text-base font-extrabold text-[#0b2545] sm:text-lg">24–48h</div>
                <div className="text-[10px] font-semibold text-[#64748b] uppercase">BOM Review</div>
              </div>
              <div className="px-3 sm:px-4">
                <div className="text-base font-extrabold text-[#0b2545] sm:text-lg">Global</div>
                <div className="text-[10px] font-semibold text-[#64748b] uppercase">Dispatch</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Split Contact Desk */}
      <section className="bg-[#f4f7fb] py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Deep Navy Channels & Process Hub */}
          <Reveal className="lg:col-span-5">
            <aside className="relative overflow-hidden rounded-3xl bg-[#0b2545] bg-gradient-to-br from-[#071a33] via-[#0b2545] to-[#123768] p-7 text-white shadow-[0_24px_55px_-16px_rgba(11,37,69,0.28)] sm:p-8">
              <div aria-hidden="true" className="bg-navy-grid pointer-events-none absolute inset-0" />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#38bdf8]/15 blur-3xl"
              />

              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/30 bg-[#38bdf8]/15 px-3 py-1 text-[10px] font-bold tracking-[0.16em] text-[#7dd3fc] uppercase">
                  Direct Channels
                </span>

                <h2 className="mt-3 text-xl font-extrabold text-white">
                  Direct Communication Desk
                </h2>
                <p className="mt-1.5 text-xs leading-6 text-[#cbd5e1]">
                  Speak directly with our procurement engineers during UTC operating hours.
                </p>

                {/* Contact Method Cards */}
                <div className="mt-6 space-y-3.5">
                  <a
                    href={buildQuoteMailtoHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3.5 rounded-2xl border border-[#244e85] bg-[#0f2c52] p-4 transition hover:border-[#38bdf8]"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1d4ed8] text-white">
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        viewBox="0 0 24 24"
                      >
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m2 7 10 6 10-6" />
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-bold tracking-wider text-[#93c5fd] uppercase">
                        Business &amp; Quotes Email
                      </div>
                      <div className="mt-0.5 truncate text-sm font-bold text-white group-hover:text-[#7dd3fc]">
                        quotes@allcompo.com
                      </div>
                    </div>
                  </a>

                  <div className="flex items-center gap-3.5 rounded-2xl border border-[#244e85] bg-[#0f2c52] p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1e3a5f] text-[#7dd3fc]">
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z"
                        />
                      </svg>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold tracking-wider text-[#93c5fd] uppercase">
                        Engineering Desk Phone
                      </div>
                      <div className="mt-0.5 text-sm font-bold text-white">+1 (800) 555-0194</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5 rounded-2xl border border-[#244e85] bg-[#0f2c52] p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1e3a5f] text-[#7dd3fc]">
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={1.8}
                        viewBox="0 0 24 24"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
                      </svg>
                    </div>
                    <div>
                      <div className="text-[10px] font-bold tracking-wider text-[#93c5fd] uppercase">
                        Operating Hours
                      </div>
                      <div className="mt-0.5 text-xs font-medium text-[#e2e8f0]">
                        Monday – Friday · 08:00 – 18:00 UTC
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mini Verification Timeline */}
                <div className="mt-7 border-t border-[#244e85] pt-6">
                  <div className="text-[10px] font-bold tracking-[0.16em] text-[#7dd3fc] uppercase">
                    What Happens Next
                  </div>
                  <ul className="mt-3 space-y-2.5">
                    {PROCESS_NOTES.map((note, idx) => (
                      <li key={note} className="flex items-start gap-2.5 text-xs text-[#cbd5e1]">
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#2563eb] text-[10px] font-bold text-white">
                          {idx + 1}
                        </span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap gap-2.5 border-t border-[#244e85] pt-6">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-[#0b2545] transition hover:bg-[#eff6ff]"
                  >
                    <span>Browse Catalogue</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                  <a
                    href={buildQuoteMailtoHref({ mpn: reference || undefined })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#38bdf8]/40 bg-[#0f2c52] px-4 py-2.5 text-xs font-bold text-white transition hover:border-[#38bdf8]"
                  >
                    Email Quote Desk →
                  </a>
                </div>
              </div>
            </aside>
          </Reveal>

          {/* Right Form Card */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-[#dbeafe] bg-white p-7 shadow-[0_20px_50px_-15px_rgba(11,37,69,0.1)] sm:p-9">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#0b2545] via-[#1d4ed8] to-[#38bdf8]"
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-2xl font-extrabold text-[#0b2545]">
                    Send an Enquiry or RFQ
                  </h2>
                  <p className="mt-1 text-xs text-[#64748b]">
                    Confidential commercial handling · Your details are used solely to reply to
                    your inquiry.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ecfdf5] px-3 py-1 text-[11px] font-semibold text-[#047857]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10b981]" />
                  Engineers Online
                </span>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-7 rounded-2xl border border-[#bfdbfe] bg-[#eff6ff] p-7"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1d4ed8] text-white">
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#0b2545]">
                    Enquiry Received by AllCompo Sourcing Desk
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-[#475569]">
                    Thank you, <strong className="text-[#0b2545]">{fullName}</strong>. Your{" "}
                    <span className="font-semibold text-[#1d4ed8]">{enquiryType}</span> for{" "}
                    <strong className="text-[#0b2545]">{company}</strong> has been queued. Our desk
                    will respond to <strong className="text-[#0b2545]">{email}</strong> within one
                    business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 rounded-xl bg-[#1d4ed8] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase shadow-sm transition hover:bg-[#1e40af]"
                  >
                    Send Another Enquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  {/* Interactive Enquiry Type Pills */}
                  <div>
                    <span className="block text-xs font-bold text-[#334155]">Enquiry Type</span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {ENQUIRY_TYPES.map((type) => {
                        const active = enquiryType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setEnquiryType(type)}
                            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                              active
                                ? "bg-[#0b2545] text-white shadow-xs"
                                : "border border-[#e2e8f0] bg-[#f8fafc] text-[#475569] hover:border-[#93c5fd] hover:text-[#1d4ed8]"
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#334155]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 h-11 w-full rounded-xl border border-[#cbd5e1] bg-[#f8fafc] px-3.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] transition focus:border-[#1d4ed8] focus:bg-white focus:ring-2 focus:ring-[#1d4ed8]/20 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-semibold text-[#334155]"
                      >
                        Company Name *
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company or plant name"
                        className="mt-1.5 h-11 w-full rounded-xl border border-[#cbd5e1] bg-[#f8fafc] px-3.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] transition focus:border-[#1d4ed8] focus:bg-white focus:ring-2 focus:ring-[#1d4ed8]/20 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#334155]"
                      >
                        Business Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="mt-1.5 h-11 w-full rounded-xl border border-[#cbd5e1] bg-[#f8fafc] px-3.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] transition focus:border-[#1d4ed8] focus:bg-white focus:ring-2 focus:ring-[#1d4ed8]/20 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-semibold text-[#334155]"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (000) 000-0000"
                        className="mt-1.5 h-11 w-full rounded-xl border border-[#cbd5e1] bg-[#f8fafc] px-3.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] transition focus:border-[#1d4ed8] focus:bg-white focus:ring-2 focus:ring-[#1d4ed8]/20 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-reference"
                      className="block text-xs font-semibold text-[#334155]"
                    >
                      Part Number / Brand / BOM Reference (Optional)
                    </label>
                    <input
                      id="contact-reference"
                      type="text"
                      value={reference}
                      onChange={(e) => setReference(e.target.value)}
                      placeholder="e.g. 6ES7214-1AG40-0XB0, Siemens, or Turbine Frame"
                      className="mt-1.5 h-11 w-full rounded-xl border border-[#cbd5e1] bg-[#f8fafc] px-3.5 font-mono text-sm text-[#0f172a] placeholder:font-sans placeholder:text-[#94a3b8] transition focus:border-[#1d4ed8] focus:bg-white focus:ring-2 focus:ring-[#1d4ed8]/20 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#334155]"
                    >
                      Requirement Details *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share part quantities, condition preference (New OEM / Surplus), required certificates (EN 10204 3.1 / CoC), or delivery destination..."
                      className="mt-1.5 w-full rounded-xl border border-[#cbd5e1] bg-[#f8fafc] p-3.5 text-sm text-[#0f172a] placeholder:text-[#94a3b8] transition focus:border-[#1d4ed8] focus:bg-white focus:ring-2 focus:ring-[#1d4ed8]/20 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col items-start justify-between gap-4 border-t border-[#f1f5f9] pt-5 sm:flex-row sm:items-center">
                    <p className="text-xs text-[#64748b]">
                      NDA &amp; confidential BOM protection supported upon request.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-[#1d4ed8] to-[#2563eb] px-7 text-xs font-bold tracking-wider text-white uppercase shadow-md shadow-blue-600/20 transition hover:from-[#1e40af] hover:to-[#1d4ed8]"
                    >
                      <span>Send Enquiry</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
