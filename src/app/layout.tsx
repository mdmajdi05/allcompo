import { Suspense } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import { AppProviders, Footer, Header } from "@/components/common";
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
  metadataBase: new URL(getSiteUrl()),
  verification: {
    google: "S6wtJKJcjFWV3TvpIFdJDA4cI635RyzvuzxsaCw0feM",
    other: {
      "msvalidate.01": "49F1D9786DD0EE7E989DEA3F617D7A53",
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const allBrands = getBrandsWithLiveCounts();
  const headerBrands = [...allBrands]
    .sort((a, b) => b.liveProductCount - a.liveProductCount || a.name.localeCompare(b.name))
    .slice(0, 40);

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f4f7fb] font-sans text-[#0f172a]">
        {/* Google Tag Manager */}
        <Script id="gtm-script" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-PSZMSMHN');`}
        </Script>

        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PSZMSMHN"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* Microsoft Clarity */}
        <Script id="ms-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "zuyz8gu095");`}
        </Script>

        <JsonLd data={[buildOrganizationSchema(), buildWebSiteSchema()]} />
        <AppProviders>
          <Suspense fallback={<div className="h-16 border-b border-[#e2e8f0] bg-white" />}>
            <Header brands={headerBrands} />
          </Suspense>
          <div className="flex-1">{children}</div>
          <Footer />
        </AppProviders>
      </body>
    </html>
  );
}