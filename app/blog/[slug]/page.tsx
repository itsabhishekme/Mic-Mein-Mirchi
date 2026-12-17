
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  ChevronRight,
  Clock3,
  Flame,
  Home,
  List,
  Mic2,
  PenTool,
  Quote,
  Tag,
} from "lucide-react";

import {
  blogs,
  getBlogBySlug,
  getRelatedBlogs,
} from "@/data/blogs";

// ==================================================
// PAGE PROPS
// ==================================================

type BlogPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

// ==================================================
// STATIC ROUTE GENERATION
// ==================================================

export function generateStaticParams() {
  return blogs.map((blog) => ({
    slug: blog.slug,
  }));
}

// ==================================================
// DYNAMIC SEO METADATA
// ==================================================

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;

  const blog = getBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Article Not Found | Mic Mein Mirchi",

      description:
        "The requested comedy article could not be found.",

      robots: {
        index: false,
        follow: true,
      },
    };
  }

  return {
    title: `${blog.title} | Mic Mein Mirchi`,

    description: blog.description,

    keywords: [
      "Mic Mein Mirchi",
      "Comedy Blog",
      "Stand-Up Comedy",
      blog.category,
      ...blog.tags,
    ],

    authors: [
      {
        name: blog.author,
      },
    ],

    robots: {
      index: true,
      follow: true,
    },
  };
}

// ==================================================
// MAIN ARTICLE PAGE
// ==================================================

export default async function BlogDetailsPage({
  params,
}: BlogPageProps) {
  const { slug } = await params;

  const blog = getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const relatedBlogs = getRelatedBlogs(
    blog.slug,
    blog.category,
    3
  );

  const currentIndex = blogs.findIndex(
    (item) => item.slug === blog.slug
  );

  const previousBlog =
    currentIndex > 0
      ? blogs[currentIndex - 1]
      : null;

  const nextBlog =
    currentIndex < blogs.length - 1
      ? blogs[currentIndex + 1]
      : null;

  return (
    <main
      id="article-top"
      className="min-h-screen bg-[#080808] text-white"
    >

      {/* =============================================
          ARTICLE HERO
      ============================================= */}

      <section className="relative isolate overflow-hidden">

        {/* BACKGROUND */}

        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-red-950/30 via-[#080808] to-[#080808]" />

        <div className="absolute -left-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-red-600/15 blur-[160px]" />

        <div className="absolute -right-40 top-20 -z-10 h-[500px] w-[500px] rounded-full bg-orange-600/10 blur-[160px]" />

        <div className="mx-auto max-w-7xl px-6 pb-20 pt-12 lg:px-12">

          {/* BREADCRUMB */}

          <nav
            aria-label="Breadcrumb"
            className="mb-12 flex flex-wrap items-center gap-3 text-sm text-neutral-500"
          >

            <Link
              href="/"
              className="flex items-center gap-2 transition hover:text-orange-400"
            >

              <Home className="h-4 w-4" />

              Home

            </Link>

            <ChevronRight className="h-4 w-4" />

            <Link
              href="/blog"
              className="transition hover:text-orange-400"
            >

              Blog

            </Link>

            <ChevronRight className="h-4 w-4" />

            <span
              aria-current="page"
              className="text-orange-400"
            >

              {blog.title}

            </span>

          </nav>

          {/* BACK BUTTON */}

          <Link
            href="/blog"
            className="group mb-12 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-bold transition hover:border-orange-500 hover:text-orange-400"
          >

            <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-1" />

            Back to Blog

          </Link>

          {/* ARTICLE HEADER */}

          <header className="mx-auto max-w-5xl text-center">

            <div className="mb-8 flex flex-wrap justify-center gap-3">

              <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-3 text-xs font-black uppercase tracking-wider text-orange-400">

                <BookOpen className="h-4 w-4" />

                {blog.category}

              </span>

              {blog.featured && (

                <span className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-5 py-3 text-xs font-bold uppercase tracking-wider text-red-400">

                  <Flame className="h-4 w-4" />

                  Featured Article

                </span>

              )}

            </div>

            <h1 className="text-5xl font-black leading-[1.1] tracking-tight sm:text-6xl lg:text-8xl">

              {blog.title}

            </h1>

            <p className="mt-8 text-xl font-medium leading-relaxed text-orange-300 sm:text-2xl">

              {blog.subtitle}

            </p>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-neutral-400">

              {blog.description}

            </p>

            {/* AUTHOR AND ARTICLE INFORMATION */}

            <div className="mt-10 flex flex-wrap items-center justify-center gap-6">

              <div className="flex items-center gap-3">

                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-orange-500/30 bg-gradient-to-br from-red-600/20 to-orange-500/10">

                  <PenTool className="h-6 w-6 text-orange-400" />

                </div>

                <div className="text-left">

                  <p className="text-sm font-bold">

                    {blog.author}

                  </p>

                  <p className="mt-1 text-xs text-neutral-500">

                    Writer · Mic Mein Mirchi

                  </p>

                </div>
              </div>

              <div className="hidden h-10 w-px bg-white/10 sm:block" />

              <div className="flex items-center gap-2 text-sm text-neutral-400">

                <CalendarDays className="h-5 w-5 text-orange-400" />

                {blog.publishedAt}

              </div>

              <div className="flex items-center gap-2 text-sm text-neutral-400">

                <Clock3 className="h-5 w-5 text-orange-400" />

                {blog.readingTime}

              </div>
            </div>

          </header>

          {/* ARTICLE COVER ARTWORK */}

          <div className={`relative mx-auto mt-16 flex min-h-[300px] max-w-6xl items-center justify-center overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br ${blog.gradient} sm:min-h-[450px] lg:min-h-[500px]`}>

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_65%)]" />

            <div className="absolute h-56 w-56 rounded-full border border-orange-500/20 sm:h-80 sm:w-80" />

            <div className="absolute h-72 w-72 rounded-full border border-dashed border-white/10 sm:h-96 sm:w-96" />

            <div className="absolute h-48 w-48 rounded-full bg-orange-500/20 blur-[90px]" />

            <span
              aria-hidden="true"
              className="relative text-[100px] sm:text-[180px]"
            >

              {blog.emoji}

            </span>

            <div className="absolute left-6 top-6 flex items-center gap-3 rounded-full border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-md">

              <Mic2 className="h-5 w-5 text-orange-400" />

              <span className="text-xs font-black uppercase tracking-wider">

                Mic Mein Mirchi

              </span>

            </div>

            <div className="absolute bottom-6 right-6 rounded-full border border-white/10 bg-black/50 px-4 py-2 text-xs font-bold">

              Comedy Journal

            </div>

          </div>

        </div>
      </section>

      {/* =============================================
          ARTICLE CONTENT
      ============================================= */}

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-12">

        <div className="grid items-start gap-14 lg:grid-cols-[260px_minmax(0,1fr)]">

          {/* TABLE OF CONTENTS */}

          <aside className="lg:sticky lg:top-28">

            <div className="rounded-[1.75rem] border border-white/10 bg-neutral-950 p-6">

              <div className="mb-6 flex items-center gap-3">

                <List className="h-5 w-5 text-orange-400" />

                <h2 className="text-lg font-black">

                  In This Article

                </h2>

              </div>

              <nav aria-label="Article contents">

                <ul className="space-y-4">

                  {blog.sections.map((section, index) => (

                    <li key={section.id}>

                      <a
                        href={`#${section.id}`}
                        className="group flex items-start gap-3 text-sm leading-relaxed text-neutral-400 transition hover:text-orange-400"
                      >

                        <span className="font-bold text-orange-500">

                          {String(index + 1).padStart(2, "0")}

                        </span>

                        <span>

                          {section.heading}

                        </span>

                      </a>

                    </li>

                  ))}

                  <li>

                    <a
                      href="#conclusion"
                      className="flex gap-3 text-sm text-neutral-400 transition hover:text-orange-400"
                    >

                      <span className="font-bold text-orange-500">

                        {String(blog.sections.length + 1).padStart(2, "0")}

                      </span>

                      Conclusion

                    </a>

                  </li>

                </ul>

              </nav>

            </div>

            {/* CATEGORY WIDGET */}

            <div className="mt-6 rounded-[1.75rem] border border-orange-500/20 bg-gradient-to-br from-red-950/30 to-neutral-950 p-6">

              <Flame className="mb-4 h-9 w-9 text-orange-500" />

              <p className="text-lg font-black">

                Extra Mirchi.

              </p>

              <p className="mt-3 text-sm leading-relaxed text-neutral-400">

                Discover more original comedy stories
                and creative observations.

              </p>

              <Link
                href="/blog"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-orange-400"
              >

                All Articles

                <ArrowRight className="h-4 w-4" />

              </Link>

            </div>

          </aside>

          {/* MAIN ARTICLE */}

          <article className="mx-auto w-full max-w-4xl">

            {/* INTRODUCTION */}

            <div className="mb-14 border-l-4 border-orange-500 pl-6">

              <p className="text-xl font-medium leading-relaxed text-neutral-300 sm:text-2xl">

                {blog.description}

              </p>

            </div>

            {/* ARTICLE SECTIONS */}

            <div className="space-y-14">

              {blog.sections.map((section, index) => (

                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-32"
                >

                  <div className="mb-5 flex items-center gap-3">

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-orange-500/20 bg-orange-500/10 text-sm font-black text-orange-400">

                      {String(index + 1).padStart(2, "0")}

                    </span>

                    <span className="h-px w-12 bg-orange-500/40" />

                  </div>

                  <h2 className="mb-6 text-3xl font-black leading-tight sm:text-4xl">

                    {section.heading}

                  </h2>

                  <div className="space-y-5">

                    {section.paragraphs.map(
                      (paragraph, paragraphIndex) => (

                        <p
                          key={`${section.id}-${paragraphIndex}`}
                          className="text-lg leading-[1.95] text-neutral-400"
                        >

                          {paragraph}

                        </p>

                      )
                    )}

                  </div>

                </section>

              ))}

            </div>

            {/* FEATURED QUOTE */}

            <blockquote className="relative my-16 overflow-hidden rounded-[2rem] border border-orange-500/20 bg-gradient-to-br from-red-950/40 via-neutral-950 to-orange-950/20 p-8 sm:p-12">

              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-orange-500/10 blur-[80px]" />

              <Quote className="relative mb-6 h-12 w-12 text-orange-500" />

              <p className="relative text-3xl font-black leading-relaxed sm:text-4xl">

                &ldquo;{blog.quote}&rdquo;

              </p>

              <footer className="relative mt-6 text-sm font-bold text-orange-400">

                — Mic Mein Mirchi

              </footer>

            </blockquote>

            {/* CONCLUSION */}

            <section
              id="conclusion"
              className="scroll-mt-32"
            >

              <div className="mb-6 flex items-center gap-3">

                <span className="h-0.5 w-12 bg-orange-500" />

                <span className="text-xs font-black uppercase tracking-[0.25em] text-orange-400">

                  Final Thoughts

                </span>

              </div>

              <h2 className="text-4xl font-black">

                Conclusion.

              </h2>

              <p className="mt-6 text-lg leading-[1.95] text-neutral-400">

                {blog.conclusion}

              </p>

            </section>

            {/* ARTICLE TAGS */}

            <section className="mt-14 border-t border-white/10 pt-8">

              <div className="mb-5 flex items-center gap-3">

                <Tag className="h-5 w-5 text-orange-400" />

                <h2 className="font-black">

                  Article Topics

                </h2>

              </div>

              <div className="flex flex-wrap gap-3">

                {blog.tags.map((tag) => (

                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-medium text-neutral-300"
                  >

                    {tag}

                  </span>

                ))}

              </div>
            </section>

            {/* AUTHOR BOX */}

            <section className="mt-14 rounded-[2rem] border border-white/10 bg-white/[0.025] p-8">

              <div className="flex flex-col gap-6 sm:flex-row sm:items-start">

                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[1.5rem] border border-orange-500/20 bg-gradient-to-br from-red-600/20 to-orange-500/10">

                  <PenTool className="h-9 w-9 text-orange-400" />

                </div>

                <div>

                  <p className="mb-2 text-xs font-black uppercase tracking-[0.2em] text-orange-400">

                    Written By

                  </p>

                  <h2 className="text-2xl font-black">

                    {blog.author}

                  </h2>

                  <p className="mt-2 text-sm text-neutral-500">

                    Creative Director · Storyteller · Author

                  </p>

                  <p className="mt-5 leading-relaxed text-neutral-400">

                    Exploring everyday life through
                    storytelling, original humour,
                    meaningful observations and creative
                    perspectives at Mic Mein Mirchi.

                  </p>

                  <Link
                    href="/about"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-orange-400 hover:text-orange-300"
                  >

                    About the Creator

                    <ArrowUpRight className="h-4 w-4" />

                  </Link>

                </div>
              </div>
            </section>

            {/* PREVIOUS AND NEXT ARTICLE */}

            <div className="mt-14 grid gap-4 sm:grid-cols-2">

              {previousBlog && (

                <Link
                  href={`/blog/${previousBlog.slug}`}
                  className="group rounded-[1.5rem] border border-white/10 bg-neutral-950 p-6 transition hover:border-orange-500/40"
                >

                  <span className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400">

                    <ArrowLeft className="h-4 w-4" />

                    Previous Article

                  </span>

                  <h3 className="text-lg font-black transition group-hover:text-orange-400">

                    {previousBlog.title}

                  </h3>

                </Link>

              )}

              {nextBlog && (

                <Link
                  href={`/blog/${nextBlog.slug}`}
                  className="group rounded-[1.5rem] border border-white/10 bg-neutral-950 p-6 text-right transition hover:border-orange-500/40"
                >

                  <span className="mb-4 flex items-center justify-end gap-2 text-xs font-bold uppercase tracking-wider text-orange-400">

                    Next Article

                    <ArrowRight className="h-4 w-4" />

                  </span>

                  <h3 className="text-lg font-black transition group-hover:text-orange-400">

                    {nextBlog.title}

                  </h3>

                </Link>

              )}

            </div>

          </article>

        </div>
      </section>

      {/* =============================================
          RELATED ARTICLES
      ============================================= */}

      <section className="border-t border-white/10 bg-white/[0.015]">

        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12">

          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">

            <div>

              <p className="mb-4 text-xs font-black uppercase tracking-[0.25em] text-orange-400">

                Keep Reading

              </p>

              <h2 className="text-4xl font-black sm:text-5xl">

                Related{" "}

                <span className="text-orange-500">

                  Articles.

                </span>

              </h2>

            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-3 rounded-full border border-orange-500/30 px-6 py-3 font-bold text-orange-400 transition hover:bg-orange-500 hover:text-black"
            >

              View All Articles

              <ArrowRight className="h-4 w-4" />

            </Link>

          </div>

          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">

            {relatedBlogs.map((item) => (

              <article
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-950 transition duration-500 hover:-translate-y-2 hover:border-orange-500/40"
              >

                <Link
                  href={`/blog/${item.slug}`}
                  aria-label={`Read ${item.title}`}
                  className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br ${item.gradient}`}
                >

                  <div className="absolute h-36 w-36 rounded-full border border-orange-500/20" />

                  <div className="absolute h-48 w-48 rounded-full border border-white/10" />

                  <span
                    aria-hidden="true"
                    className="relative text-8xl transition duration-700 group-hover:scale-110"
                  >

                    {item.emoji}

                  </span>

                  <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/50 px-4 py-2 text-[10px] font-bold uppercase">

                    {item.category}

                  </span>

                </Link>

                <div className="flex flex-1 flex-col p-6">

                  <div className="mb-4 flex items-center gap-2 text-xs text-neutral-500">

                    <Clock3 className="h-4 w-4 text-orange-400" />

                    {item.readingTime}

                  </div>

                  <Link href={`/blog/${item.slug}`}>

                    <h3 className="text-2xl font-black leading-tight transition group-hover:text-orange-400">

                      {item.title}

                    </h3>

                  </Link>

                  <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-neutral-400">

                    {item.description}

                  </p>

                  <div className="mt-auto pt-6">

                    <Link
                      href={`/blog/${item.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-bold text-orange-400 hover:text-orange-300"
                    >

                      Read Article

                      <ArrowUpRight className="h-4 w-4" />

                    </Link>

                  </div>

                </div>

              </article>

            ))}

          </div>
        </div>
      </section>

      {/* =============================================
          FINAL CTA
      ============================================= */}

      <section className="relative overflow-hidden border-t border-white/10 bg-gradient-to-br from-red-950/30 via-neutral-950 to-orange-950/20">

        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-orange-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl px-6 py-24 text-center">

          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-[1.75rem] border border-orange-500/20 bg-orange-500/10">

            <Mic2 className="h-10 w-10 text-orange-400" />

          </div>

          <h2 className="text-4xl font-black sm:text-6xl">

            Sach Bhi, Satire Bhi,

            <span className="mt-2 block bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">

              Mirchi Bhi!

            </span>

          </h2>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-neutral-400">

            More stories, more laughter and more
            original perspectives from Mic Mein Mirchi.

          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <Link
              href="/blog"
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold transition hover:scale-105"
            >

              <BookOpen className="h-5 w-5" />

              Explore More Stories

            </Link>

            <a
              href="#article-top"
              className="inline-flex items-center gap-3 rounded-full border border-white/15 px-8 py-4 font-bold transition hover:border-orange-500"
            >

              <ArrowUp className="h-5 w-5 text-orange-400" />

              Back to Top

            </a>

          </div>
        </div>
      </section>

    </main>
  );
}
