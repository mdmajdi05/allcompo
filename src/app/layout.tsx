import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer, Header } from "@/components/common";
import { getBrandsWithLiveCounts } from "@/data/catalog-feed";
import {
  JsonLd,
  SITE_CONFIG,
  buildMetadata,
  buildOrganizationSchema,
  buildWebSiteSchema,
  getSiteUrl,
} from "@/features/seo";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  ...buildMetadata({
    title: `${SITE_CONFIG.shortName} | ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    path: "/",
    keywords: [
      "industrial spare parts",
      "OEM components",
      "NSN components",
      "request quotation",
      "industrial automation",
      "aviation turbine parts",
      "AllCompo",
    ],
  }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const brands = getBrandsWithLiveCounts();

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f4f7fb] font-sans text-[#0f172a]">
        <JsonLd data={[buildOrganizationSchema(), buildWebSiteSchema()]} />
        <Header brands={brands} />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
