import type { Metadata } from "next";

const SITE_URL = "https://www.unitedtravels.co.uk";
const SITE_NAME = "United Travel & Tours";

interface SEOOptions {
  title: string;
  description?: string;
  path: string;
  image?: string;
  noIndex?: boolean;
}

export function createMetadata({
  title,
  description = "Explore destinations, travel packages, hotels and special offers with United Travel & Tours.",
  path,
  image = "/blog.jpg",
  noIndex = false,
}: SEOOptions): Metadata {
  const url = `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

  return {
    title,
    description,

    alternates: {
      canonical: url,
    },

    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },

    robots: noIndex
      ? {
          index: false,
          follow: true,
        }
      : {
          index: true,
          follow: true,
        },
  };
}