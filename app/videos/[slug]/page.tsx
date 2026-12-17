
import type { Metadata } from "next";

import Link from "next/link";

import { notFound } from "next/navigation";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronRight,
  Clapperboard,
  Clock3,
  Film,
  Flame,
  House,
  Mic2,
  Play,
  Sparkles,
  Tags,
  Video,
} from "lucide-react";

import {
  videos,
  getVideoBySlug,
  getRelatedVideos,
  type ComedyVideo,
} from "@/data/videos";


// ==================================================
// TYPES
// ==================================================

interface VideoPageProps {
  params: Promise<{
    slug: string;
  }>;
}


// ==================================================
// GENERATE STATIC PARAMETERS
// ==================================================

export function generateStaticParams() {

  return videos.map((video) => ({
    slug: video.slug,
  }));

}


// ==================================================
// GENERATE SEO METADATA
// ==================================================

export async function generateMetadata({
  params,
}: VideoPageProps): Promise<Metadata> {

  const { slug } = await params;

  const video = getVideoBySlug(slug);

  if (!video) {
    return {
      title: "Video Not Found",
      description:
        "The requested comedy video could not be found.",
    };
  }

  return {
    title: video.title,

    description: video.description,

    keywords: [
      video.title,
      video.category,
      "Mic Mein Mirchi",
      "Hindi Stand-Up Comedy",
      "Desi Comedy",
      "Indian Comedy",
      ...video.tags,
    ],

    authors: [
      {
        name: "Abhishek Shrivastava",
      },
    ],

    creator: "Abhishek Shrivastava",

    publisher: "Mic Mein Mirchi",

    robots: {
      index: true,
      follow: true,
    },
  };

}


// ==================================================
// FORMAT PUBLICATION DATE
// ==================================================

function formatPublishedDate(
  value: string
) {

  const [year, month, day] =
    value.split("-");

  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const monthName =
    months[Number(month) - 1];

  if (!year || !monthName || !day) {
    return value;
  }

  return `${Number(day)} ${monthName} ${year}`;

}


// ==================================================
// RELATED VIDEO CARD
// ==================================================

function RelatedVideoCard({
  video,
}: {
  video: ComedyVideo;
}) {

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-950 transition duration-500 hover:-translate-y-2 hover:border-orange-500/40">

      <Link
        href={`/videos/${video.slug}`}
        aria-label={`Watch ${video.title}`}
        className="block"
      >

        <div
          className={`relative flex aspect-video items-center justify-center overflow-hidden bg-gradient-to-br ${video.gradient}`}
        >

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.15),transparent_70%)]" />

          <span
            aria-hidden="true"
            className="text-8xl opacity-60"
          >

            {video.emoji}

          </span>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center transition duration-700 group-hover:scale-110"
            style={{
              backgroundImage:
                `url("${video.thumbnail}")`,
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/30" />

          <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/60 px-3 py-2 text-xs font-bold backdrop-blur-md">

            {video.category}

          </div>

          <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-black/30 backdrop-blur-md transition group-hover:scale-110 group-hover:bg-red-600">

            <Play className="ml-1 h-7 w-7 fill-white" />

          </div>

          <span className="absolute bottom-4 right-4 rounded-lg bg-black/80 px-3 py-2 text-xs font-bold">

            {video.duration}

          </span>

        </div>

      </Link>


      {/* RELATED VIDEO INFORMATION */}

      <div className="p-6">

        <Link href={`/videos/${video.slug}`}>

          <h3 className="text-xl font-black transition group-hover:text-orange-400">

            {video.title}

          </h3>

        </Link>

        <p className="mt-2 text-sm font-semibold text-orange-400">

          {video.hindiTitle}

        </p>

        <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-neutral-400">

          {video.description}

        </p>

        <div className="mt-5 border-t border-white/10 pt-5">

          <Link
            href={`/videos/${video.slug}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-orange-400 transition hover:text-yellow-400"
          >

            Watch Video

            <ArrowUpRight className="h-4 w-4" />

          </Link>

        </div>

      </div>

    </article>
  );

}


// ==================================================
// MAIN VIDEO DETAILS PAGE
// ==================================================

export default async function VideoDetailsPage({
  params,
}: VideoPageProps) {

  const { slug } = await params;

  const video = getVideoBySlug(slug);

  if (!video) {
    notFound();
  }

  const relatedVideos = getRelatedVideos(
    video.slug,
    video.category,
    3
  );

  const currentIndex = videos.findIndex(
    (item) => item.slug === video.slug
  );

  const previousVideo =
    currentIndex > 0
      ? videos[currentIndex - 1]
      : null;

  const nextVideo =
    currentIndex < videos.length - 1
      ? videos[currentIndex + 1]
      : null;


  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">


      {/* =============================================
          HERO AND BREADCRUMB
      ============================================= */}

      <section className="relative isolate overflow-hidden">

        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-red-950/30 via-neutral-950 to-[#080808]" />

        <div className="absolute -left-40 top-0 -z-10 h-[450px] w-[450px] rounded-full bg-red-700/15 blur-[150px]" />

        <div className="absolute -right-40 bottom-0 -z-10 h-[450px] w-[450px] rounded-full bg-orange-600/15 blur-[150px]" />

        <div className="mx-auto max-w-7xl px-6 pb-14 pt-12 lg:px-12">


          {/* BREADCRUMB */}

          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex flex-wrap items-center gap-3 text-sm text-neutral-500"
          >

            <Link
              href="/"
              className="flex items-center gap-2 transition hover:text-orange-400"
            >

              <House className="h-4 w-4" />

              Home

            </Link>

            <ChevronRight className="h-4 w-4" />

            <Link
              href="/videos"
              className="transition hover:text-orange-400"
            >

              Videos

            </Link>

            <ChevronRight className="h-4 w-4" />

            <span
              aria-current="page"
              className="font-semibold text-orange-400"
            >

              {video.title}

            </span>

          </nav>


          {/* BACK TO VIDEOS */}

          <Link
            href="/videos"
            className="group mb-10 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-bold transition hover:border-orange-500/40 hover:text-orange-400"
          >

            <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-1" />

            Back to Videos

          </Link>


          {/* CATEGORY AND FEATURED */}

          <div className="mb-6 flex flex-wrap items-center gap-3">

            <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-xs font-black uppercase tracking-wider text-orange-400">

              {video.category}

            </span>

            {video.featured && (

              <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-5 py-2 text-xs font-black uppercase tracking-wider">

                <Flame className="h-4 w-4" />

                Featured Performance

              </span>

            )}

          </div>


          {/* VIDEO TITLE */}

          <h1 className="max-w-5xl text-4xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">

            {video.title}

          </h1>

          <h2 className="mt-5 max-w-4xl bg-gradient-to-r from-red-500 via-orange-400 to-yellow-400 bg-clip-text text-2xl font-black leading-relaxed text-transparent sm:text-4xl">

            {video.hindiTitle}

          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-neutral-400">

            {video.description}

          </p>


          {/* VIDEO META INFORMATION */}

          <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-neutral-400">

            <span className="flex items-center gap-2">

              <Clock3 className="h-5 w-5 text-orange-500" />

              {video.duration}

            </span>

            <span className="flex items-center gap-2">

              <CalendarDays className="h-5 w-5 text-orange-500" />

              <time dateTime={video.publishedAt}>

                {formatPublishedDate(
                  video.publishedAt
                )}

              </time>

            </span>

            <span className="flex items-center gap-2">

              <Mic2 className="h-5 w-5 text-orange-500" />

              Mic Mein Mirchi

            </span>

            <span className="flex items-center gap-2">

              <Film className="h-5 w-5 text-orange-500" />

              Hindi Comedy

            </span>

          </div>

        </div>

      </section>


      {/* =============================================
          MAIN VIDEO PLAYER
      ============================================= */}

      <section className="mx-auto max-w-7xl px-6 lg:px-12">

        <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-black shadow-2xl sm:rounded-[2.5rem]">

          <div className="flex items-center justify-between border-b border-white/10 bg-neutral-950 px-5 py-4 sm:px-7">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-600/15">

                <Play className="h-5 w-5 fill-orange-500 text-orange-500" />

              </div>

              <div>

                <p className="text-sm font-black">

                  Mic Mein Mirchi

                </p>

                <p className="mt-1 text-xs text-neutral-500">

                  Comedy Video Player

                </p>

              </div>

            </div>

            <span className="rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-2 text-xs font-black text-orange-400">

              Original Comedy

            </span>

          </div>


          {/* NATIVE LOCAL VIDEO PLAYER */}

          <div className="relative aspect-video w-full bg-black">

            <video
              key={video.slug}
              controls
              playsInline
              preload="metadata"
              poster={video.thumbnail}
              aria-label={video.title}
              className="absolute inset-0 h-full w-full object-contain"
            >

              <source
                src={video.video}
                type="video/mp4"
              />

              Your browser does not support
              HTML5 video playback.

            </video>

          </div>


          {/* PLAYER INFORMATION */}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-neutral-950 px-5 py-4 text-sm sm:px-7">

            <span className="flex items-center gap-2 font-semibold text-neutral-400">

              <Video className="h-4 w-4 text-orange-500" />

              {video.title}

            </span>

            <span className="flex items-center gap-2 text-neutral-500">

              <Clock3 className="h-4 w-4" />

              Duration: {video.duration}

            </span>

          </div>

        </div>

        <p className="mt-4 text-sm text-neutral-500">

          If the video does not play, check that
          the corresponding MP4 file is available.

        </p>

      </section>


      {/* =============================================
          VIDEO CONTENT AND INFORMATION
      ============================================= */}

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-16 lg:grid-cols-[1fr_340px] lg:px-12">


        {/* VIDEO DESCRIPTION */}

        <div className="space-y-8">

          <article className="rounded-[2rem] border border-white/10 bg-white/[0.025] p-7 sm:p-10">

            <div className="mb-6 flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10">

                <Clapperboard className="h-6 w-6 text-orange-500" />

              </div>

              <h2 className="text-2xl font-black sm:text-3xl">

                About This Video

              </h2>

            </div>

            <p className="text-lg leading-[1.9] text-neutral-400">

              {video.fullDescription}

            </p>

            <div className="mt-8 rounded-2xl border border-orange-500/15 bg-orange-500/5 p-6">

              <p className="text-lg font-bold leading-relaxed text-orange-400">

                छोटी-छोटी बातों में छिपी बड़ी हँसी,
                यही है Mic Mein Mirchi की पहचान!

              </p>

            </div>

          </article>


          {/* VIDEO TAGS */}

          <article className="rounded-[2rem] border border-white/10 bg-white/[0.025] p-7 sm:p-10">

            <div className="mb-6 flex items-center gap-3">

              <Tags className="h-7 w-7 text-orange-500" />

              <h2 className="text-2xl font-black">

                Video Topics

              </h2>

            </div>

            <div className="flex flex-wrap gap-3">

              {video.tags.map((tag) => (

                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-neutral-300"
                >

                  {tag}

                </span>

              ))}

            </div>

          </article>


          {/* BRAND QUOTE */}

          <div className="relative overflow-hidden rounded-[2rem] border border-orange-500/20 bg-gradient-to-br from-red-950/40 via-neutral-950 to-orange-950/30 p-8 sm:p-12">

            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-orange-600/15 blur-[100px]" />

            <div className="relative">

              <Flame className="mb-5 h-10 w-10 text-orange-500" />

              <blockquote className="text-2xl font-black leading-relaxed sm:text-3xl">

                “ज़िंदगी ने दिए Problems,

                <span className="block text-orange-400">

                  हमने बना दिए Punchlines!”

                </span>

              </blockquote>

              <p className="mt-5 text-sm font-black uppercase tracking-widest text-neutral-500">

                Mic Mein Mirchi

              </p>

            </div>

          </div>

        </div>


        {/* =============================================
            SIDEBAR
        ============================================= */}

        <aside className="space-y-6">


          {/* VIDEO DETAILS CARD */}

          <div className="rounded-[2rem] border border-white/10 bg-neutral-950 p-7">

            <h2 className="mb-7 text-xl font-black">

              Video Details

            </h2>

            <div className="space-y-5">

              {[
                {
                  icon: Film,
                  label: "Category",
                  value: video.category,
                },
                {
                  icon: Clock3,
                  label: "Duration",
                  value: video.duration,
                },
                {
                  icon: CalendarDays,
                  label: "Published",
                  value: formatPublishedDate(
                    video.publishedAt
                  ),
                },
                {
                  icon: Mic2,
                  label: "Language",
                  value: "Hindi / Hinglish",
                },
                {
                  icon: Clapperboard,
                  label: "Production",
                  value: "Mic Mein Mirchi",
                },
                {
                  icon: Video,
                  label: "Format",
                  value: "Comedy Performance",
                },
              ].map((item) => {

                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-4 border-b border-white/5 pb-5 last:border-0 last:pb-0"
                  >

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500/10">

                      <Icon className="h-5 w-5 text-orange-500" />

                    </div>

                    <div>

                      <p className="text-xs text-neutral-500">

                        {item.label}

                      </p>

                      <p className="mt-1 text-sm font-bold">

                        {item.value}

                      </p>

                    </div>

                  </div>
                );

              })}

            </div>

          </div>


          {/* CREATOR INFORMATION */}

          <div className="rounded-[2rem] border border-orange-500/20 bg-gradient-to-br from-red-950/30 to-neutral-950 p-7">

            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-[1.5rem] border border-orange-500/20 bg-orange-500/10">

              <Mic2 className="h-8 w-8 text-orange-500" />

            </div>

            <p className="mb-2 text-xs font-black uppercase tracking-widest text-orange-400">

              Creator

            </p>

            <h3 className="text-2xl font-black">

              Abhishek Shrivastava

            </h3>

            <p className="mt-4 text-sm leading-relaxed text-neutral-400">

              Creator of Mic Mein Mirchi —
              a comedy platform celebrating desi humour,
              storytelling, relatable situations
              and observational entertainment.

            </p>

            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-3 text-sm font-bold text-orange-400 transition hover:bg-orange-500 hover:text-black"
            >

              About the Creator

              <ArrowRight className="h-4 w-4" />

            </Link>

          </div>


          {/* EXPLORE MORE */}

          <div className="rounded-[2rem] border border-white/10 bg-neutral-950 p-7">

            <h3 className="mb-6 text-xl font-black">

              Explore More

            </h3>

            <div className="space-y-3">

              {[
                {
                  href: "/videos",
                  title: "All Comedy Videos",
                  icon: Film,
                },
                {
                  href: "/reels",
                  title: "Reels & Shorts",
                  icon: Clapperboard,
                },
                {
                  href: "/stand-up",
                  title: "Stand-Up Comedy",
                  icon: Mic2,
                },
                {
                  href: "/specials",
                  title: "Comedy Specials",
                  icon: Sparkles,
                },
              ].map((item) => {

                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-orange-500/30"
                  >

                    <Icon className="h-5 w-5 shrink-0 text-orange-400" />

                    <span className="flex-1 text-sm font-bold">

                      {item.title}

                    </span>

                    <ChevronRight className="h-4 w-4 text-neutral-500 transition group-hover:translate-x-1 group-hover:text-orange-400" />

                  </Link>
                );

              })}

            </div>

          </div>

        </aside>

      </section>


      {/* =============================================
          PREVIOUS AND NEXT VIDEOS
      ============================================= */}

      <section className="mx-auto max-w-7xl px-6 pb-20 lg:px-12">

        <div className="grid gap-5 md:grid-cols-2">

          {previousVideo ? (

            <Link
              href={`/videos/${previousVideo.slug}`}
              className="group flex items-center gap-5 rounded-[2rem] border border-white/10 bg-white/[0.025] p-6 transition hover:border-orange-500/40"
            >

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-500/10">

                <ArrowLeft className="h-6 w-6 text-orange-400 transition group-hover:-translate-x-1" />

              </div>

              <div>

                <p className="mb-2 text-xs font-bold uppercase tracking-widest text-neutral-500">

                  Previous Video

                </p>

                <h3 className="text-lg font-black transition group-hover:text-orange-400">

                  {previousVideo.title}

                </h3>

              </div>

            </Link>

          ) : (

            <Link
              href="/videos"
              className="flex items-center gap-4 rounded-[2rem] border border-white/10 bg-white/[0.025] p-6 transition hover:border-orange-500/40"
            >

              <ArrowLeft className="h-6 w-6 text-orange-400" />

              <span className="font-bold">

                All Comedy Videos

              </span>

            </Link>

          )}


          {nextVideo ? (

            <Link
              href={`/videos/${nextVideo.slug}`}
              className="group flex items-center justify-between gap-5 rounded-[2rem] border border-white/10 bg-white/[0.025] p-6 transition hover:border-orange-500/40"
            >

              <div>

                <p className="mb-2 text-xs font-bold uppercase tracking-widest text-neutral-500">

                  Next Video

                </p>

                <h3 className="text-lg font-black transition group-hover:text-orange-400">

                  {nextVideo.title}

                </h3>

              </div>

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-500/10">

                <ArrowRight className="h-6 w-6 text-orange-400 transition group-hover:translate-x-1" />

              </div>

            </Link>

          ) : (

            <Link
              href="/videos"
              className="flex items-center justify-between gap-4 rounded-[2rem] border border-white/10 bg-white/[0.025] p-6 transition hover:border-orange-500/40"
            >

              <span className="font-bold">

                Explore All Videos

              </span>

              <ArrowRight className="h-6 w-6 text-orange-400" />

            </Link>

          )}

        </div>

      </section>


      {/* =============================================
          RELATED VIDEOS
      ============================================= */}

      {relatedVideos.length > 0 && (

        <section className="border-y border-white/10 bg-white/[0.025] px-6 py-24">

          <div className="mx-auto max-w-7xl">

            <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">

              <div>

                <p className="mb-4 flex items-center gap-2 text-sm font-black uppercase tracking-[0.2em] text-orange-400">

                  <Sparkles className="h-5 w-5" />

                  Keep Watching

                </p>

                <h2 className="text-4xl font-black sm:text-6xl">

                  Related

                  <span className="ml-3 bg-gradient-to-r from-red-500 to-orange-400 bg-clip-text text-transparent">

                    Videos.

                  </span>

                </h2>

                <p className="mt-5 text-neutral-400">

                  More entertaining comedy performances
                  from Mic Mein Mirchi.

                </p>

              </div>

              <Link
                href="/videos"
                className="inline-flex shrink-0 items-center gap-3 font-bold text-orange-400 transition hover:text-yellow-400"
              >

                View All Videos

                <ArrowRight className="h-5 w-5" />

              </Link>

            </div>

            <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

              {relatedVideos.map((item) => (

                <RelatedVideoCard
                  key={item.id}
                  video={item}
                />

              ))}

            </div>

          </div>

        </section>

      )}


      {/* =============================================
          FINAL BRAND SECTION
      ============================================= */}

      <section className="relative overflow-hidden px-6 py-24">

        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-red-600/15 blur-[120px]" />

        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-orange-600/15 blur-[120px]" />

        <div className="relative mx-auto max-w-4xl text-center">

          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-[2rem] border border-orange-500/30 bg-orange-500/10">

            <Mic2 className="h-10 w-10 text-orange-500" />

          </div>

          <p className="mb-5 text-sm font-black uppercase tracking-[0.3em] text-orange-400">

            Mic Mein Mirchi

          </p>

          <h2 className="text-4xl font-black leading-tight sm:text-6xl">

            Sach Bhi,

            <span className="block bg-gradient-to-r from-red-500 via-orange-400 to-yellow-400 bg-clip-text text-transparent">

              Satire Bhi, Mirchi Bhi!

            </span>

          </h2>

          <p className="mt-7 text-lg leading-relaxed text-neutral-400">

            Turning everyday stories into memorable
            comedy performances, one punchline at a time.

          </p>

          <Link
            href="/videos"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold transition hover:scale-105"
          >

            <Play className="h-5 w-5 fill-current" />

            Watch More Comedy

            <ArrowRight className="h-5 w-5" />

          </Link>

        </div>

      </section>

    </main>
  );

}
