
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { Inter, Poppins } from "next/font/google";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ScrollToTop from "@/components/layout/ScrollToTop";

import "./globals.css";

/* ========================================
   GOOGLE FONTS
======================================== */

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

/* ========================================
   WEBSITE CONFIGURATION
======================================== */

const siteName = "Mic Mein Mirchi";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "http://localhost:3000";

const authorName = "Abhishek Shrivastava";

const siteTitle =
  "Mic Mein Mirchi | Stand-Up Comedy, Desi Humour & Satire";

const siteDescription =
  "Mic Mein Mirchi is an Indian comedy platform featuring stand-up comedy, desi humour, observational comedy, relatable stories, social satire, comedy reels, shorts and live comedy shows. Sach Bhi, Satire Bhi, Mirchi Bhi!";

/* ========================================
   SEO METADATA
======================================== */

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: siteTitle,
    template: "%s | Mic Mein Mirchi",
  },

  description: siteDescription,

  applicationName: siteName,

  keywords: [
    "Mic Mein Mirchi",
    "Abhishek Shrivastava",
    "Stand Up Comedy",
    "Indian Stand Up Comedy",
    "Hindi Comedy",
    "Hinglish Comedy",
    "Desi Comedy",
    "Indian Comedy",
    "Comedy Club",
    "Comedy Videos",
    "Comedy Reels",
    "Comedy Shorts",
    "Funny Videos",
    "Funny Reels",
    "Relatable Comedy",
    "Observational Comedy",
    "Social Satire",
    "Live Comedy",
    "Comedy Shows",
    "Comedy Specials",
    "Comedy Entertainment",
    "Indian Comedian",
    "Hindi Stand Up Comedy",
    "Corporate Comedy",
    "Family Comedy",
    "Everyday Life Comedy",
    "Comedy Content Creator",
    "Comedy Storytelling",
    "Stand Up Comedian",
    "Sach Bhi Satire Bhi Mirchi Bhi",
  ],

  authors: [
    {
      name: authorName,
    },
  ],

  creator: authorName,

  publisher: siteName,

  category: "Entertainment",

  classification: "Stand-Up Comedy and Entertainment",

  /* ========================================
     SEARCH ENGINE ROBOTS
  ======================================== */

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  /* ========================================
     OPEN GRAPH METADATA
     FACEBOOK, WHATSAPP & LINKEDIN
  ======================================== */

  openGraph: {
    type: "website",

    locale: "en_IN",

    siteName: siteName,

    title: siteTitle,

    description: siteDescription,

    images: [
      {
        url: "/images/banners/hero-banner.webp",
        alt: "Mic Mein Mirchi - Stand-Up Comedy",
      },
    ],
  },

  /* ========================================
     TWITTER / X METADATA
  ======================================== */

  twitter: {
    card: "summary_large_image",

    title: siteTitle,

    description: siteDescription,

    images: [
      "/images/banners/hero-banner.webp",
    ],
  },

  /* ========================================
     WEBSITE ICONS
  ======================================== */

  icons: {
    icon: [
      {
        url: "/favicon.ico",
      },
      {
        url: "/images/logo/logo.png",
        type: "image/png",
      },
    ],

    shortcut: "/favicon.ico",

    apple: "/images/logo/logo.png",
  },

  /* ========================================
     WEB APP MANIFEST
  ======================================== */

  manifest: "/manifest.webmanifest",

  /* ========================================
     APPLE WEB APP
  ======================================== */

  appleWebApp: {
    capable: true,
    title: siteName,
    statusBarStyle: "black-translucent",
  },

  /* ========================================
     FORMAT DETECTION
  ======================================== */

  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },

  referrer: "strict-origin-when-cross-origin",
};

/* ========================================
   VIEWPORT CONFIGURATION
======================================== */

export const viewport: Viewport = {
  width: "device-width",

  initialScale: 1,

  themeColor: "#0A0A0A",

  colorScheme: "dark",
};

/* ========================================
   ROOT LAYOUT PROPS
======================================== */

interface RootLayoutProps {
  children: ReactNode;
}

/* ========================================
   ROOT LAYOUT
======================================== */

export default function RootLayout({
  children,
}: Readonly<RootLayoutProps>) {
  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${poppins.variable} scroll-smooth`}
    >
      <body
        className="
          min-h-screen
          bg-[#0A0A0A]
          font-sans
          text-white
          antialiased
          selection:bg-red-600
          selection:text-white
        "
      >
        {/* ACCESSIBILITY SKIP LINK */}

        <a
          href="#main-content"
          className="
            sr-only
            focus:not-sr-only
            focus:fixed
            focus:left-4
            focus:top-4
            focus:z-[9999]
            focus:rounded-xl
            focus:bg-red-600
            focus:px-6
            focus:py-3
            focus:font-bold
            focus:text-white
          "
        >
          Skip to main content
        </a>

        {/* WEBSITE WRAPPER */}

        <div className="relative flex min-h-screen flex-col">

          {/* GLOBAL HEADER */}

          <Header />

          {/* MAIN WEBSITE CONTENT */}

          <main
            id="main-content"
            className="relative flex-1"
          >
            {children}
          </main>

          {/* GLOBAL FOOTER */}

          <Footer />

          {/* SCROLL TO TOP BUTTON */}

          <ScrollToTop />

        </div>
      </body>
    </html>
  );
}
