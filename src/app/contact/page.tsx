import { Suspense } from "react";
import type { Metadata } from "next";
import { ContactSectionClient } from "@/features/contact";
import {
  JsonLd,
  buildBreadcrumbSchema,
  buildMetadata,
  buildWebPageSchema,
} from "@/features/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Procurement Desk | AllCompo",
  description:
    "Reach out to AllCompo Industrial Sourcing for quotations, OEM part verification, or supplier coordination.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main>
      <JsonLd
        data={[
          buildWebPageSchema({
            type: "ContactPage",
            title: "Contact Procurement Desk | AllCompo",
            description:
              "Reach out to AllCompo Industrial Sourcing for quotations, OEM part verification, or supplier coordination.",
            path: "/contact",
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-xs text-[#6d737f] sm:px-6 lg:px-8">
            Loading procurement desk form...
          </div>
        }
      >
        <ContactSectionClient />
      </Suspense>
    </main>
  );
}
