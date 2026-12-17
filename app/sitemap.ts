import type { MetadataRoute } from "next";

/* =========================================
   WEBSITE CONFIGURATION
========================================= */

const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://micmeinmirchi.com"
).replace(/\/+$/, "");

/* =========================================
   SITEMAP CONFIGURATION
========================================= */

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    /* HOME */

    {
      url: `${BASE_URL}/`,
      changeFrequency: "daily",
      priority: 1.0,
    },

    /* ABOUT */

    {
      url: `${BASE_URL}/about`,
      changeFrequency: "monthly",
      priority: 0.9,
    },

    /* STAND-UP COMEDY */

    {
      url: `${BASE_URL}/stand-up`,
      changeFrequency: "weekly",
      priority: 0.9,
    },

    /* COMEDY VIDEOS */

    {
      url: `${BASE_URL}/videos`,
      changeFrequency: "daily",
      priority: 0.9,
    },

    /* REELS AND SHORTS */

    {
      url: `${BASE_URL}/reels`,
      changeFrequency: "daily",
      priority: 0.9,
    },

    /* UPCOMING SHOWS */

    {
      url: `${BASE_URL}/shows`,
      changeFrequency: "daily",
      priority: 0.9,
    },

    /* COMEDY SPECIALS */

    {
      url: `${BASE_URL}/specials`,
      changeFrequency: "weekly",
      priority: 0.9,
    },

    /* GALLERY */

    {
      url: `${BASE_URL}/gallery`,
      changeFrequency: "weekly",
      priority: 0.8,
    },

    /* COMEDY BLOG */

    {
      url: `${BASE_URL}/blog`,
      changeFrequency: "weekly",
      priority: 0.8,
    },

    /* BEHIND THE SCENES */

    {
      url: `${BASE_URL}/behind-the-scenes`,
      changeFrequency: "weekly",
      priority: 0.8,
    },

    /* COMMUNITY */

    {
      url: `${BASE_URL}/community`,
      changeFrequency: "daily",
      priority: 0.8,
    },

    /* BOOK A SHOW */

    {
      url: `${BASE_URL}/booking`,
      changeFrequency: "weekly",
      priority: 0.9,
    },

    /* CONTACT */

    {
      url: `${BASE_URL}/contact`,
      changeFrequency: "monthly",
      priority: 0.7,
    },

    /* PRIVACY POLICY */

    {
      url: `${BASE_URL}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },

    /* TERMS AND CONDITIONS */

    {
      url: `${BASE_URL}/terms-and-conditions`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}