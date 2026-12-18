"use client";

import { useState, type FormEvent } from "react";

interface ProductQuoteFormProps {
  mpn: string;
  productTitle: string;
}

export function ProductQuoteForm({ mpn, productTitle }: ProductQuoteFormProps) {
  const [fullName, setFullName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [requirements, setRequirements] = useState("");
  const [fileName, setFileName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div id="quote" className="rounded-2xl border border-[#e2e8f0] bg-white p-6 shadow-[0_8px_28px_-8px_rgba(15,23,42,0.08)]">
      <p className="text-[10px] font-semibold tracking-[0.18em] text-[#1d4ed8] uppercase">
        Quotation Desk
      </p>
      <h2 className="mt-1.5 text-lg font-bold text-[#0f172a]">
        Request a Quote for This Part
      </h2>

      {submitted ? (
        <div className="mt-5 rounded-xl border border-[#bfdbfe] bg-[#eff6ff] p-5">
          <p className="text-xs font-semibold text-[#0f172a]">
            Quotation Request Logged for {mpn}
          </p>
          <p className="mt-2 text-xs leading-5 text-[#475569]">
            Thank you, {fullName}. Our sourcing engineers will verify availability and lead time
            for <span className="font-semibold text-[#0f172a]">{quantity}x {productTitle}</span> and
            respond to <span className="font-semibold text-[#0f172a]">{email}</span>.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="mt-4 rounded-lg bg-[#1d4ed8] px-4 py-2 text-[11px] font-semibold text-white uppercase hover:bg-[#1e40af]"
          >
            Submit Another Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          <div>
            <label htmlFor="quote-mpn" className="block text-[11px] font-medium text-[#334155]">
              Part Number / MPN
            </label>
            <input
              id="quote-mpn"
              type="text"
              readOnly
              value={mpn}
              className="mt-1 h-9 w-full rounded-lg border border-[#e2e8f0] bg-[#f1f5f9] px-3 font-mono text-xs text-[#0f172a] focus:outline-none"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="quote-name" className="block text-[11px] font-medium text-[#334155]">
                Full Name *
              </label>
              <input
                id="quote-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Procurement / Engineer Name"
                className="mt-1 h-9 w-full rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-3 text-xs text-[#0f172a] placeholder:text-[#64748b] focus:border-[#1d4ed8] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="quote-qty" className="block text-[11px] font-medium text-[#334155]">
                Required Quantity *
              </label>
              <input
                id="quote-qty"
                type="number"
                min={1}
                required
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="mt-1 h-9 w-full rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-3 text-xs text-[#0f172a] focus:border-[#1d4ed8] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="quote-email" className="block text-[11px] font-medium text-[#334155]">
              Business Email *
            </label>
            <input
              id="quote-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="mt-1 h-9 w-full rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-3 text-xs text-[#0f172a] placeholder:text-[#64748b] focus:border-[#1d4ed8] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="quote-company"
                className="block text-[11px] font-medium text-[#334155]"
              >
                Company Name *
              </label>
              <input
                id="quote-company"
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Company / Plant"
                className="mt-1 h-9 w-full rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-3 text-xs text-[#0f172a] placeholder:text-[#64748b] focus:border-[#1d4ed8] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="quote-phone" className="block text-[11px] font-medium text-[#334155]">
                Phone
              </label>
              <input
                id="quote-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 ..."
                className="mt-1 h-9 w-full rounded-lg border border-[#cbd5e1] bg-[#f8fafc] px-3 text-xs text-[#0f172a] placeholder:text-[#64748b] focus:border-[#1d4ed8] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="quote-notes" className="block text-[11px] font-medium text-[#334155]">
              Technical Requirements / Delivery Location
            </label>
            <textarea
              id="quote-notes"
              rows={3}
              value={requirements}
              onChange={(e) => setRequirements(e.target.value)}
              placeholder="Specify firmware requirements, destination country, or urgency..."
              className="mt-1 w-full rounded-lg border border-[#cbd5e1] bg-[#f8fafc] p-3 text-xs text-[#0f172a] placeholder:text-[#64748b] focus:border-[#1d4ed8] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="quote-file" className="block text-[11px] font-medium text-[#334155]">
              Attach Drawing or BOM (Optional)
            </label>
            <input
              id="quote-file"
              type="file"
              onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
              className="mt-1 block w-full rounded-lg border border-[#cbd5e1] bg-[#f8fafc] p-1.5 text-[11px] text-[#475569] file:mr-3 file:rounded file:border file:border-[#cbd5e1] file:bg-white file:px-2.5 file:py-1 file:text-[11px] file:font-medium file:text-[#0f172a]"
            />
            {fileName ? (
              <p className="mt-1 text-[10px] text-[#475569]">Selected: {fileName}</p>
            ) : null}
          </div>

          <button
            type="submit"
            className="mt-2 h-10 w-full rounded-lg bg-[#1d4ed8] text-xs font-semibold tracking-wider text-white uppercase shadow-sm transition-colors hover:bg-[#1e40af]"
          >
            Submit Quotation Request
          </button>
        </form>
      )}
    </div>
  );
}
