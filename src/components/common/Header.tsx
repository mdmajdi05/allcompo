"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { CATALOG_CATEGORIES, SITE_NAV_LINKS } from "@/data";
import { buildQuoteMailtoHref } from "@/lib";
import type { BrandWithCount } from "@/data/catalog-feed";

interface HeaderProps {
  brands: BrandWithCount[];
}

type ActiveDropdown = "products" | "brands" | null;

export function Header({ brands }: HeaderProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<ActiveDropdown>(null);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const leadingBrands = [...brands]
    .filter((b) => b.liveProductCount > 0)
    .sort((a, b) => b.liveProductCount - a.liveProductCount)
    .slice(0, 12);

  const allDropdownBrands = [...brands]
    .filter((b) => b.slug !== "various")
    .sort((a, b) => b.liveProductCount - a.liveProductCount)
    .slice(0, 18);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpenMenu(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function isNavActive(href: string) {
    if (href === "/") return pathname === "/";
    if (href === "/categories") {
      return pathname === "/categories" || pathname.startsWith("/category/");
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  function handleOpenMenu(menu: Exclude<ActiveDropdown, null>) {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenMenu(menu);
  }

  function scheduleCloseMenu() {
    closeTimeoutRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 120);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#e2e8f0] bg-white/95 shadow-[0_1px_12px_rgba(15,23,42,0.04)] backdrop-blur-md">
      <div className="relative mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo on clean white header */}
        <Link href="/" className="inline-flex shrink-0 items-center">
          <Image
            src="/images/Logo.webp"
            alt="AllCompo Industrial Sourcing"
            width={260}
            height={60}
            priority
            className="h-12 w-auto object-contain sm:h-14"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {SITE_NAV_LINKS.map((item) => {
            const active = isNavActive(item.href);

            if (item.href === "/products" || item.href === "/brands") {
              const menuKey: Exclude<ActiveDropdown, null> =
                item.href === "/products" ? "products" : "brands";
              const isOpen = openMenu === menuKey;
              const isHighlighted =
                item.href === "/products" ? active || isNavActive("/categories") : active;

              return (
                <div
                  key={item.href}
                  className="relative py-4"
                  onMouseEnter={() => handleOpenMenu(menuKey)}
                  onMouseLeave={scheduleCloseMenu}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      href={item.href}
                      onClick={() => setOpenMenu(null)}
                      className={`border-b-2 py-1 text-xs font-semibold tracking-wide transition-colors ${
                        isHighlighted
                          ? "border-[#1d4ed8] text-[#1d4ed8]"
                          : "border-transparent text-[#334155] hover:text-[#1d4ed8]"
                      }`}
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-label={`Toggle ${item.label} menu`}
                      onClick={() => setOpenMenu((prev) => (prev === menuKey ? null : menuKey))}
                      className="text-[#64748b] transition-colors hover:text-[#1d4ed8]"
                    >
                      <svg
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#1d4ed8]" : ""
                        }`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`border-b-2 py-1 text-xs font-semibold tracking-wide transition-colors ${
                  active
                    ? "border-[#1d4ed8] text-[#1d4ed8]"
                    : "border-transparent text-[#334155] hover:text-[#1d4ed8]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/products"
            aria-label="Search catalog"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e2e8f0] bg-[#f8fafc] text-[#475569] transition-colors hover:border-[#1d4ed8] hover:bg-[#eff6ff] hover:text-[#1d4ed8]"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </Link>
          <a
            href={buildQuoteMailtoHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-[#1d4ed8] px-4 py-2 text-xs font-semibold tracking-wider text-white uppercase shadow-sm shadow-blue-600/20 transition-colors hover:bg-[#1e40af]"
          >
            Request a Quote
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#e2e8f0] bg-[#f8fafc] text-[#0f172a] md:hidden"
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.75}
            viewBox="0 0 24 24"
          >
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>

        {/* Desktop Products & Brands Mega-Dropdowns */}
        <AnimatePresence>
          {openMenu === "products" ? (
            <motion.div
              key="products-dropdown"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => handleOpenMenu("products")}
              onMouseLeave={scheduleCloseMenu}
              className="absolute top-full right-4 left-4 z-50 mt-0 hidden overflow-hidden rounded-b-2xl border border-[#e2e8f0] bg-white shadow-[0_20px_45px_rgba(15,23,42,0.12)] md:block lg:right-8 lg:left-8"
            >
              <div className="grid gap-8 p-6 lg:grid-cols-12">
                {/* Left Column: Browse by Category */}
                <div className="lg:col-span-6">
                  <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-2.5">
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#1d4ed8] uppercase">
                      Browse by Category
                    </span>
                    <Link
                      href="/categories"
                      onClick={() => setOpenMenu(null)}
                      className="text-[11px] font-semibold text-[#475569] hover:text-[#1d4ed8]"
                    >
                      All Categories →
                    </Link>
                  </div>

                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {CATALOG_CATEGORIES.slice(0, 10).map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/category/${cat.slug}`}
                        onClick={() => setOpenMenu(null)}
                        className="group flex items-center justify-between rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-3 py-2.5 transition-colors hover:border-[#2563eb] hover:bg-[#eff6ff]"
                      >
                        <span className="truncate text-xs font-semibold text-[#0f172a] group-hover:text-[#1d4ed8]">
                          {cat.title}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Right Column: Leading Brands */}
                <div className="lg:col-span-6 lg:border-l lg:border-[#f1f5f9] lg:pl-8">
                  <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-2.5">
                    <span className="text-[11px] font-semibold tracking-[0.16em] text-[#1d4ed8] uppercase">
                      Leading Brands
                    </span>
                    <Link
                      href="/brands"
                      onClick={() => setOpenMenu(null)}
                      className="text-[11px] font-semibold text-[#475569] hover:text-[#1d4ed8]"
                    >
                      All Brands →
                    </Link>
                  </div>

                  <div className="mt-4 grid gap-2 sm:grid-cols-3">
                    {leadingBrands.map((brand) => (
                      <Link
                        key={brand.id}
                        href={`/brands/${brand.slug}`}
                        onClick={() => setOpenMenu(null)}
                        className="group flex items-center gap-2.5 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-2 transition-colors hover:border-[#2563eb] hover:bg-[#eff6ff]"
                      >
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded border border-[#e2e8f0] bg-white p-1">
                          <Image
                            src={brand.logo}
                            alt={`${brand.name} logo`}
                            width={24}
                            height={24}
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-[11px] font-semibold text-[#0f172a] group-hover:text-[#1d4ed8]">
                            {brand.name}
                          </div>
                          <div className="text-[10px] text-[#64748b]">
                            {brand.sector}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#e2e8f0] bg-[#f8fafc] px-6 py-3 text-xs">
                <span className="text-[#475569]">
                  Need cross-referencing or a multi-line BOM quote?
                </span>
                <div className="flex items-center gap-5">
                  <Link
                    href="/products"
                    onClick={() => setOpenMenu(null)}
                    className="font-semibold text-[#0f172a] hover:text-[#1d4ed8]"
                  >
                    Full Product Catalogue →
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setOpenMenu(null)}
                    className="font-semibold text-[#1d4ed8] hover:underline"
                  >
                    Submit RFQ →
                  </Link>
                </div>
              </div>
            </motion.div>
          ) : openMenu === "brands" ? (
            <motion.div
              key="brands-dropdown"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => handleOpenMenu("brands")}
              onMouseLeave={scheduleCloseMenu}
              className="absolute top-full right-4 left-4 z-50 mt-0 hidden overflow-hidden rounded-b-2xl border border-[#e2e8f0] bg-white shadow-[0_20px_45px_rgba(15,23,42,0.12)] md:block lg:right-8 lg:left-8"
            >
              <div className="p-6">
                <div className="flex items-center justify-between border-b border-[#f1f5f9] pb-2.5">
                  <span className="text-[11px] font-semibold tracking-[0.16em] text-[#1d4ed8] uppercase">
                    Supported OEM Brands
                  </span>
                  <Link
                    href="/brands"
                    onClick={() => setOpenMenu(null)}
                    className="text-[11px] font-semibold text-[#475569] hover:text-[#1d4ed8]"
                  >
                    Explore More Brands →
                  </Link>
                </div>

                <div className="mt-4 grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
                  {allDropdownBrands.map((brand) => {
                    const hasParts = brand.liveProductCount > 0;
                    return (
                      <Link
                        key={brand.id}
                        href={`/brands/${brand.slug}`}
                        onClick={() => setOpenMenu(null)}
                        className="group flex items-center gap-2.5 rounded-lg border border-[#e2e8f0] bg-[#f8fafc] px-2.5 py-2 transition-colors hover:border-[#2563eb] hover:bg-[#eff6ff]"
                      >
                        <div className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded border border-[#e2e8f0] bg-white p-1">
                          <Image
                            src={brand.logo}
                            alt={`${brand.name} logo`}
                            width={24}
                            height={24}
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="truncate text-[11px] font-semibold text-[#0f172a] group-hover:text-[#1d4ed8]">
                            {brand.name}
                          </div>
                          <div className="text-[10px] text-[#64748b]">
                            {hasParts ? brand.sector : "Quote on RFQ"}
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#e2e8f0] bg-[#f8fafc] px-6 py-3 text-xs">
                <span className="text-[#475569]">
                  Sourcing genuine OEM spares and legacy replacements across global OEM brands.
                </span>
                <div className="flex items-center gap-5">
                  <Link
                    href="/brands"
                    onClick={() => setOpenMenu(null)}
                    className="font-semibold text-[#0f172a] hover:text-[#1d4ed8]"
                  >
                    Explore More Brands →
                  </Link>
                  <Link
                    href="/contact"
                    onClick={() => setOpenMenu(null)}
                    className="font-semibold text-[#1d4ed8] hover:underline"
                  >
                    Request Brand Quote →
                  </Link>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Mobile Menu */}
      {mobileOpen ? (
        <div className="border-t border-[#e2e8f0] bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {SITE_NAV_LINKS.map((item) => {
              if (item.href === "/products") {
                return (
                  <div key={item.href} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Link
                        href="/products"
                        onClick={() => setMobileOpen(false)}
                        className="py-1 text-sm font-medium text-[#0f172a] hover:text-[#1d4ed8]"
                      >
                        Products
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileProductsOpen((p) => !p)}
                        className="px-2 py-1 text-xs font-semibold text-[#1d4ed8]"
                      >
                        {mobileProductsOpen ? "−" : "+"}
                      </button>
                    </div>
                    {mobileProductsOpen ? (
                      <div className="space-y-1.5 border-l border-[#e2e8f0] pl-3 text-xs text-[#475569]">
                        <Link
                          href="/categories"
                          onClick={() => setMobileOpen(false)}
                          className="block py-1 hover:text-[#1d4ed8]"
                        >
                          Browse by Category
                        </Link>
                        <Link
                          href="/brands"
                          onClick={() => setMobileOpen(false)}
                          className="block py-1 hover:text-[#1d4ed8]"
                        >
                          Leading Brands
                        </Link>
                      </div>
                    ) : null}
                  </div>
                );
              }
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-1 text-sm font-medium text-[#0f172a] hover:text-[#1d4ed8]"
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={buildQuoteMailtoHref()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-block rounded-lg bg-[#1d4ed8] px-4 py-2.5 text-center text-xs font-semibold tracking-wider text-white uppercase"
            >
              Request a Quote
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
