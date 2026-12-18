import Image from "next/image";
import Link from "next/link";
import { SocialLinks } from "./SocialLinks";
import { buildQuoteMailtoHref } from "@/lib";

export function Footer() {
  return (
    <footer className="border-t border-[#1e3a5f] bg-[#0b2545] bg-gradient-to-b from-[#0b2545] to-[#081b34] text-[#cbd5e1]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="min-w-0">
            <Link
              href="/"
              className="inline-flex items-center rounded-xl bg-white px-4 py-2.5 shadow-sm"
            >
              <Image
                src="/images/Logo.webp"
                alt="AllCompo Industrial Sourcing"
                width={260}
                height={60}
                className="h-14 w-auto shrink-0 object-contain"
              />
            </Link>
            <p className="mt-4 text-xs leading-6 text-[#94a3b8]">
              Technical industrial sourcing and OEM spare parts procurement across rotating
              machinery, automation switchgear, valves, and precision instrumentation.
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#244e85] bg-[#0f2c52] px-3 py-1.5 text-[11px] font-semibold text-[#93c5fd]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#38bdf8]" />
              <span>ISO 9001 Traceable Supply Channels</span>
            </div>
            <SocialLinks className="mt-5" />
          </div>

          {/* Navigation */}
          <div className="min-w-0">
            <h3 className="text-[11px] font-bold tracking-[0.16em] text-[#60a5fa] uppercase">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <Link href="/about" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="transition-colors hover:text-white">
                  Products Catalogue
                </Link>
              </li>
              <li>
                <Link href="/categories" className="transition-colors hover:text-white">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/brands" className="transition-colors hover:text-white">
                  OEM Brands
                </Link>
              </li>
              <li>
                <Link href="/blog" className="transition-colors hover:text-white">
                  Engineering Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="min-w-0">
            <h3 className="text-[11px] font-bold tracking-[0.16em] text-[#60a5fa] uppercase">
              Core Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs">
              <li>
                <Link href="/category/industrial" className="transition-colors hover:text-white">
                  Industrial Equipment
                </Link>
              </li>
              <li>
                <Link
                  href="/category/electromechanical"
                  className="transition-colors hover:text-white"
                >
                  Electromechanical
                </Link>
              </li>
              <li>
                <Link href="/category/electronic" className="transition-colors hover:text-white">
                  Electronic Components
                </Link>
              </li>
              <li>
                <Link href="/category/aviation" className="transition-colors hover:text-white">
                  Aviation &amp; Turbine Parts
                </Link>
              </li>
              <li>
                <Link href="/html-sitemap" className="transition-colors hover:text-white">
                  HTML Sitemap
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct RFQ */}
          <div className="min-w-0">
            <h3 className="text-[11px] font-bold tracking-[0.16em] text-[#60a5fa] uppercase">
              Engineering Desk
            </h3>
            <p className="mt-4 text-xs leading-6 text-[#94a3b8]">
              Need datasheet verification or urgent multi-SKU BOM pricing?
            </p>
            <a
              href={buildQuoteMailtoHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block text-xs font-semibold text-white hover:text-[#60a5fa]"
            >
              quotes@allcompo.com
            </a>
            <div className="mt-4">
              <a
                href={buildQuoteMailtoHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2563eb] px-4 py-2.5 text-xs font-semibold tracking-wider text-white uppercase shadow-sm transition-colors hover:bg-[#1d4ed8]"
              >
                <span>Request Quotation</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#1e3a5f] pt-6 text-[11px] text-[#94a3b8] sm:flex-row sm:items-center">
          <p>© 2026 AllCompo Industrial Sourcing. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <a
              href={buildQuoteMailtoHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Custom RFQ
            </a>
            <Link href="/html-sitemap" className="hover:text-white">
              Sitemap
            </Link>
            <Link href="/contact" className="hover:text-white">
              Support
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
