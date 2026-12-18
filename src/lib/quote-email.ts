export const QUOTE_DESK_EMAIL = "quotes@allcompo.com";

export interface QuoteMailtoOptions {
  mpn?: string;
  title?: string;
  brand?: string;
  category?: string;
}

/**
 * Builds a browser-based Gmail compose URL pre-populated with part, brand, or
 * category details so quotation CTAs open in a new browser tab instead of a desktop client.
 */
export function buildQuoteMailtoHref(options?: QuoteMailtoOptions): string {
  const mpn = options?.mpn?.trim();
  const title = options?.title?.trim();
  const brand = options?.brand?.trim();
  const category = options?.category?.trim();

  const subjectParts = ["Quotation Request"];
  if (mpn) {
    subjectParts.push(`P/N: ${mpn}`);
  } else if (brand) {
    subjectParts.push(brand);
  } else if (title) {
    subjectParts.push(title);
  } else if (category) {
    subjectParts.push(category);
  } else {
    subjectParts.push("AllCompo Industrial Sourcing");
  }

  const bodyLines = [
    "Hello AllCompo Sourcing Desk,",
    "",
    "Please share quotation details (pricing, condition, traceability, and lead time) for:",
    mpn ? `Part Number / MPN: ${mpn}` : null,
    title ? `Component / Reference: ${title}` : null,
    brand ? `Manufacturer / Brand: ${brand}` : null,
    category ? `System Category: ${category}` : null,
    "Required Quantity: ",
    "Delivery Destination: ",
  ].filter((line): line is string => line !== null);

  return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    QUOTE_DESK_EMAIL
  )}&su=${encodeURIComponent(subjectParts.join(" - "))}&body=${encodeURIComponent(
    bodyLines.join("\n")
  )}`;
}
