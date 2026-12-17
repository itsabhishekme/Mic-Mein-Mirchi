
import type { Metadata } from "next";

// Home Components
import Hero from "@/components/home/Hero";
import AboutComedian from "@/components/home/AboutComedian";
import FeaturedComedy from "@/components/home/FeaturedComedy";
import LatestVideos from "@/components/home/LatestVideos";
import TrendingReels from "@/components/home/TrendingReels";
import UpcomingShows from "@/components/home/UpcomingShows";
import ComedySpecials from "@/components/home/ComedySpecials";
import ComedyCategories from "@/components/home/ComedyCategories";
import PunchlineOfTheDay from "@/components/home/PunchlineOfTheDay";
import BehindTheScenes from "@/components/home/BehindTheScenes";
import GalleryPreview from "@/components/home/GalleryPreview";
import SocialMedia from "@/components/home/SocialMedia";
import Testimonials from "@/components/home/Testimonials";
import Newsletter from "@/components/home/Newsletter";
import FAQ from "@/components/home/FAQ";
import CTA from "@/components/home/CTA";

// Website Configuration
const siteName = "Mic Mein Mirchi";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  "http://localhost:3000";

const siteDescription =
  "Mic Mein Mirchi by Abhishek Shrivastava is a stand-up comedy and entertainment platform featuring Hindi comedy, desi humour, observational comedy, social satire, funny reels, comedy specials and live shows.";

// SEO Metadata
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    absolute:
      "Mic Mein Mirchi | Stand-Up Comedy by Abhishek Shrivastava",
  },

  description: siteDescription,

  applicationName: siteName,

  keywords: [
    "Mic Mein Mirchi",
    "Abhishek Shrivastava",
    "Stand Up Comedy",
    "Hindi Stand Up Comedy",
    "Indian Stand Up Comedy",
    "Desi Comedy",
    "Hindi Comedy",
    "Indian Comedy",
    "Comedy Videos",
    "Funny Videos",
    "Comedy Reels",
    "Funny Shorts",
    "Observational Comedy",
    "Social Satire",
    "Relatable Comedy",
    "Comedy Shows",
    "Live Comedy",
    "Comedy Specials",
    "Comedy Entertainment",
    "Indian Comedian",
    "Funny Punchlines",
    "Comedy Club",
    "Hindi Humour",
    "Desi Humour",
    "Everyday Life Comedy",
    "Corporate Comedy",
    "Family Comedy",
    "Mic Mein Mirchi Comedy",
    "Sach Bhi Satire Bhi Mirchi Bhi",
  ],

  authors: [
    {
      name: "Abhishek Shrivastava",
    },
  ],

  creator: "Abhishek Shrivastava",

  publisher: siteName,

  category: "Entertainment",

  alternates: {
    canonical: "/",
  },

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

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",

    siteName: siteName,

    title:
      "Mic Mein Mirchi | Sach Bhi, Satire Bhi, Mirchi Bhi!",

    description: siteDescription,

    images: [
      {
        url: "/images/banners/hero-banner.webp",
        alt: "Mic Mein Mirchi Stand-Up Comedy",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Mic Mein Mirchi | Stand-Up Comedy & Desi Humour",

    description: siteDescription,

    images: [
      "/images/banners/hero-banner.webp",
    ],
  },

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

// Structured Data
const structuredData = {
  "@context": "https://schema.org",

  "@graph": [
    {
      "@type": "Organization",

      "@id": `${siteUrl}/#organization`,

      name: siteName,

      url: siteUrl,

      logo: `${siteUrl}/images/logo/logo.png`,

      description: siteDescription,

      slogan: "Sach Bhi, Satire Bhi, Mirchi Bhi!",

      founder: {
        "@type": "Person",
        name: "Abhishek Shrivastava",
      },

      sameAs: [
        process.env.NEXT_PUBLIC_YOUTUBE_URL,
        process.env.NEXT_PUBLIC_FACEBOOK_URL,
        process.env.NEXT_PUBLIC_INSTAGRAM_URL,
      ].filter(Boolean),
    },

    {
      "@type": "WebSite",

      "@id": `${siteUrl}/#website`,

      url: siteUrl,

      name: siteName,

      description: siteDescription,

      inLanguage: ["en-IN", "hi-IN"],

      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },

    {
      "@type": "WebPage",

      "@id": `${siteUrl}/#homepage`,

      url: siteUrl,

      name: "Mic Mein Mirchi - Official Website",

      description: siteDescription,

      isPartOf: {
        "@id": `${siteUrl}/#website`,
      },

      about: {
        "@id": `${siteUrl}/#organization`,
      },
    },
  ],
};

// Homepage
export default function HomePage() {
  return (
    <>
      {/* SEO STRUCTURED DATA */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      {/* MAIN HOMEPAGE */}

      <main
        id="main-content"
        className="
          relative
          isolate
          min-h-screen
          overflow-x-hidden
          bg-[#080808]
          text-white
          selection:bg-red-600
          selection:text-white
        "
      >

        {/* GLOBAL BACKGROUND EFFECTS */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-0
            -z-10
            overflow-hidden
          "
        >
          {/* Red Glow */}

          <div
            className="
              absolute
              -left-48
              top-0
              h-[600px]
              w-[600px]
              rounded-full
              bg-red-600/10
              blur-[150px]
            "
          />

          {/* Orange Glow */}

          <div
            className="
              absolute
              -right-48
              top-[25%]
              h-[600px]
              w-[600px]
              rounded-full
              bg-orange-600/10
              blur-[150px]
            "
          />

          {/* Yellow Glow */}

          <div
            className="
              absolute
              -left-40
              top-[55%]
              h-[500px]
              w-[500px]
              rounded-full
              bg-yellow-500/5
              blur-[140px]
            "
          />

          {/* Bottom Red Glow */}

          <div
            className="
              absolute
              -right-40
              bottom-0
              h-[600px]
              w-[600px]
              rounded-full
              bg-red-600/10
              blur-[160px]
            "
          />
        </div>

        {/* 01. HERO SECTION */}

        <section id="hero">
          <Hero />
        </section>

        {/* 02. ABOUT COMEDIAN */}

        <section id="about-comedian">
          <AboutComedian />
        </section>

        {/* 03. FEATURED COMEDY */}

        <section id="featured-comedy">
          <FeaturedComedy />
        </section>

        {/* 04. LATEST COMEDY VIDEOS */}

        <section id="latest-videos">
          <LatestVideos />
        </section>

        {/* 05. TRENDING REELS & SHORTS */}

        <section id="trending-reels">
          <TrendingReels />
        </section>

        {/* 06. COMEDY CATEGORIES */}

        <section id="comedy-categories">
          <ComedyCategories />
        </section>

        {/* 07. PUNCHLINE OF THE DAY */}

        <section id="punchline-of-the-day">
          <PunchlineOfTheDay />
        </section>

        {/* 08. COMEDY SPECIALS */}

        <section id="comedy-specials">
          <ComedySpecials />
        </section>

        {/* 09. UPCOMING LIVE SHOWS */}

        <section id="upcoming-shows">
          <UpcomingShows />
        </section>

        {/* 10. BEHIND THE SCENES */}

        <section id="behind-the-scenes">
          <BehindTheScenes />
        </section>

        {/* 11. GALLERY PREVIEW */}

        <section id="gallery">
          <GalleryPreview />
        </section>

        {/* 12. AUDIENCE TESTIMONIALS */}

        <section id="testimonials">
          <Testimonials />
        </section>

        {/* 13. SOCIAL MEDIA */}

        <section id="social-media">
          <SocialMedia />
        </section>

        {/* 14. NEWSLETTER */}

        <section id="newsletter">
          <Newsletter />
        </section>

        {/* 15. FREQUENTLY ASKED QUESTIONS */}

        <section id="faq">
          <FAQ />
        </section>

        {/* 16. CALL TO ACTION */}

        <section id="call-to-action">
          <CTA />
        </section>

      </main>
    </>
  );
}
