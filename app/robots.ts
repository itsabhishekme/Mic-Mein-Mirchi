import type { MetadataRoute } from "next";

const BASE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://micmeinmirchi.com"
).replace(/\/+$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",

        allow: "/",

        disallow: [
          "/api/",
          "/admin/",
          "/dashboard/",
          "/private/",
          "/preview/",
          "/auth/",
          "/login/",
          "/register/",
          "/search/",
        ],
      },
    ],

    sitemap: `${BASE_URL}/sitemap.xml`,

    host: BASE_URL,
  };
}