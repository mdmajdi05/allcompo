import type { Metadata } from "next";
import { NotFoundDirectoryView } from "@/components/common";
import { buildMetadata } from "@/features/seo";

export const metadata: Metadata = buildMetadata({
  title: "404 Page Not Found | AllCompo",
  description:
    "The requested page or reference was not found. Browse verified industrial products, categories, and supported OEM brands.",
  path: "/404",
  noIndex: true,
});

export default function Custom404Page() {
  return <NotFoundDirectoryView />;
}
