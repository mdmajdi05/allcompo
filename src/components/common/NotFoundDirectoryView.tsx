import Image from "next/image";
import Link from "next/link";
import { BRAND_DIRECTORY, CATALOG_CATEGORIES, CATALOG_PRODUCTS } from "@/data";
import { buildQuoteMailtoHref } from "@/lib";

export function NotFoundDirectoryView() {
  const featuredProducts = CATALOG_PRODUCTS.slice(0, 6);
  const categories = CATALOG_CATEGORIES;
  const featuredBrands = BRAND_DIRECTORY.filter((b) => b.slug !== "various").slice(0, 18);

  return (
    <main className="min-h-screen bg-[#f8fafc] pb-20 text-[#0f172a]">
      {/* Hero Banner */}
      <section className="border-b border-[#dbeafe] bg-gradient-to-b from-[#eaf2ff] via-[#f5f8ff] to-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#bfdbfe] bg-white px-3.5 py-1 text-[11px] font-bold tracking-[0.18em] text-[#1d4ed8] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1d4ed8]" />
              Error 404 · Page Not Found
            </span>

            <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#0b2545] sm:text-5xl">
              We couldn&rsquo;t find that page or search reference.
            </h1>

            <p className="mt-4 text-sm leading-6 text-[#475569] sm:text-base">
              The URL, category, or manufacturer name you entered may have moved or does not match
              an indexed directory entry. Search our MPN catalogue below or jump straight to our
              verified Products, Categories, and OEM Brands.
            </p>

            {/* Quick Part Search */}
            <form
              action="/products"
              method="get"
              className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center"
            >
              <input
                type="text"
                name="q"
                placeholder="Search any OEM part number, MPN, or component keyword..."
                className="h-11 flex-1 rounded-xl border border-[#cbd5e1] bg-white px-4 text-sm text-[#0f172a] shadow-xs outline-none transition focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#1d4ed8]/20"
              />
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-[#1d4ed8] px-6 text-xs font-semibold tracking-wider text-white uppercase shadow-xs transition hover:bg-[#1e40af]"
              >
                Search Catalogue
              </button>
            </form>

            {/* Primary Navigation Links */}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-lg bg-[#0b2545] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1d4ed8]"
              >
                Back to Home
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center rounded-lg border border-[#cbd5e1] bg-white px-4 py-2.5 text-xs font-semibold text-[#0f172a] transition hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
              >
                Browse All Products
              </Link>
              <a
                href={buildQuoteMailtoHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-[#bfdbfe] bg-[#eff6ff] px-4 py-2.5 text-xs font-semibold text-[#1d4ed8] transition hover:bg-[#dbeafe]"
              >
                Request Custom Quote
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-16 px-4 pt-12 sm:px-6 lg:px-8">
        {/* Featured Products */}
        <section aria-labelledby="notfound-products-heading">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e2e8f0] pb-4">
            <div>
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#1d4ed8] uppercase">
                Verified Hardware
              </p>
              <h2
                id="notfound-products-heading"
                className="mt-1 text-2xl font-bold text-[#0b2545]"
              >
                Popular Industrial Products
              </h2>
            </div>
            <Link
              href="/products"
              className="text-xs font-semibold text-[#1d4ed8] hover:underline"
            >
              View All Products →
            </Link>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-xs transition hover:border-[#93c5fd] hover:shadow-md"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#f1f5f9]">
                  <Image
                    src={product.image}
                    alt={product.imageAlt || product.title}
                    width={640}
                    height={400}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                    <span className="text-[#1d4ed8] uppercase">{product.manufacturer}</span>
                    <span className="font-mono text-[#64748b]">{product.mpn}</span>
                  </div>
                  <h3 className="mt-2 line-clamp-2 text-base font-bold text-[#0f172a]">
                    {product.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#64748b]">
                    Category:{" "}
                    <Link
                      href={`/category/${product.categorySlug}`}
                      className="font-medium text-[#334155] hover:text-[#1d4ed8] hover:underline"
                    >
                      {product.category}
                    </Link>
                  </p>
                  <p className="mt-2.5 line-clamp-2 flex-1 text-xs leading-5 text-[#475569]">
                    {product.shortDescription}
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-2.5">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center justify-center rounded-lg border border-[#cbd5e1] bg-white px-3 py-2 text-xs font-semibold text-[#0f172a] transition hover:border-[#1d4ed8] hover:text-[#1d4ed8]"
                    >
                      View Details
                    </Link>
                    <a
                      href={buildQuoteMailtoHref({
                        mpn: product.mpn,
                        title: product.title,
                        brand: product.manufacturer,
                        category: product.category,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-lg bg-[#0b2545] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#1d4ed8]"
                    >
                      Request a Quote
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* System Categories */}
        <section aria-labelledby="notfound-categories-heading">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e2e8f0] pb-4">
            <div>
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#1d4ed8] uppercase">
                System Taxonomy
              </p>
              <h2
                id="notfound-categories-heading"
                className="mt-1 text-2xl font-bold text-[#0b2545]"
              >
                Browse All Categories
              </h2>
            </div>
            <Link
              href="/categories"
              className="text-xs font-semibold text-[#1d4ed8] hover:underline"
            >
              Open Categories Hub →
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                className="group flex items-start gap-3.5 rounded-xl border border-[#e2e8f0] bg-white p-4 shadow-xs transition hover:border-[#93c5fd] hover:bg-[#f8fbff]"
              >
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-[#e2e8f0] bg-[#f1f5f9]">
                  <Image
                    src={cat.image}
                    alt={cat.imageAlt || cat.title}
                    width={96}
                    height={96}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-bold text-[#0f172a] group-hover:text-[#1d4ed8]">
                    {cat.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#64748b]">
                    Explore system parts
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Supported OEM Brands */}
        <section aria-labelledby="notfound-brands-heading">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e2e8f0] pb-4">
            <div>
              <p className="text-[11px] font-bold tracking-[0.18em] text-[#1d4ed8] uppercase">
                Manufacturer Directory
              </p>
              <h2
                id="notfound-brands-heading"
                className="mt-1 text-2xl font-bold text-[#0b2545]"
              >
                Leading OEM Brands
              </h2>
            </div>
            <Link
              href="/brands"
              className="text-xs font-semibold text-[#1d4ed8] hover:underline"
            >
              Explore More Brands →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {featuredBrands.map((brand) => (
              <Link
                key={brand.id}
                href={`/brands/${brand.slug}`}
                className="group flex flex-col items-center justify-center rounded-xl border border-[#e2e8f0] bg-white p-4 text-center shadow-xs transition hover:border-[#93c5fd] hover:bg-[#f8fbff]"
              >
                <div className="flex h-10 w-full items-center justify-center">
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    width={110}
                    height={32}
                    className="max-h-8 max-w-[110px] object-contain"
                  />
                </div>
                <p className="mt-2.5 truncate text-xs font-semibold text-[#0f172a] group-hover:text-[#1d4ed8]">
                  {brand.name}
                </p>
                <p className="mt-0.5 truncate text-[10px] text-[#64748b]">{brand.sector}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
