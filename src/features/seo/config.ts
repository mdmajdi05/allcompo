export const SITE_CONFIG = {
  name: "AllCompo Industrial Sourcing",
  shortName: "AllCompo",
  tagline: "Precision Industrial Components & Global Sourcing",
  description:
    "Verified OEM spares, industrial automation, process valves, hydraulics, and engineering-led technical quotation support across 11 product categories and 55,670+ components.",
  defaultOgImage: "/opengraph-image.png",
  logoPath: "/images/Logo.webp",
  email: "quotes@allcompo.com",
  phone: "+1 (800) 555-0194",
} as const;

/** Resolves the normalized public origin URL without a trailing slash. */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) {
    return "http://localhost:3000";
  }
  return raw.replace(/\/+$/, "");
}

/** Builds an absolute canonical URL for a relative application path. */
export function buildAbsoluteUrl(path = "/"): string {
  const base = getSiteUrl();
  if (!path || path === "/") {
    return base;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}
