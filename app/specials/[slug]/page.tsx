
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Clapperboard,
  Clock3,
  Film,
  Flame,
  Home,
  Mic2,
  Play,
  Sparkles,
  Star,
  Theater,
} from "lucide-react";

import {
  specials,
  getSpecialBySlug,
  getRelatedSpecials,
} from "@/data/specials";


// ==================================================
// PAGE PROPS
// ==================================================

type SpecialPageProps = {
  params: Promise<{
    slug: string;
  }>;
};


// ==================================================
// STATIC PARAMS
// ==================================================

export function generateStaticParams() {
  return specials.map((special) => ({
    slug: special.slug,
  }));
}


// ==================================================
// DYNAMIC SEO METADATA
// ==================================================

export async function generateMetadata({
  params,
}: SpecialPageProps): Promise<Metadata> {

  const { slug } = await params;

  const special = getSpecialBySlug(slug);

  if (!special) {
    return {
      title: "Comedy Special Not Found",
    };
  }

  return {
    title: special.title,
    description: special.description,

    keywords: [
      special.title,
      special.hindiTitle,
      special.category,
      "Mic Mein Mirchi",
      "Hindi Comedy",
      "Indian Stand Up Comedy",
      "Desi Comedy",
      "Abhishek Shrivastava",
    ],
  };
}


// ==================================================
// SPECIAL DETAIL PAGE
// ==================================================

export default async function SpecialDetailsPage({
  params,
}: SpecialPageProps) {

  const { slug } = await params;

  const special = getSpecialBySlug(slug);

  if (!special) {
    notFound();
  }

  const relatedSpecials = getRelatedSpecials(slug);

  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">


      {/* =============================================
          BREADCRUMB
      ============================================= */}

      <div className="border-b border-white/10 bg-neutral-950">

        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-6 py-5 text-sm lg:px-12"
        >

          <Link
            href="/"
            className="flex items-center gap-2 text-neutral-500 transition hover:text-orange-400"
          >

            <Home className="h-4 w-4" />

            Home

          </Link>

          <ChevronRight className="h-4 w-4 text-neutral-600" />

          <Link
            href="/specials"
            className="text-neutral-500 transition hover:text-orange-400"
          >

            Comedy Specials

          </Link>

          <ChevronRight className="h-4 w-4 text-neutral-600" />

          <span
            aria-current="page"
            className="font-bold text-orange-400"
          >

            {special.title}

          </span>

        </nav>

      </div>


      {/* =============================================
          SPECIAL HERO
      ============================================= */}

      <section className="relative isolate overflow-hidden">

        <div
          className={`absolute inset-0 -z-10 bg-gradient-to-br ${special.gradient}`}
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#080808] via-black/30 to-transparent" />

        <div className="absolute -left-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-red-600/15 blur-[150px]" />

        <div className="mx-auto grid min-h-[600px] max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:px-12">

          {/* HERO CONTENT */}

          <div>

            <Link
              href="/specials"
              className="mb-10 inline-flex items-center gap-2 text-sm font-bold text-neutral-400 transition hover:text-orange-400"
            >

              <ArrowLeft className="h-4 w-4" />

              Back to Comedy Specials

            </Link>

            <div className="mb-7 flex flex-wrap gap-3">

              <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-xs font-black uppercase tracking-widest text-orange-400">

                <Clapperboard className="h-4 w-4" />

                Original Special

              </span>

              {special.featured && (

                <span className="inline-flex items-center gap-2 rounded-full border border-yellow-500/20 bg-yellow-500/10 px-4 py-2 text-xs font-black text-yellow-400">

                  <Star className="h-4 w-4" />

                  Featured

                </span>

              )}

            </div>

            <h1 className="text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl">

              {special.title}

              <span className="mt-5 block bg-gradient-to-r from-orange-500 to-yellow-400 bg-clip-text text-3xl text-transparent sm:text-4xl">

                {special.hindiTitle}

              </span>

            </h1>

            <p className="mt-6 text-xl font-bold text-orange-400">

              {special.subtitle}

            </p>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-400">

              {special.description}

            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">

              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold">

                {special.category}

              </span>

              <span className="flex items-center gap-2 text-sm text-neutral-400">

                <Clock3 className="h-5 w-5 text-orange-500" />

                {special.duration}

              </span>

              <span className="flex items-center gap-2 text-sm text-neutral-400">

                <Mic2 className="h-5 w-5 text-orange-500" />

                Hindi

              </span>

            </div>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="#watch-special"
                className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-black transition hover:scale-105"
              >

                <Play className="h-5 w-5 fill-current" />

                Watch Special

              </a>

              <a
                href="#special-details"
                className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-8 py-4 font-bold transition hover:border-orange-500"
              >

                Explore Details

                <ArrowRight className="h-5 w-5 text-orange-400" />

              </a>

            </div>

          </div>


          {/* HERO ARTWORK */}

          <div className="relative mx-auto w-full max-w-[480px]">

            <div className="absolute inset-8 rounded-full bg-orange-600/20 blur-[100px]" />

            <div
              className={`relative flex aspect-[4/5] items-center justify-center overflow-hidden rounded-[3rem] border border-white/10 bg-gradient-to-br ${special.gradient} shadow-2xl`}
            >

              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.16),transparent_65%)]" />

              <div className="absolute inset-8 rounded-[2rem] border border-white/10" />

              <div className="absolute inset-16 rounded-full border border-dashed border-orange-500/20" />

              <div className="absolute top-10 flex items-center gap-2">

                <Mic2 className="h-5 w-5 text-orange-400" />

                <span className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">

                  Mic Mein Mirchi

                </span>

              </div>

              <span
                aria-hidden="true"
                className="relative text-[120px] sm:text-[150px]"
              >

                {special.emoji}

              </span>

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent px-8 pb-12 pt-24 text-center">

                <p className="mb-3 text-xs font-black uppercase tracking-[0.25em] text-orange-400">

                  Original Comedy Special

                </p>

                <h2 className="text-3xl font-black sm:text-4xl">

                  {special.title}

                </h2>

                <p className="mt-4 text-sm text-neutral-400">

                  Sach Bhi, Satire Bhi, Mirchi Bhi!

                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =============================================
          VIDEO PLAYER SECTION
      ============================================= */}

      <section
        id="watch-special"
        className="mx-auto max-w-7xl scroll-mt-28 px-6 py-16 lg:px-12"
      >

        <div className="mb-10">

          <div className="mb-4 flex items-center gap-3">

            <span className="h-[2px] w-12 bg-orange-500" />

            <span className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">

              Now Showing

            </span>

          </div>

          <h2 className="text-4xl font-black sm:text-5xl">

            Watch Full{" "}

            <span className="text-orange-500">

              Special.

            </span>

          </h2>

        </div>

        <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-950 shadow-2xl">

          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-5">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-500/10">

                <Play className="h-5 w-5 fill-red-500 text-red-500" />

              </div>

              <div>

                <h3 className="font-bold">

                  {special.title}

                </h3>

                <p className="text-xs text-neutral-500">

                  Mic Mein Mirchi Original

                </p>

              </div>

            </div>

            <span className="flex items-center gap-2 text-sm text-neutral-400">

              <Clock3 className="h-4 w-4" />

              {special.duration}

            </span>

          </div>


          {/* LOCAL MP4 PLAYER */}

          <div className="relative aspect-video w-full bg-black">

            <video
              controls
              playsInline
              preload="none"
              aria-label={`${special.title} comedy special`}
              className="h-full w-full object-contain"
            >

              <source
                src={special.video}
                type="video/mp4"
              />

              Your browser does not support HTML video.

            </video>

          </div>


          {/* PLAYER DESCRIPTION */}

          <div className="p-6 sm:p-8">

            <h3 className="text-2xl font-black">

              {special.title}

            </h3>

            <p className="mt-4 leading-relaxed text-neutral-400">

              {special.description}

            </p>

            <p className="mt-5 text-xs leading-relaxed text-neutral-500">

              If the video does not play, it may not
              have been uploaded yet or may be temporarily
              unavailable.

            </p>

          </div>

        </div>

      </section>


      {/* =============================================
          SPECIAL INFORMATION
      ============================================= */}

      <section
        id="special-details"
        className="mx-auto max-w-7xl scroll-mt-28 px-6 py-20 lg:px-12"
      >

        <div className="grid gap-10 lg:grid-cols-[1fr_360px]">


          {/* ABOUT SPECIAL */}

          <div className="rounded-[2rem] border border-white/10 bg-neutral-950 p-8 sm:p-10">

            <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/10">

              <Film className="h-7 w-7 text-orange-500" />

            </div>

            <h2 className="text-3xl font-black sm:text-4xl">

              About This Special

            </h2>

            <p className="mt-6 text-lg leading-relaxed text-neutral-400">

              {special.description}

            </p>

            <p className="mt-5 leading-relaxed text-neutral-400">

              This Mic Mein Mirchi comedy special
              brings together observational storytelling,
              relatable situations and original humour
              inspired by everyday experiences.

            </p>


            {/* HIGHLIGHTS */}

            <div className="mt-10 border-t border-white/10 pt-10">

              <h3 className="mb-7 flex items-center gap-3 text-2xl font-black">

                <Sparkles className="h-6 w-6 text-orange-500" />

                Comedy Highlights

              </h3>

              <div className="space-y-4">

                {special.highlights.map((highlight) => (

                  <div
                    key={highlight}
                    className="flex items-center gap-4 rounded-2xl border border-white/5 bg-white/[0.025] p-4 transition hover:border-orange-500/20"
                  >

                    <CheckCircle2 className="h-5 w-5 shrink-0 text-orange-500" />

                    <p className="text-neutral-300">

                      {highlight}

                    </p>

                  </div>

                ))}

              </div>

            </div>

          </div>


          {/* INFORMATION SIDEBAR */}

          <aside className="space-y-6">

            <div className="rounded-[2rem] border border-white/10 bg-neutral-950 p-7">

              <h3 className="mb-6 text-2xl font-black">

                Special Details

              </h3>

              <dl className="space-y-5">

                {[
                  {
                    icon: Theater,
                    label: "Category",
                    value: special.category,
                  },
                  {
                    icon: Clock3,
                    label: "Duration",
                    value: special.duration,
                  },
                  {
                    icon: Mic2,
                    label: "Language",
                    value: "Hindi / Hinglish",
                  },
                  {
                    icon: Clapperboard,
                    label: "Format",
                    value: "Comedy Special",
                  },
                  {
                    icon: Star,
                    label: "Production",
                    value: "Mic Mein Mirchi",
                  },
                  {
                    icon: Film,
                    label: "Creator",
                    value: "Abhishek Shrivastava",
                  },
                ].map((item) => {

                  const Icon = item.icon;

                  return (

                    <div
                      key={item.label}
                      className="flex items-center gap-4 border-b border-white/5 pb-5 last:border-none last:pb-0"
                    >

                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/10">

                        <Icon className="h-5 w-5 text-orange-500" />

                      </div>

                      <div>

                        <dt className="text-xs text-neutral-500">

                          {item.label}

                        </dt>

                        <dd className="mt-1 text-sm font-bold">

                          {item.value}

                        </dd>

                      </div>

                    </div>

                  );
                })}

              </dl>

            </div>


            {/* BRAND CARD */}

            <div className="relative overflow-hidden rounded-[2rem] border border-orange-500/20 bg-gradient-to-br from-red-950/40 to-black p-8 text-center">

              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.12),transparent_70%)]" />

              <div className="relative">

                <Flame className="mx-auto mb-5 h-12 w-12 text-orange-500" />

                <h3 className="text-2xl font-black">

                  Mic Mein Mirchi

                </h3>

                <p className="mt-4 text-sm leading-relaxed text-neutral-400">

                  Sach Bhi, Satire Bhi, Mirchi Bhi!

                </p>

                <Link
                  href="/about"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-orange-400 transition hover:text-orange-300"
                >

                  About The Brand

                  <ArrowRight className="h-4 w-4" />

                </Link>

              </div>

            </div>

          </aside>

        </div>

      </section>


      {/* =============================================
          RELATED SPECIALS
      ============================================= */}

      <section className="border-t border-white/10 bg-white/[0.02]">

        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12">

          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">

            <div>

              <p className="mb-4 text-xs font-black uppercase tracking-[0.3em] text-orange-400">

                Keep Laughing

              </p>

              <h2 className="text-4xl font-black sm:text-5xl">

                Related{" "}

                <span className="text-orange-500">

                  Specials.

                </span>

              </h2>

            </div>

            <Link
              href="/specials"
              className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-bold transition hover:border-orange-500"
            >

              View All Specials

              <ArrowRight className="h-4 w-4 text-orange-400" />

            </Link>

          </div>

          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">

            {relatedSpecials.map((item) => (

              <article
                key={item.id}
                className="group overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-950 transition duration-500 hover:-translate-y-2 hover:border-orange-500/40"
              >

                <Link
                  href={`/specials/${item.slug}`}
                  aria-label={`Watch ${item.title}`}
                  className={`relative flex aspect-video items-center justify-center overflow-hidden bg-gradient-to-br ${item.gradient}`}
                >

                  <span
                    aria-hidden="true"
                    className="text-8xl transition duration-700 group-hover:scale-125"
                  >

                    {item.emoji}

                  </span>

                  <div className="absolute flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-black/40 backdrop-blur-md transition group-hover:bg-red-600">

                    <Play className="ml-1 h-7 w-7 fill-white" />

                  </div>

                  <span className="absolute bottom-4 right-4 rounded-lg bg-black/70 px-3 py-2 text-xs font-bold">

                    {item.duration}

                  </span>

                  <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-2 text-[10px] font-bold uppercase tracking-wider">

                    {item.category}

                  </span>

                </Link>

                <div className="p-6">

                  <h3 className="text-2xl font-black">

                    <Link
                      href={`/specials/${item.slug}`}
                      className="transition hover:text-orange-400"
                    >

                      {item.title}

                    </Link>

                  </h3>

                  <p className="mt-2 text-sm text-orange-400">

                    {item.hindiTitle}

                  </p>

                  <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-neutral-400">

                    {item.description}

                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">

                    <span className="text-xs font-bold text-neutral-500">

                      MMM Original

                    </span>

                    <Link
                      href={`/specials/${item.slug}`}
                      aria-label={`Explore ${item.title}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:bg-orange-500 hover:text-black"
                    >

                      <ArrowUpRight className="h-5 w-5" />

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

      <section className="relative overflow-hidden bg-gradient-to-br from-red-950/30 via-neutral-950 to-orange-950/20 px-6 py-24">

        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-red-600/20 blur-[120px]" />

        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-orange-600/20 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl text-center">

          <Mic2 className="mx-auto mb-8 h-16 w-16 text-orange-500" />

          <h2 className="text-4xl font-black leading-tight sm:text-6xl">

            More Stories.

            <span className="block text-orange-500">

              More Punchlines.

            </span>

            More Mirchi.

          </h2>

          <p className="mx-auto mt-7 max-w-xl text-lg leading-relaxed text-neutral-400">

            Every ordinary moment has an extraordinary
            comedy story waiting to be discovered.

          </p>

          <Link
            href="/specials"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-black transition hover:scale-105"
          >

            <ArrowLeft className="h-5 w-5" />

            Explore All Specials

          </Link>

        </div>

      </section>

    </main>
  );
}
