export const PRODUCT_BOX_IMAGE = "/images/product-box.webp";

/** Resolves the standard AllCompo packaging image for an indexed product card. */
export function getProductImage(categorySlug: string, partNumber: string): string {
  void categorySlug;
  void partNumber;
  return PRODUCT_BOX_IMAGE;
}
