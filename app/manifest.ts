import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",

    name: "Mic Mein Mirchi - Stand-Up Comedy",

    short_name: "Mic Mein Mirchi",

    description:
      "Mic Mein Mirchi is a stand-up comedy and entertainment platform by Abhishek Shrivastava, featuring desi humour, comedy videos, reels, observational comedy, social satire and live shows. Sach Bhi, Satire Bhi, Mirchi Bhi!",

    start_url: "/",

    scope: "/",

    display: "standalone",

    display_override: [
      "standalone",
      "minimal-ui",
      "browser",
    ],

    orientation: "any",

    background_color: "#0A0A0A",

    theme_color: "#FF2020",

    lang: "en-IN",

    dir: "ltr",

    categories: [
      "entertainment",
      "lifestyle",
      "social",
    ],

    prefer_related_applications: false,

    icons: [
      {
        src: "/icons/icon-72x72.png",
        sizes: "72x72",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-96x96.png",
        sizes: "96x96",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-128x128.png",
        sizes: "128x128",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-144x144.png",
        sizes: "144x144",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-152x152.png",
        sizes: "152x152",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-384x384.png",
        sizes: "384x384",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/maskable-icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/maskable-icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],

    shortcuts: [
      {
        name: "Watch Stand-Up Comedy",
        short_name: "Stand-Up",
        description: "Explore stand-up comedy performances.",
        url: "/stand-up",
        icons: [
          {
            src: "/icons/standup-96x96.png",
            sizes: "96x96",
            type: "image/png",
          },
        ],
      },
      {
        name: "Watch Comedy Videos",
        short_name: "Videos",
        description: "Watch the latest comedy videos.",
        url: "/videos",
        icons: [
          {
            src: "/icons/videos-96x96.png",
            sizes: "96x96",
            type: "image/png",
          },
        ],
      },
      {
        name: "Watch Reels and Shorts",
        short_name: "Reels",
        description: "Enjoy short comedy and funny reels.",
        url: "/reels",
        icons: [
          {
            src: "/icons/reels-96x96.png",
            sizes: "96x96",
            type: "image/png",
          },
        ],
      },
      {
        name: "Upcoming Comedy Shows",
        short_name: "Shows",
        description: "Discover upcoming live comedy shows.",
        url: "/shows",
        icons: [
          {
            src: "/icons/shows-96x96.png",
            sizes: "96x96",
            type: "image/png",
          },
        ],
      },
      {
        name: "Book a Comedy Show",
        short_name: "Booking",
        description: "Book a Mic Mein Mirchi comedy performance.",
        url: "/booking",
        icons: [
          {
            src: "/icons/booking-96x96.png",
            sizes: "96x96",
            type: "image/png",
          },
        ],
      },
    ],
  };
}