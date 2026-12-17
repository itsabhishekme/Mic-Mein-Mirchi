
import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Clock3,
  Flame,
  Lightbulb,
  Mic2,
  Newspaper,
  PenTool,
  Quote,
  Smile,
  Sparkles,
} from "lucide-react";

import BlogExplorer from "@/components/blog/BlogExplorer";

import {
  getAllBlogs,
  getFeaturedBlog,
  blogCategories,
} from "@/data/blogs";

// ==================================================
// SEO METADATA
// ==================================================

export const metadata: Metadata = {
  title: "Comedy Blog | Mic Mein Mirchi",

  description:
    "Explore the Mic Mein Mirchi comedy journal featuring stand-up comedy, Hindi humour, observational comedy, social satire and behind-the-scenes stories.",

  keywords: [
    "Mic Mein Mirchi",
    "Comedy Blog",
    "Hindi Comedy",
    "Stand-Up Comedy",
    "Indian Comedy",
    "Desi Humour",
    "Social Satire",
    "Comedy Writing",
    "Abhishek Shrivastava",
  ],

  authors: [
    {
      name: "Abhishek Shrivastava",
    },
  ],

  robots: {
    index: true,
    follow: true,
  },
};

// ==================================================
// MAIN BLOG PAGE
// ==================================================

export default function BlogPage() {
  const blogs = getAllBlogs();

  const featuredBlog = getFeaturedBlog();

  const features = [
    {
      icon: BookOpen,
      title: "Comedy Stories",
      description: "Relatable everyday moments",
    },
    {
      icon: PenTool,
      title: "Original Writing",
      description: "Creative comedy perspectives",
    },
    {
      icon: Flame,
      title: "Desi Satire",
      description: "Truth with extra mirchi",
    },
    {
      icon: Smile,
      title: "Everyday Humour",
      description: "Finding laughter in life",
    },
  ];

  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">

      {/* =============================================
          HERO SECTION
      ============================================= */}

      <section className="relative isolate flex min-h-[650px] items-center overflow-hidden">

        {/* BACKGROUND */}

        <div className="absolute inset-0 -z-10 bg-[#080808]" />

        <div className="absolute -left-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-red-700/20 blur-[160px]" />

        <div className="absolute -right-40 bottom-0 -z-10 h-[500px] w-[500px] rounded-full bg-orange-600/15 blur-[160px]" />

        <div
          className="absolute inset-0 -z-10 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
            backgroundSize: "45px 45px",
          }}
        />

        <div className="mx-auto grid w-full max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-12">

          {/* HERO CONTENT */}

          <div>
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-3">

              <Newspaper className="h-5 w-5 text-orange-400" />

              <span className="text-xs font-black uppercase tracking-[0.25em] text-orange-400">
                Mic Mein Mirchi Journal
              </span>

            </div>

            <h1 className="text-6xl font-black leading-[0.95] tracking-tight sm:text-7xl xl:text-9xl">
              STORIES.

              <span className="block bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
                SATIRE.
              </span>

              <span className="block">
                MIRCHI.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-neutral-400">
              हर कहानी में थोड़ा सच, थोड़ा व्यंग्य और
              भरपूर मिर्ची!
            </p>

            <p className="mt-4 max-w-xl leading-relaxed text-neutral-500">
              Discover the thoughts, observations,
              creative stories and real-life moments
              behind the world of stand-up comedy.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="#articles"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold transition hover:scale-105"
              >
                <BookOpen className="h-5 w-5" />

                Explore Articles

                <ArrowDown className="h-4 w-4 transition group-hover:translate-y-1" />
              </a>

              <Link
                href={`/blog/${featuredBlog.slug}`}
                className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-8 py-4 font-bold transition hover:border-orange-500"
              >
                <Sparkles className="h-5 w-5 text-orange-400" />

                Featured Story
              </Link>

            </div>
          </div>

          {/* HERO ARTWORK */}

          <div className="relative mx-auto flex aspect-square w-full max-w-[480px] items-center justify-center">

            <div className="absolute inset-5 rounded-full border border-dashed border-orange-500/20" />

            <div className="absolute inset-14 rounded-full border border-orange-500/20" />

            <div className="absolute inset-24 rounded-full bg-orange-500/20 blur-[80px]" />

            <div className="relative flex h-52 w-52 rotate-6 items-center justify-center rounded-[3rem] border border-orange-500/30 bg-gradient-to-br from-red-950 via-neutral-900 to-black shadow-[0_0_100px_rgba(249,115,22,0.2)] sm:h-72 sm:w-72">

              <BookOpen
                className="h-28 w-28 text-orange-400 sm:h-40 sm:w-40"
                strokeWidth={1.2}
              />

              <span
                aria-hidden="true"
                className="absolute -right-7 -top-8 text-7xl"
              >
                🌶️
              </span>

              <div className="absolute -bottom-6 -left-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-neutral-950 shadow-2xl">
                <Mic2 className="h-10 w-10 text-red-500" />
              </div>
            </div>

            <div className="absolute left-0 top-12 rounded-2xl border border-white/10 bg-neutral-950/90 p-5 shadow-xl">

              <p className="text-3xl font-black text-orange-400">
                {blogs.length}
              </p>

              <p className="mt-1 text-xs text-neutral-400">
                Original Articles
              </p>

            </div>

            <div className="absolute bottom-10 right-0 rounded-2xl border border-white/10 bg-neutral-950/90 p-5">

              <p className="text-3xl font-black text-orange-400">
                {blogCategories.length - 1}
              </p>

              <p className="mt-1 text-xs text-neutral-400">
                Comedy Categories
              </p>

            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          FEATURE STRIP
      ============================================= */}

      <section className="border-y border-white/10 bg-white/[0.025]">

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-6 py-8 sm:grid-cols-2 lg:grid-cols-4">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="flex items-center gap-4 p-3"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-500/10">

                  <Icon className="h-7 w-7 text-orange-400" />

                </div>

                <div>
                  <h3 className="font-bold">
                    {feature.title}
                  </h3>

                  <p className="mt-1 text-xs text-neutral-500">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}

        </div>
      </section>

      {/* =============================================
          FEATURED ARTICLE
      ============================================= */}

      <section className="mx-auto max-w-7xl px-6 pt-24 lg:px-12">

        <div className="mb-10">

          <div className="mb-4 flex items-center gap-3">

            <Flame className="h-6 w-6 text-orange-500" />

            <span className="text-sm font-black uppercase tracking-[0.25em] text-orange-400">
              Editor&apos;s Pick
            </span>

          </div>

          <h2 className="text-4xl font-black sm:text-5xl">

            Featured{" "}

            <span className="text-orange-500">
              Story.
            </span>

          </h2>

        </div>

        <article className="group overflow-hidden rounded-[2.5rem] border border-orange-500/20 bg-gradient-to-br from-red-950/30 via-neutral-950 to-black">

          <div className="grid items-center lg:grid-cols-2">

            {/* FEATURED ARTWORK */}

            <Link
              href={`/blog/${featuredBlog.slug}`}
              className={`relative flex min-h-[360px] items-center justify-center overflow-hidden bg-gradient-to-br ${featuredBlog.gradient}`}
            >

              <div className="absolute h-52 w-52 rounded-full border border-orange-500/20" />

              <div className="absolute h-72 w-72 rounded-full border border-orange-500/10" />

              <div className="absolute h-48 w-48 rounded-full bg-orange-500/10 blur-[70px]" />

              <span className="relative text-[120px] transition duration-700 group-hover:scale-110">

                {featuredBlog.emoji}

              </span>

              <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-xs font-black uppercase tracking-wider">

                <Flame className="h-4 w-4" />

                Featured

              </div>

              <div className="absolute bottom-6 right-6 flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black/50">

                <ArrowUpRight className="h-7 w-7" />

              </div>

            </Link>

            {/* FEATURED CONTENT */}

            <div className="p-8 sm:p-12">

              <span className="inline-flex rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-orange-400">

                {featuredBlog.category}

              </span>

              <h2 className="mt-6 text-4xl font-black leading-tight sm:text-5xl">

                {featuredBlog.title}

              </h2>

              <p className="mt-4 font-medium text-orange-300">

                {featuredBlog.subtitle}

              </p>

              <p className="mt-6 leading-relaxed text-neutral-400">

                {featuredBlog.description}

              </p>

              <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-neutral-500">

                <span className="flex items-center gap-2">

                  <CalendarDays className="h-4 w-4 text-orange-400" />

                  {featuredBlog.publishedAt}

                </span>

                <span className="flex items-center gap-2">

                  <Clock3 className="h-4 w-4 text-orange-400" />

                  {featuredBlog.readingTime}

                </span>

              </div>

              <div className="mt-8 flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-orange-500/20 bg-orange-500/10">

                  <PenTool className="h-5 w-5 text-orange-400" />

                </div>

                <div>

                  <p className="font-bold">
                    {featuredBlog.author}
                  </p>

                  <p className="text-xs text-neutral-500">
                    Comedy Journal
                  </p>

                </div>
              </div>

              <Link
                href={`/blog/${featuredBlog.slug}`}
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold transition hover:scale-105"
              >

                Read Full Article

                <ArrowRight className="h-5 w-5" />

              </Link>
            </div>
          </div>
        </article>
      </section>

      {/* =============================================
          BLOG EXPLORER
      ============================================= */}

      <BlogExplorer posts={blogs} />

      {/* =============================================
          EDITORIAL MISSION
      ============================================= */}

      <section className="relative overflow-hidden border-y border-white/10 bg-gradient-to-br from-red-950/30 via-neutral-950 to-orange-950/20">

        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-red-600/15 blur-[120px]" />

        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-orange-600/15 blur-[120px]" />

        <div className="relative mx-auto max-w-5xl px-6 py-24 text-center">

          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-[1.75rem] border border-orange-500/30 bg-orange-500/10">

            <Quote className="h-10 w-10 text-orange-400" />

          </div>

          <p className="mb-6 text-xs font-black uppercase tracking-[0.3em] text-orange-400">

            Our Creative Philosophy

          </p>

          <blockquote className="text-3xl font-black leading-relaxed sm:text-5xl">

            &ldquo;Comedy is not just about making
            people laugh.

            <span className="mt-3 block bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent">

              It is about seeing life differently.&rdquo;

            </span>

          </blockquote>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-neutral-400">

            Mic Mein Mirchi celebrates original ideas,
            relatable stories, thoughtful observations
            and the humour hidden in ordinary life.

          </p>

          <p className="mt-8 font-bold text-orange-400">

            — Abhishek Shrivastava

          </p>

        </div>
      </section>

      {/* =============================================
          FINAL CTA
      ============================================= */}

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-12">

        <div className="rounded-[2.5rem] border border-white/10 bg-white/[0.025] p-8 text-center sm:p-16">

          <Lightbulb className="mx-auto mb-6 h-12 w-12 text-yellow-400" />

          <h2 className="text-4xl font-black sm:text-5xl">

            Every Story Has a{" "}

            <span className="text-orange-500">

              Punchline.

            </span>

          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-neutral-400">

            Explore comedy performances, original
            sketches and short entertaining stories
            from Mic Mein Mirchi.

          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <Link
              href="/reels"
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold transition hover:scale-105"
            >

              Explore Reels

              <ArrowRight className="h-5 w-5" />

            </Link>

            <Link
              href="/stand-up"
              className="inline-flex items-center gap-3 rounded-full border border-white/15 px-8 py-4 font-bold transition hover:border-orange-500"
            >

              <Mic2 className="h-5 w-5 text-orange-400" />

              Stand-Up Comedy

            </Link>

          </div>
        </div>
      </section>
    </main>
  );
}
