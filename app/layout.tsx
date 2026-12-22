
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import ClickSpark from "@/components/ClickSpark";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://www.unitedtravels.co.uk";
const SITE_NAME = "United Travel & Tours";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  // Basic SEO
  title: {
    default: "United Travel & Tours | Your Travel Partner",
    template: "%s | United Travel & Tours",
  },

  description:
    "Discover travel opportunities with United Travel & Tours. Explore holiday packages, travel destinations, hotels, special offers and travel services.",

  applicationName: SITE_NAME,

  keywords: [
    "United Travel & Tours",
    "United Travels",
    "travel agency",
    "travel and tours",
    "holiday packages",
    "travel destinations",
    "hotel bookings",
    "special travel offers",
    "international travel",
    "travel services",
  ],

  authors: [
    {
      name: SITE_NAME,
      url: SITE_URL,
    },
  ],

  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "travel",

  // Canonical URL
  alternates: {
    canonical: "/",
  },

  // Website icons
  icons: {
    icon: [
      {
        url: "/unitedtravellogo300x300pxfull-01.svg",
        type: "image/svg+xml",
      },
    ],
    shortcut: "/unitedtravellogo300x300pxfull-01.svg",
  },

  // Open Graph - Facebook, WhatsApp, LinkedIn, etc.
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "United Travel & Tours | Your Travel Partner",
    description:
      "Explore destinations, discover holiday packages, find hotels and enjoy travel opportunities with United Travel & Tours.",
    images: [
      {
        url: "/blog.jpg",
        alt: "United Travel & Tours - Travel and Tourism",
      },
    ],
  },

  // Twitter / X
  twitter: {
    card: "summary_large_image",
    title: "United Travel & Tours | Your Travel Partner",
    description:
      "Explore destinations, holiday packages, hotels and special travel offers with United Travel & Tours.",
    images: ["/blog.jpg"],
  },

  // Search engine indexing
  robots: {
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

  // Browser compatibility
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <head>
          <script
            async
            src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9634961902396497"
            crossOrigin="anonymous"
          />
        </head>

        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <ClickSpark
            sparkColor="#36454F"
            sparkSize={10}
            sparkRadius={15}
            sparkCount={8}
            duration={400}
          >
            {children}

            <Script id="tawk-to" strategy="afterInteractive">
              {`
                var Tawk_API = Tawk_API || {};
                var Tawk_LoadStart = new Date();

                (function () {
                  var s1 = document.createElement("script");
                  var s0 = document.getElementsByTagName("script")[0];

                  s1.async = true;
                  s1.src = "https://embed.tawk.to/698090bf23b2011c36edddaf/1jgf3areo";
                  s1.charset = "UTF-8";
                  s1.setAttribute("crossorigin", "*");

                  s0.parentNode.insertBefore(s1, s0);
                })();
              `}
            </Script>
          </ClickSpark>

          <Toaster position="top-right" richColors />
        </body>
      </html>
    </ClerkProvider>
  );
}
