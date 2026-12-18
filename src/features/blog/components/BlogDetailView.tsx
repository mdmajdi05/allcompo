import Image from "next/image";
import Link from "next/link";
import { BLOG_POSTS } from "@/data";
import { buildQuoteMailtoHref } from "@/lib";
import type { BlogPostItem, CatalogProduct } from "@/types";

interface BlogDetailViewProps {
  post: BlogPostItem;
  relatedProduct: CatalogProduct;
}

export function BlogDetailView({ post, relatedProduct }: BlogDetailViewProps) {
  const moreGuides = BLOG_POSTS.filter((item) => item.id !== post.id).slice(0, 3);

  return (
    <article className="bg-[#f4f7fb] pb-20 text-[#0f172a]">
      {/* CAD Grid Editorial Hero */}
      <header className="relative overflow-hidden border-b border-[#dbeafe] bg-gradient-to-b from-[#e8f0fe] via-[#f4f8ff] to-white py-12 lg:py-16">
        <div aria-hidden="true" className="bg-cad-grid pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#3b82f6]/12 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-xs text-[#64748b]">
            <Link href="/" className="font-semibold text-[#1d4ed8] hover:underline">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/blog" className="font-semibold text-[#1d4ed8] hover:underline">
              Blog
            </Link>
            <span className="mx-2">/</span>
            <span className="font-semibold text-[#0b2545]">{post.shortTitle}</span>
          </nav>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
            {/* Left Title & Author Metadata */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#bfdbfe] bg-white px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] text-[#1d4ed8] uppercase shadow-2xs">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#1d4ed8]" />
                  {post.category}
                </span>
                <span className="rounded-full border border-[#e2e8f0] bg-white/80 px-3 py-1 text-[11px] font-semibold text-[#475569]">
                  {post.eyebrow}
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold leading-[1.12] tracking-tight text-[#0b2545] sm:text-4xl lg:text-[2.65rem]">
                {post.title}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-7 text-[#475569]">{post.excerpt}</p>

              <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-[#dbeafe] pt-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#0b2545] to-[#1d4ed8] text-xs font-bold text-white shadow-xs">
                    AC
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#0b2545]">{post.author}</div>
                    <div className="text-[11px] text-[#64748b]">
                      Published {post.publishedAt} · Updated {post.updatedAt}
                    </div>
                  </div>
                </div>

                <span className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-[#bfdbfe] bg-[#eff6ff] px-3 py-1.5 text-xs font-bold text-[#1d4ed8]">
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="9" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
                  </svg>
                  {post.readTime}
                </span>
              </div>
            </div>

            {/* Right Framed Hero Visual */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#dbeafe] bg-white p-2.5 shadow-[0_24px_55px_-16px_rgba(11,37,69,0.16)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#0b2545]">
                  <Image
                    src={post.image}
                    alt={post.imageAlt}
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 480px"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b2545]/50 via-transparent to-transparent"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main 12-Column Reading Workspace */}
      <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Left Sticky Sidebar: TOC + Related Product + Engineering Desk */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:col-span-4">
            {/* Table of Contents */}
            <div className="rounded-2xl border border-[#e2e8f0] bg-white p-6 shadow-xs">
              <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-3">
                <h2 className="text-xs font-bold tracking-[0.16em] text-[#0b2545] uppercase">
                  In This Guide
                </h2>
                <span className="text-[11px] font-semibold text-[#64748b]">{post.readTime}</span>
              </div>

              <ul className="mt-4 space-y-2.5">
                {post.sections.map((section, idx) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="group flex items-start gap-2.5 rounded-lg p-1.5 text-xs font-medium text-[#475569] transition hover:bg-[#eff6ff] hover:text-[#1d4ed8]"
                    >
                      <span className="font-mono text-[11px] font-bold text-[#94a3b8] group-hover:text-[#1d4ed8]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{section.heading}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Related Product Card */}
            <div className="overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-xs">
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[#e2e8f0] bg-[#f8fafc]">
                <Image
                  src={relatedProduct.image}
                  alt={relatedProduct.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 380px"
                />
                <span className="absolute top-3 left-3 rounded-md border border-[#e2e8f0] bg-white/95 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#0b2545]">
                  {relatedProduct.mpn}
                </span>
              </div>
              <div className="p-5">
                <span className="text-[10px] font-bold tracking-wider text-[#1d4ed8] uppercase">
                  Referenced Hardware · {relatedProduct.manufacturer}
                </span>
                <h3 className="mt-1.5 text-sm font-bold text-[#0b2545]">{relatedProduct.title}</h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-[#475569]">
                  {relatedProduct.shortDescription}
                </p>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <Link
                    href={`/products/${relatedProduct.slug}`}
                    className="inline-flex items-center justify-center rounded-xl border border-[#cbd5e1] bg-white py-2 text-xs font-bold text-[#0b2545] transition hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
                  >
                    View Specs
                  </Link>
                  <a
                    href={buildQuoteMailtoHref({
                      mpn: relatedProduct.mpn,
                      title: relatedProduct.title,
                      brand: relatedProduct.manufacturer,
                      category: relatedProduct.category,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-xl bg-[#0b2545] py-2 text-xs font-bold text-white transition hover:bg-[#1d4ed8]"
                  >
                    Get Quote
                  </a>
                </div>
              </div>
            </div>

            {/* Deep Navy Direct RFQ Card */}
            <div className="relative overflow-hidden rounded-2xl bg-[#0b2545] bg-gradient-to-br from-[#071a33] via-[#0b2545] to-[#123768] p-6 text-white shadow-lg">
              <div aria-hidden="true" className="bg-navy-grid pointer-events-none absolute inset-0" />
              <div className="relative">
                <span className="text-[10px] font-bold tracking-[0.16em] text-[#7dd3fc] uppercase">
                  Engineering Desk
                </span>
                <h3 className="mt-2 text-base font-extrabold">
                  Need Verification or Formal Pricing?
                </h3>
                <p className="mt-2 text-xs leading-6 text-[#cbd5e1]">
                  Send your MPN, firmware revision, or BOM directly to our application engineers.
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <a
                    href={buildQuoteMailtoHref({ title: post.title })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white py-2.5 text-xs font-extrabold tracking-wider text-[#0b2545] uppercase transition hover:bg-[#eff6ff]"
                  >
                    <span>Request a Quote</span>
                    <span aria-hidden="true">→</span>
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-white/5 py-2.5 text-xs font-bold text-white transition hover:border-[#38bdf8]"
                  >
                    Contact Procurement Desk
                  </Link>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Article Body */}
          <div className="space-y-8 lg:col-span-8">
            <div className="rounded-3xl border border-[#e2e8f0] bg-white p-7 shadow-xs sm:p-10">
              <div className="space-y-10">
                {post.sections.map((section, idx) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className={`scroll-mt-24 ${idx > 0 ? "border-t border-[#f1f5f9] pt-9" : ""}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#eff6ff] font-mono text-xs font-bold text-[#1d4ed8] ring-1 ring-[#bfdbfe]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h2 className="text-xl font-extrabold tracking-tight text-[#0b2545] sm:text-2xl">
                        {section.heading}
                      </h2>
                    </div>

                    <div className="mt-4 space-y-4 text-[15px] leading-7 text-[#475569]">
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>

                    {section.image ? (
                      <div className="mt-6 rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-2.5">
                        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#f1f5f9]">
                          <Image
                            src={section.image}
                            alt={section.imageAlt ?? section.heading}
                            fill
                            className="object-cover"
                            sizes="(max-width: 1024px) 100vw, 720px"
                          />
                        </div>
                      </div>
                    ) : null}

                    {section.bullets && section.bullets.length > 0 ? (
                      <div className="mt-6 rounded-2xl border border-[#bfdbfe] bg-[#f8fbff] p-5">
                        <div className="text-[11px] font-bold tracking-[0.14em] text-[#1d4ed8] uppercase">
                          Engineering Verification Checklist
                        </div>
                        <ul className="mt-3 space-y-2.5 text-sm leading-6 text-[#334155]">
                          {section.bullets.map((bullet) => (
                            <li key={bullet} className="flex items-start gap-2.5">
                              <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#1d4ed8] text-white">
                                <svg
                                  className="h-2.5 w-2.5"
                                  fill="none"
                                  stroke="currentColor"
                                  strokeWidth={2.5}
                                  viewBox="0 0 24 24"
                                >
                                  <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
                                </svg>
                              </span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </section>
                ))}
              </div>
            </div>

            {/* Category & Quote Action Strip */}
            <div className="grid gap-4 sm:grid-cols-2">
              <Link
                href={`/category/${relatedProduct.categorySlug}`}
                className="group flex items-center justify-between rounded-2xl border border-[#e2e8f0] bg-white p-6 shadow-xs transition hover:border-[#3b82f6] hover:shadow-md"
              >
                <div>
                  <span className="text-[10px] font-bold tracking-[0.14em] text-[#1d4ed8] uppercase">
                    System Category
                  </span>
                  <h3 className="mt-1 text-base font-bold text-[#0b2545] group-hover:text-[#1d4ed8]">
                    Explore {relatedProduct.category}
                  </h3>
                </div>
                <span className="text-lg font-bold text-[#1d4ed8] transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>

              <a
                href={buildQuoteMailtoHref({
                  mpn: relatedProduct.mpn,
                  title: relatedProduct.title,
                  brand: relatedProduct.manufacturer,
                  category: relatedProduct.category,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl bg-[#0b2545] bg-gradient-to-r from-[#071a33] to-[#1d4ed8] p-6 text-white shadow-md transition hover:from-[#0b2545] hover:to-[#2563eb]"
              >
                <div>
                  <span className="text-[10px] font-bold tracking-[0.14em] text-[#93c5fd] uppercase">
                    Procurement Desk
                  </span>
                  <h3 className="mt-1 text-base font-bold">Request Formal Quotation</h3>
                </div>
                <span className="text-lg font-bold transition-transform group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Continue Reading Strip */}
        {moreGuides.length > 0 ? (
          <section className="mt-16 border-t border-[#e2e8f0] pt-12">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold tracking-[0.16em] text-[#1d4ed8] uppercase">
                  Continue Reading
                </span>
                <h2 className="mt-1 text-2xl font-extrabold text-[#0b2545]">
                  More Engineering &amp; Procurement Guides
                </h2>
              </div>
              <Link
                href="/blog"
                className="text-xs font-bold text-[#1d4ed8] hover:underline"
              >
                View All Guides →
              </Link>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {moreGuides.map((guide) => (
                <Link
                  key={guide.id}
                  href={`/blog/${guide.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-xs transition hover:border-[#3b82f6]/60 hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#e2e8f0] bg-[#0b2545]">
                    <Image
                      src={guide.image}
                      alt={guide.imageAlt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <span className="absolute top-3 left-3 rounded-lg bg-white/95 px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#1d4ed8] uppercase">
                      {guide.category}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-base font-bold leading-snug text-[#0b2545] group-hover:text-[#1d4ed8]">
                      {guide.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 flex-1 text-xs leading-5 text-[#475569]">
                      {guide.excerpt}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-[#f1f5f9] pt-3 text-[11px] text-[#64748b]">
                      <span>{guide.readTime}</span>
                      <span className="font-bold text-[#1d4ed8]">Read Guide →</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </article>
  );
}
