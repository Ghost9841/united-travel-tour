
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/booking-success",
          "/booknow",
          "/checkout/",
          "/enquiry",
          "/file-upload",
        ],
      },
    ],
    sitemap: "https://www.unitedtravels.co.uk/sitemap.xml",
    host: "https://www.unitedtravels.co.uk",
  };
}
