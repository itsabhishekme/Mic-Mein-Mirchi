
import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Clapperboard,
  Clock3,
  Film,
  Flame,
  Mic2,
  Play,
  Smile,
  Sparkles,
  Star,
  Ticket,
} from "lucide-react";

import {
  specials,
  getFeaturedSpecial,
} from "@/data/specials";


// ==================================================
// SEO METADATA
// ==================================================

export const metadata: Metadata = {
  title: "Comedy Specials",
  description:
    "Discover original Hindi stand-up comedy specials, desi humour, observational comedy and social satire from Mic Mein Mirchi.",
  keywords: [
    "Mic Mein Mirchi",
    "Comedy Specials",
    "Hindi Stand Up Comedy",
    "Desi Comedy",
    "Indian Comedy",
    "Comedy Entertainment",
    "Observational Comedy",
    "Social Satire",
    "Abhishek Shrivastava",
  ],
};


// ==================================================
// PAGE COMPONENT
// ==================================================

export default function ComedySpecialsPage() {
  const featuredSpecial = getFeaturedSpecial();

  const categories = Array.from(
    new Set(specials.map((special) => special.category))
  );

  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">

      {/* =============================================
          HERO SECTION
      ============================================= */}

      <section className="relative isolate overflow-hidden">

        <div className="absolute inset-0 -z-10 bg-[#080808]" />

        <div className="absolute -left-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-red-600/20 blur-[160px]" />

        <div className="absolute -right-40 bottom-0 -z-10 h-[500px] w-[500px] rounded-full bg-orange-600/15 blur-[160px]" />

        <div
          className="absolute inset-0 -z-10 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
            backgroundSize: "45px 45px",
          }}
        />

        <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-12">

          {/* HERO CONTENT */}

          <div>

            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-3">

              <Flame className="h-5 w-5 text-orange-500" />

              <span className="text-xs font-black uppercase tracking-[0.25em] text-orange-400">
                Mic Mein Mirchi Originals
              </span>

            </div>

            <h1 className="text-6xl font-black leading-[0.95] tracking-tight sm:text-7xl xl:text-8xl">

              COMEDY

              <span className="block bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 bg-clip-text text-transparent">

                SPECIALS.

              </span>

            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-neutral-400">

              Beyond ordinary punchlines. Experience
              original stand-up comedy specials filled
              with relatable stories, desi humour and
              unforgettable laughter.

            </p>

            <p className="mt-5 text-xl font-black text-orange-400">

              सच भी, व्यंग्य भी, मिर्ची भी!

            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="#all-specials"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold transition hover:scale-105"
              >

                <Play className="h-5 w-5 fill-current" />

                Explore Specials

                <ArrowDown className="h-4 w-4 transition group-hover:translate-y-1" />

              </a>

              <Link
                href={`/specials/${featuredSpecial.slug}`}
                className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-8 py-4 font-bold transition hover:border-orange-500 hover:bg-orange-500/10"
              >

                <Star className="h-5 w-5 text-yellow-400" />

                Featured Special

              </Link>

            </div>

          </div>


          {/* HERO ARTWORK */}

          <div className="relative mx-auto flex aspect-square w-full max-w-[470px] items-center justify-center">

            <div className="absolute inset-4 rounded-full border border-dashed border-orange-500/20" />

            <div className="absolute inset-12 rounded-full border border-orange-500/30" />

            <div className="absolute inset-20 rounded-full border border-red-500/30" />

            <div className="absolute inset-24 rounded-full bg-red-600/20 blur-[80px]" />

            <div className="relative flex h-52 w-52 items-center justify-center rounded-[3rem] border border-orange-500/30 bg-gradient-to-br from-red-600/20 to-black shadow-[0_0_100px_rgba(249,115,22,0.2)] sm:h-64 sm:w-64">

              <Mic2
                className="h-32 w-32 text-orange-400 sm:h-40 sm:w-40"
                strokeWidth={1.2}
              />

              <span
                aria-hidden="true"
                className="absolute -right-8 -top-8 rotate-12 text-7xl"
              >

                🌶️

              </span>

            </div>

            <div className="absolute bottom-4 left-0 rounded-2xl border border-white/10 bg-neutral-950 p-5 shadow-2xl">

              <div className="flex items-center gap-4">

                <Clapperboard className="h-8 w-8 text-orange-500" />

                <div>

                  <p className="text-3xl font-black">

                    {specials.length}

                  </p>

                  <p className="text-xs text-neutral-400">

                    Original Specials

                  </p>

                </div>

              </div>

            </div>

            <div className="absolute right-0 top-8 rounded-2xl border border-white/10 bg-neutral-950 p-5 shadow-2xl">

              <div className="flex items-center gap-3">

                <Smile className="h-7 w-7 text-yellow-400" />

                <div>

                  <p className="font-black">

                    Pure Comedy

                  </p>

                  <p className="text-xs text-neutral-400">

                    Extra Mirchi

                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =============================================
          FEATURES STRIP
      ============================================= */}

      <section className="border-y border-white/10 bg-white/[0.025]">

        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-6 py-8 lg:grid-cols-4">

          {[
            {
              icon: Mic2,
              title: "Original Comedy",
              subtitle: "Authentic Storytelling",
            },
            {
              icon: Film,
              title: "Full Specials",
              subtitle: "Complete Entertainment",
            },
            {
              icon: Flame,
              title: "Desi Humour",
              subtitle: "Extra Mirchi",
            },
            {
              icon: Sparkles,
              title: "Unique Stories",
              subtitle: "Relatable Moments",
            },
          ].map((item) => {

            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-center gap-3 rounded-2xl p-3"
              >

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10">

                  <Icon className="h-6 w-6 text-orange-500" />

                </div>

                <div>

                  <h3 className="font-bold">

                    {item.title}

                  </h3>

                  <p className="text-xs text-neutral-500">

                    {item.subtitle}

                  </p>

                </div>

              </div>
            );
          })}

        </div>

      </section>


      {/* =============================================
          FEATURED COMEDY SPECIAL
      ============================================= */}

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-12">

        <div className="mb-10">

          <div className="mb-4 flex items-center gap-3">

            <span className="h-[2px] w-12 bg-orange-500" />

            <span className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">

              In The Spotlight

            </span>

          </div>

          <h2 className="text-4xl font-black sm:text-6xl">

            Featured{" "}

            <span className="text-orange-500">

              Special.

            </span>

          </h2>

        </div>

        <div className="overflow-hidden rounded-[2.5rem] border border-orange-500/20 bg-gradient-to-br from-red-950/30 via-neutral-900 to-black">

          <div className="grid items-center lg:grid-cols-2">

            {/* FEATURED ARTWORK */}

            <Link
              href={`/specials/${featuredSpecial.slug}`}
              aria-label={`Watch ${featuredSpecial.title}`}
              className={`group relative flex min-h-[400px] items-center justify-center overflow-hidden bg-gradient-to-br ${featuredSpecial.gradient}`}
            >

              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.2),transparent_65%)]" />

              <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-xs font-black uppercase tracking-wider">

                <Flame className="h-4 w-4" />

                Featured

              </div>

              <div
                aria-hidden="true"
                className="text-[120px] opacity-30 transition duration-700 group-hover:scale-125"
              >

                {featuredSpecial.emoji}

              </div>

              <div className="absolute flex h-24 w-24 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-xl transition group-hover:scale-110 group-hover:bg-red-600">

                <Play className="ml-1 h-10 w-10 fill-white" />

              </div>

              <span className="absolute bottom-6 right-6 rounded-lg bg-black/70 px-4 py-2 text-sm font-bold">

                {featuredSpecial.duration}

              </span>

            </Link>


            {/* FEATURED DETAILS */}

            <div className="p-8 sm:p-12">

              <span className="inline-flex items-center gap-2 rounded-full border border-yellow-500/20 bg-yellow-500/10 px-4 py-2 text-sm font-bold text-yellow-400">

                <Star className="h-4 w-4" />

                Original Comedy Special

              </span>

              <h2 className="mt-7 text-4xl font-black leading-tight sm:text-5xl">

                {featuredSpecial.title}

              </h2>

              <h3 className="mt-3 text-xl font-bold text-orange-400">

                {featuredSpecial.hindiTitle}

              </h3>

              <p className="mt-6 text-lg leading-relaxed text-neutral-400">

                {featuredSpecial.description}

              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">

                <span className="rounded-full bg-white/5 px-4 py-2 text-sm text-neutral-300">

                  {featuredSpecial.category}

                </span>

                <span className="flex items-center gap-2 text-sm text-neutral-400">

                  <Clock3 className="h-4 w-4" />

                  {featuredSpecial.duration}

                </span>

              </div>

              <Link
                href={`/specials/${featuredSpecial.slug}`}
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-black transition hover:scale-105"
              >

                <Play className="h-5 w-5 fill-current" />

                Watch Full Special

                <ArrowRight className="h-5 w-5" />

              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* =============================================
          COMEDY COLLECTION
      ============================================= */}

      <section
        id="all-specials"
        className="mx-auto max-w-7xl scroll-mt-28 px-6 pb-24 lg:px-12"
      >

        <div className="mb-12">

          <div className="mb-4 flex items-center gap-3">

            <span className="h-[2px] w-12 bg-orange-500" />

            <span className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">

              Original Collection

            </span>

          </div>

          <h2 className="text-5xl font-black tracking-tight sm:text-7xl">

            All Comedy

            <span className="block bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">

              Specials.

            </span>

          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-400">

            Explore original comedy performances covering
            family, corporate life, relationships, digital
            culture and everyday Indian experiences.

          </p>

        </div>


        {/* CATEGORY LABELS */}

        <div className="mb-12 flex flex-wrap gap-3">

          {categories.map((category) => (

            <span
              key={category}
              className="rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-bold text-neutral-400"
            >

              {category}

            </span>

          ))}

        </div>


        {/* SPECIALS GRID */}

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {specials.map((special) => (

            <article
              key={special.id}
              className="group overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-950 transition duration-500 hover:-translate-y-2 hover:border-orange-500/40 hover:shadow-2xl hover:shadow-orange-500/5"
            >

              {/* THUMBNAIL */}

              <Link
                href={`/specials/${special.slug}`}
                aria-label={`Explore ${special.title}`}
                className={`relative flex aspect-video items-center justify-center overflow-hidden bg-gradient-to-br ${special.gradient}`}
              >

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                <div className="absolute h-36 w-36 rounded-full border border-orange-500/15" />

                <div className="absolute h-48 w-48 rounded-full border border-orange-500/10" />

                <span
                  aria-hidden="true"
                  className="relative text-8xl transition duration-700 group-hover:scale-125"
                >

                  {special.emoji}

                </span>

                <div className="absolute flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-black/40 backdrop-blur-md transition group-hover:scale-110 group-hover:bg-red-600">

                  <Play className="ml-1 h-7 w-7 fill-white" />

                </div>

                <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-2 text-[10px] font-black uppercase tracking-widest backdrop-blur-md">

                  {special.category}

                </span>

                {special.featured && (

                  <span className="absolute right-4 top-4 rounded-full bg-red-600 px-3 py-2 text-xs font-bold">

                    Featured

                  </span>

                )}

                <span className="absolute bottom-4 right-4 rounded-lg bg-black/70 px-3 py-2 text-xs font-bold">

                  {special.duration}

                </span>

                <span className="absolute bottom-5 left-4 flex items-center gap-2 text-xs font-black tracking-widest text-orange-400">

                  <Mic2 className="h-4 w-4" />

                  MMM ORIGINAL

                </span>

              </Link>


              {/* CONTENT */}

              <div className="p-6 sm:p-8">

                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-orange-400">

                  {special.subtitle}

                </p>

                <h3 className="text-2xl font-black transition group-hover:text-orange-400">

                  <Link href={`/specials/${special.slug}`}>

                    {special.title}

                  </Link>

                </h3>

                <p className="mt-2 font-semibold text-neutral-500">

                  {special.hindiTitle}

                </p>

                <p className="mt-5 line-clamp-3 text-sm leading-relaxed text-neutral-400">

                  {special.description}

                </p>

                <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-6">

                  <span className="flex items-center gap-2 text-xs text-neutral-500">

                    <Clapperboard className="h-4 w-4 text-orange-500" />

                    Comedy Special

                  </span>

                  <Link
                    href={`/specials/${special.slug}`}
                    aria-label={`View ${special.title}`}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-orange-500 hover:bg-orange-500 hover:text-black"
                  >

                    <ArrowUpRight className="h-5 w-5" />

                  </Link>

                </div>

              </div>

            </article>

          ))}

        </div>

      </section>


      {/* =============================================
          COMEDY PHILOSOPHY
      ============================================= */}

      <section className="relative overflow-hidden border-y border-white/10 bg-gradient-to-br from-red-950/30 via-neutral-950 to-orange-950/30 px-6 py-24">

        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-red-600/20 blur-[120px]" />

        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-orange-600/20 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl text-center">

          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-[1.75rem] border border-orange-500/30 bg-orange-500/10">

            <Mic2 className="h-10 w-10 text-orange-500" />

          </div>

          <p className="mb-6 text-sm font-black uppercase tracking-[0.3em] text-orange-400">

            The Mic Mein Mirchi Philosophy

          </p>

          <blockquote className="text-4xl font-black leading-tight sm:text-6xl">

            Life Gives Us Stories.

            <span className="mt-3 block bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">

              We Give Them Punchlines.

            </span>

          </blockquote>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-neutral-400">

            Comedy is more than entertainment. It is
            a different way of looking at ordinary life,
            finding humour in unexpected situations
            and sharing moments of laughter.

          </p>

        </div>

      </section>


      {/* =============================================
          FINAL CTA
      ============================================= */}

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-12">

        <div className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-neutral-950 px-8 py-20 text-center">

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.12),transparent_65%)]" />

          <div className="relative">

            <Ticket className="mx-auto mb-7 h-14 w-14 text-orange-500" />

            <h2 className="text-4xl font-black sm:text-6xl">

              The Laughter

              <span className="block text-orange-500">

                Never Stops.

              </span>

            </h2>

            <p className="mx-auto mt-6 max-w-xl text-neutral-400">

              Discover more punchlines, quick comedy
              moments and entertaining original stories.

            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">

              <Link
                href="/reels"
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold transition hover:scale-105"
              >

                <Play className="h-5 w-5 fill-current" />

                Explore Reels

              </Link>

              <Link
                href="/stand-up"
                className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-8 py-4 font-bold transition hover:border-orange-500"
              >

                <Mic2 className="h-5 w-5 text-orange-400" />

                Stand-Up Comedy

              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
