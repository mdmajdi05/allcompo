import Image from "next/image";
import Link from "next/link";
import { BRAND_DIRECTORY } from "@/data";
import { AeoFaqBlock, getProductAeoFaqs } from "@/features/seo";
import type { CatalogProduct } from "@/types";
import { ProductQuoteForm } from "./ProductQuoteForm";

interface ProductDetailViewProps {
  product: CatalogProduct;
  relatedProducts: CatalogProduct[];
}

export function ProductDetailView({ product, relatedProducts }: ProductDetailViewProps) {
  const productFaqs = getProductAeoFaqs(product);
  const matchedBrand = BRAND_DIRECTORY.find(
    (b) => b.name.toLowerCase() === product.manufacturer.toLowerCase()
  );
  const brandHref = matchedBrand ? `/brands/${matchedBrand.slug}` : "/brands";

  return (
    <div className="bg-[#f4f7fb] py-10 lg:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-[11px] text-[#64748b]">
          <Link href="/" className="font-medium text-[#1d4ed8] hover:underline">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="font-medium text-[#1d4ed8] hover:underline">
            Products
          </Link>
          <span className="mx-2">/</span>
          <Link
            href={`/category/${product.categorySlug}`}
            className="font-medium text-[#1d4ed8] hover:underline"
          >
            {product.category}
          </Link>
          <span className="mx-2">/</span>
          <span className="font-mono font-semibold text-[#0f172a]">{product.mpn}</span>
        </nav>

        {/* Main 2-Column Layout */}
        <div className="mt-6 grid items-start gap-8 lg:grid-cols-12">
          {/* Left Product Details & Specifications */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#e2e8f0] bg-white p-2.5 shadow-[0_4px_20px_rgba(15,23,42,0.05)]">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#f8fafc]">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 58vw"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <Link
                href={brandHref}
                className="rounded-md border border-[#cbd5e1] bg-white px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#334155] uppercase transition-colors hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
              >
                {product.manufacturer}
              </Link>
              <span className="rounded-md bg-[#0b2545] px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-white">
                MPN: {product.mpn}
              </span>
              <Link
                href={`/contact?sku=${encodeURIComponent(product.mpn)}`}
                className="rounded-md border border-[#bfdbfe] bg-[#eff6ff] px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#1d4ed8] uppercase transition-colors hover:bg-[#dbeafe]"
              >
                Multi-SKU BOM RFQ →
              </Link>
            </div>

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#0f172a] sm:text-3xl">
              {product.title}
            </h1>

            <p className="mt-3 text-sm leading-7 text-[#475569]">{product.fullDescription}</p>

            {/* Technical Specifications Table */}
            <div className="mt-8">
              <h2 className="text-base font-semibold text-[#0f172a]">
                Technical Specifications
              </h2>
              <div className="mt-3 overflow-hidden rounded-xl border border-[#e2e8f0] bg-white shadow-xs">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#e2e8f0] bg-[#f8fafc] text-[10px] font-semibold tracking-wider text-[#64748b] uppercase">
                      <th className="w-2/5 px-4 py-3">Parameter</th>
                      <th className="px-4 py-3">Specification</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f1f5f9]">
                    {product.specifications.map((row) => (
                      <tr key={row.parameter}>
                        <td className="px-4 py-3 font-medium text-[#0f172a]">
                          {row.parameter}
                        </td>
                        <td className="px-4 py-3 text-[#475569]">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Machine-Readable Sourcing Facts */}
            <dl className="mt-6 grid gap-3 rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-xs sm:grid-cols-3">
              <div>
                <dt className="text-[10px] font-semibold tracking-wider text-[#64748b] uppercase">
                  Order Model
                </dt>
                <dd className="mt-1 text-xs font-semibold text-[#0f172a]">
                  Formal Technical Quotation
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold tracking-wider text-[#64748b] uppercase">
                  RFQ Turnaround
                </dt>
                <dd className="mt-1 text-xs font-semibold text-[#0f172a]">
                  Within 4 Business Hours
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-semibold tracking-wider text-[#64748b] uppercase">
                  Compliance Docs
                </dt>
                <dd className="mt-1 text-xs font-semibold text-[#0f172a]">
                  CoC &amp; EN 10204 3.1 Ready
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Sticky Quotation Form */}
          <aside className="lg:sticky lg:top-24 lg:col-span-5">
            <ProductQuoteForm mpn={product.mpn} productTitle={product.title} />
          </aside>
        </div>

        {/* Product-Level Procurement Answers */}
        <AeoFaqBlock
          eyebrow="Component Q&A"
          heading={`Procurement Questions for ${product.mpn}`}
          description={`Verification, quotation workflow, and compliance details for ${product.manufacturer} ${product.mpn}.`}
          faqs={productFaqs}
          ctaHref={`/contact?sku=${encodeURIComponent(product.mpn)}`}
          ctaLabel={`Quote ${product.mpn} via Desk →`}
        />

        {/* Related Industrial Components */}
        <section className="mt-14 border-t border-[#e2e8f0] pt-10">
          <h2 className="text-lg font-bold text-[#0f172a]">
            Related Industrial Components
          </h2>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {relatedProducts.map((item) => (
              <Link
                key={item.id}
                href={`/products/${item.slug}`}
                className="group flex items-center gap-4 rounded-xl border border-[#e2e8f0] bg-white p-3.5 shadow-2xs transition-all hover:border-[#2563eb]/50 hover:shadow-md"
              >
                <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-[#f1f5f9]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] text-[#64748b]">{item.mpn}</div>
                  <h3 className="mt-0.5 truncate text-xs font-semibold text-[#0f172a] group-hover:text-[#1d4ed8]">
                    {item.title}
                  </h3>
                  <div className="mt-1 text-[10px] text-[#475569]">{item.manufacturer}</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
