import { Suspense } from "react";
import type { Metadata } from "next";
import { buildMetadata } from "@/features/seo";
import {
  SeoDetailsClient,
  SeoLoginGate,
  collectSeoDetails,
  isSeoAuthConfigured,
  isSeoAuthenticated,
} from "@/features/seo-details";

export const metadata: Metadata = buildMetadata({
  title: "SEO Details | AllCompo",
  description:
    "Protected internal SEO audit dashboard displaying metadata, canonicals, JSON-LD schemas, sitemaps, and technical SEO configurations.",
  path: "/seo-details",
  noIndex: true,
});

async function SeoDetailsGate() {
  const authConfigured = isSeoAuthConfigured();
  const authenticated = await isSeoAuthenticated();

  if (!authenticated) {
    return <SeoLoginGate authConfigured={authConfigured} />;
  }

  const report = collectSeoDetails();
  return <SeoDetailsClient report={report} />;
}

export default function SeoDetailsPage() {
  return (
    <main>
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-xs text-[#64748b] sm:px-6 lg:px-8">
            Checking authorization...
          </div>
        }
      >
        <SeoDetailsGate />
      </Suspense>
    </main>
  );
}
