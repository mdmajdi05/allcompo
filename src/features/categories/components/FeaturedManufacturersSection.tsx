import Link from "next/link";
import { BRAND_DIRECTORY, FEATURED_MANUFACTURERS } from "@/data";
import { buildQuoteMailtoHref } from "@/lib";

export function FeaturedManufacturersSection() {
  return (
    <>
      <section className="border-y border-[#e2e8f0] bg-white py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl font-bold tracking-tight text-[#0f172a] sm:text-2xl">
            Featured Manufacturers
          </h2>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_MANUFACTURERS.map((manufacturer) => {
              const matchedBrand = BRAND_DIRECTORY.find(
                (b) => b.name.toLowerCase() === manufacturer.name.toLowerCase()
              );
              const href = matchedBrand
                ? `/brands/${matchedBrand.slug}`
                : `/products?manufacturer=${encodeURIComponent(manufacturer.name)}`;
              return (
                <Link
                  key={manufacturer.id}
                  href={href}
                  className="rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-5 shadow-2xs transition-all hover:border-[#2563eb]/50 hover:bg-white hover:shadow-md"
                >
                  <h3 className="text-sm font-semibold text-[#0f172a]">{manufacturer.name}</h3>
                  <p className="mt-2 text-xs leading-5 text-[#475569]">
                    {manufacturer.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-[#dbeafe] bg-[#eaf2ff] py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-[#0f172a] sm:text-2xl">
              Need a Category or Multi-Line Quote?
            </h2>
            <p className="mt-1.5 text-xs text-[#475569]">
              Submit your equipment list or part numbers to our quotation desk.
            </p>
          </div>
          <a
            href={buildQuoteMailtoHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-lg bg-[#1d4ed8] px-6 py-3 text-xs font-semibold tracking-wider text-white uppercase shadow-sm transition-colors hover:bg-[#1e40af]"
          >
            Request a Quote
          </a>
        </div>
      </section>
    </>
  );
}
