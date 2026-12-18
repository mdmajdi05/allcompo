"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Reveal } from "@/components/common";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/data";
import { buildQuoteMailtoHref } from "@/lib";

export function BlogListingClient() {
  const [selectedTopic, setSelectedTopic] =
    useState<(typeof BLOG_CATEGORIES)[number]>("All Topics");
  const [searchQuery, setSearchQuery] = useState("");

  const featuredPost = BLOG_POSTS.find((post) => post.featured) ?? BLOG_POSTS[0];

  const gridPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      if (selectedTopic === "All Topics" && !q && post.id === featuredPost?.id) {
        return false;
      }
      if (selectedTopic !== "All Topics" && post.category !== selectedTopic) {
        return false;
      }
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [selectedTopic, searchQuery, featuredPost?.id]);

  return (
    <>
      {/* Editorial Knowledge Centre Hero */}
      <section className="relative overflow-hidden border-b border-[#dbeafe] bg-gradient-to-b from-[#e8f0fe] via-[#f4f8ff] to-white py-14 lg:py-16">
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
            <span className="font-semibold text-[#0b2545]">Blog</span>
          </nav>

          <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#bfdbfe] bg-white px-3.5 py-1 text-[11px] font-bold tracking-[0.16em] text-[#1d4ed8] uppercase shadow-2xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1d4ed8]" />
                Industrial Knowledge Centre
              </span>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0b2545] sm:text-5xl">
                Engineering &amp;{" "}
                <span className="bg-gradient-to-r from-[#1d4ed8] to-[#0284c7] bg-clip-text text-transparent">
                  Procurement Insights
                </span>
              </h1>

              <p className="mt-4 text-sm leading-7 text-[#475569] sm:text-base">
                Field-tested technical guides on OEM component identification, superalloy
                metallurgy, PLC firmware verification, and structured BOM sourcing.
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-[#bfdbfe] bg-white px-5 py-3.5 shadow-sm">
              <div>
                <div className="text-xs font-bold text-[#0b2545]">
                  {BLOG_POSTS.length} Technical Guides
                </div>
                <div className="text-[11px] text-[#64748b]">
                  Authored by AllCompo Application Engineers
                </div>
              </div>
              <Link
                href="/contact"
                className="rounded-xl bg-[#0b2545] px-4 py-2 text-[11px] font-bold tracking-wider text-white uppercase transition hover:bg-[#1d4ed8]"
              >
                Ask an Engineer →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article Spotlight */}
      {featuredPost ? (
        <section className="border-b border-[#e2e8f0] bg-[#f4f7fb] py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="group grid overflow-hidden rounded-3xl border border-[#dbeafe] bg-white shadow-[0_20px_50px_-15px_rgba(11,37,69,0.12)] transition-all hover:border-[#3b82f6]/60 hover:shadow-[0_24px_55px_-15px_rgba(29,78,216,0.2)] lg:grid-cols-12"
              >
                <div className="relative min-h-[280px] overflow-hidden bg-[#0b2545] lg:col-span-6 lg:min-h-[340px]">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.imageAlt}
                    fill
                    priority
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b2545]/60 via-transparent to-transparent"
                  />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-[#0b2545]/85 px-3 py-1 text-[10px] font-bold tracking-[0.14em] text-white uppercase backdrop-blur-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8]" />
                    Featured Guide
                  </span>
                </div>

                <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
                  <div>
                    <div className="flex items-center gap-2.5 text-[11px] font-bold tracking-wider uppercase">
                      <span className="rounded-md bg-[#eff6ff] px-2.5 py-1 text-[#1d4ed8]">
                        {featuredPost.category}
                      </span>
                      <span className="text-[#64748b]">{featuredPost.readTime}</span>
                    </div>

                    <h2 className="mt-4 text-2xl font-extrabold leading-snug text-[#0b2545] transition-colors group-hover:text-[#1d4ed8] sm:text-3xl">
                      {featuredPost.title}
                    </h2>
                    <p className="mt-3.5 text-sm leading-7 text-[#475569]">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#f1f5f9] pt-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0b2545] text-xs font-bold text-white">
                        AC
                      </div>
                      <div className="text-xs">
                        <div className="font-bold text-[#0b2545]">{featuredPost.author}</div>
                        <div className="text-[11px] text-[#64748b]">
                          {featuredPost.publishedAt}
                        </div>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-2 rounded-xl bg-[#eff6ff] px-4 py-2 text-xs font-bold text-[#1d4ed8] transition group-hover:bg-[#1d4ed8] group-hover:text-white">
                      <span>Read Technical Guide</span>
                      <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>
        </section>
      ) : null}

      {/* Filter Dock & Editorial Articles Grid */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter articles by topic">
              {BLOG_CATEGORIES.map((topic) => {
                const isActive = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedTopic(topic)}
                    className={`rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                      isActive
                        ? "bg-[#1d4ed8] text-white shadow-xs"
                        : "border border-[#e2e8f0] bg-white text-[#475569] hover:border-[#93c5fd] hover:text-[#1d4ed8]"
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-72">
              <label htmlFor="blog-search" className="sr-only">
                Search articles
              </label>
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748b]"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="7" />
                <path strokeLinecap="round" strokeLinejoin="round" d="m20 20-3.5-3.5" />
              </svg>
              <input
                id="blog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search engineering articles..."
                className="h-10 w-full rounded-xl border border-[#cbd5e1] bg-white pr-3.5 pl-10 text-xs text-[#0f172a] placeholder:text-[#94a3b8] transition focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#1d4ed8]/20 focus:outline-none"
              />
            </div>
          </div>

          {gridPosts.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-[#e2e8f0] bg-[#f8fafc] p-12 text-center">
              <p className="text-base font-bold text-[#0b2545]">
                No technical guides matched your filter.
              </p>
              <p className="mt-1.5 text-xs text-[#64748b]">
                Reset filters to browse all OEM procurement and maintenance articles.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedTopic("All Topics");
                  setSearchQuery("");
                }}
                className="mt-5 rounded-xl bg-[#1d4ed8] px-5 py-2.5 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#1e40af]"
              >
                Show All Articles
              </button>
            </div>
          ) : (
            <div className="mt-9 grid gap-6 md:grid-cols-3">
              {gridPosts.map((post) => (
                <motion.article
                  key={post.id}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 320, damping: 26 }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-[0_8px_24px_-12px_rgba(11,37,69,0.08)] transition-all hover:border-[#3b82f6]/60 hover:shadow-[0_20px_40px_-15px_rgba(29,78,216,0.18)]"
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#e2e8f0] bg-[#0b2545]"
                  >
                    <Image
                      src={post.image}
                      alt={post.imageAlt}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <span className="absolute top-3 left-3 rounded-lg border border-white/25 bg-white/95 px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#1d4ed8] uppercase shadow-xs backdrop-blur-xs">
                      {post.category}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-bold leading-snug text-[#0b2545] transition-colors group-hover:text-[#1d4ed8]">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>

                    <p className="mt-2.5 flex-1 text-[13px] leading-6 text-[#475569]">
                      {post.excerpt}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-[#f1f5f9] pt-4 text-xs">
                      <span className="text-[#64748b]">
                        {post.publishedAt} · {post.readTime}
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="font-bold text-[#1d4ed8] transition-colors group-hover:text-[#0b2545]"
                      >
                        Read →
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          )}

          {/* Bottom Engineering Desk CTA */}
          <div className="mt-14 flex flex-col justify-between gap-6 rounded-3xl bg-[#0b2545] bg-gradient-to-r from-[#071a33] via-[#0b2545] to-[#163d73] p-8 text-white shadow-xl sm:flex-row sm:items-center">
            <div>
              <span className="text-[10px] font-bold tracking-[0.16em] text-[#7dd3fc] uppercase">
                Need Application Help?
              </span>
              <h2 className="mt-1.5 text-xl font-extrabold text-white sm:text-2xl">
                Looking for cross-reference assistance or MPN verification?
              </h2>
              <p className="mt-1 text-xs text-[#cbd5e1] sm:text-sm">
                Share your OEM reference or BOM directly with our technical quotation desk.
              </p>
            </div>
            <a
              href={buildQuoteMailtoHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-xs font-extrabold tracking-wider text-[#0b2545] uppercase shadow-md transition hover:bg-[#eff6ff]"
            >
              <span>Request a Quote</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
