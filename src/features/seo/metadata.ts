import type { Metadata } from "next";
import { SITE_CONFIG, buildAbsoluteUrl } from "./config";

interface BuildMetadataOptions {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  noIndex?: boolean;
  keywords?: string[];
}

/** Generates consistent canonical, OpenGraph, Twitter, and robots metadata per route. */
export function buildMetadata({
  title,
  description,
  path,
  image = SITE_CONFIG.defaultOgImage,
  type = "website",
  noIndex = false,
  keywords,
}: BuildMetadataOptions): Metadata {
  const canonicalUrl = buildAbsoluteUrl(path);
  const imageUrl = image.startsWith("http") ? image : buildAbsoluteUrl(image);

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      type,
      locale: "en_US",
      images: [
        {
          url: imageUrl,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}
