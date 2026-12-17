
"use client";

import Link from "next/link";
import Image from "next/image";

import {
  useMemo,
  useState,
} from "react";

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
  Search,
  Smile,
  Sparkles,
  Video,
  X,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
} from "motion/react";

import {
  videos,
  videoCategories,
  getFeaturedVideo,
  type ComedyVideo,
} from "@/data/videos";


// ==================================================
// ANIMATION
// ==================================================

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};


// ==================================================
// VIDEO THUMBNAIL
// ==================================================

function VideoThumbnail({
  video,
  featured = false,
}: {
  video: ComedyVideo;
  featured?: boolean;
}) {
  const [imageError, setImageError] =
    useState(false);

  return (
    <div
      className={`group relative flex aspect-video w-full items-center justify-center overflow-hidden bg-gradient-to-br ${video.gradient}`}
    >

      {/* FALLBACK ARTWORK */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.18),transparent_65%)]" />

      <div className="absolute h-32 w-32 rounded-full border border-orange-500/20" />

      <div className="absolute h-44 w-44 rounded-full border border-orange-500/10" />

      <span
        aria-hidden="true"
        className="text-7xl opacity-60 sm:text-8xl"
      >
        {video.emoji}
      </span>


      {/* LOCAL THUMBNAIL */}

      {!imageError && video.thumbnail && (
        <img
          src={video.thumbnail}
          alt={video.title}
          loading={featured ? "eager" : "lazy"}
          onError={() => setImageError(true)}
          className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />
      )}


      {/* OVERLAY */}

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/30" />


      {/* CATEGORY */}

      <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/60 px-4 py-2 text-[10px] font-black uppercase tracking-wider text-white backdrop-blur-md">

        {video.category}

      </span>


      {/* PLAY BUTTON */}

      <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-black/30 backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:bg-red-600 sm:h-20 sm:w-20">

        <Play className="ml-1 h-7 w-7 fill-white text-white sm:h-8 sm:w-8" />

      </div>


      {/* DURATION */}

      <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-lg bg-black/80 px-3 py-2 text-xs font-bold text-white">

        <Clock3 className="h-3.5 w-3.5" />

        {video.duration}

      </div>


      {/* BRAND */}

      <div className="absolute bottom-5 left-4 flex items-center gap-2 text-xs font-black tracking-widest text-orange-400">

        <Mic2 className="h-4 w-4" />

        MMM

      </div>

    </div>
  );
}


// ==================================================
// VIDEO CARD
// ==================================================

function VideoCard({
  video,
  index,
}: {
  video: ComedyVideo;
  index: number;
}) {
  return (
    <motion.article
      layout
      initial={{
        opacity: 0,
        y: 25,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        scale: 0.95,
      }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.05, 0.2),
      }}
      className="group overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-950 transition duration-500 hover:border-orange-500/40 hover:shadow-2xl hover:shadow-red-500/5"
    >

      <Link
        href={`/videos/${video.slug}`}
        aria-label={`Watch ${video.title}`}
        className="block"
      >

        <VideoThumbnail video={video} />

      </Link>


      {/* VIDEO INFORMATION */}

      <div className="p-6">

        <div className="mb-4 flex items-center gap-3">

          <span className="rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1.5 text-xs font-bold text-orange-400">

            {video.category}

          </span>

          <span className="text-xs text-neutral-500">

            Stand-Up Comedy

          </span>

        </div>

        <Link href={`/videos/${video.slug}`}>

          <h3 className="text-2xl font-black leading-tight transition group-hover:text-orange-400">

            {video.title}

          </h3>

        </Link>

        <p className="mt-2 font-semibold text-orange-400/80">

          {video.hindiTitle}

        </p>

        <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-neutral-400">

          {video.description}

        </p>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">

          <span className="flex items-center gap-2 text-sm text-neutral-500">

            <Clock3 className="h-4 w-4" />

            {video.duration}

          </span>

          <Link
            href={`/videos/${video.slug}`}
            className="group/link inline-flex items-center gap-2 text-sm font-bold text-orange-400 transition hover:text-yellow-400"
          >

            Watch Video

            <ArrowUpRight className="h-4 w-4 transition group-hover/link:-translate-y-1 group-hover/link:translate-x-1" />

          </Link>

        </div>

      </div>

    </motion.article>
  );
}


// ==================================================
// MAIN VIDEOS PAGE
// ==================================================

export default function VideosPage() {

  const [activeCategory, setActiveCategory] =
    useState<string>("All Videos");

  const [searchQuery, setSearchQuery] =
    useState("");

  const [visibleCount, setVisibleCount] =
    useState(6);

  const [sortBy, setSortBy] =
    useState("featured");

  const featuredVideo = getFeaturedVideo();


  // ==================================================
  // FILTER AND SORT VIDEOS
  // ==================================================

  const filteredVideos = useMemo(() => {

    const query = searchQuery
      .trim()
      .toLowerCase();

    const result = videos.filter((video) => {

      const categoryMatch =
        activeCategory === "All Videos" ||
        video.category === activeCategory;

      const searchMatch = [
        video.title,
        video.hindiTitle,
        video.description,
        video.category,
        ...video.tags,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);

      return categoryMatch && searchMatch;

    });

    if (sortBy === "latest") {
      return [...result].sort((a, b) =>
        b.publishedAt.localeCompare(a.publishedAt)
      );
    }

    if (sortBy === "oldest") {
      return [...result].sort((a, b) =>
        a.publishedAt.localeCompare(b.publishedAt)
      );
    }

    if (sortBy === "alphabetical") {
      return [...result].sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    }

    return [...result].sort(
      (a, b) =>
        Number(Boolean(b.featured)) -
        Number(Boolean(a.featured))
    );

  }, [activeCategory, searchQuery, sortBy]);


  // ==================================================
  // RESET FILTERS
  // ==================================================

  const resetFilters = () => {
    setActiveCategory("All Videos");
    setSearchQuery("");
    setSortBy("featured");
    setVisibleCount(6);
  };


  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">


      {/* =============================================
          HERO SECTION
      ============================================= */}

      <section className="relative isolate flex min-h-[650px] items-center overflow-hidden">

        <div className="absolute inset-0 -z-10 bg-[#080808]" />

        <div className="absolute -left-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-red-700/20 blur-[160px]" />

        <div className="absolute -right-32 bottom-0 -z-10 h-[500px] w-[500px] rounded-full bg-orange-600/15 blur-[160px]" />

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

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{
              duration: 0.7,
            }}
          >

            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-red-500/30 bg-red-500/10 px-5 py-3">

              <Flame className="h-5 w-5 text-orange-500" />

              <span className="text-xs font-black uppercase tracking-[0.25em] text-orange-400">

                Mic Mein Mirchi

              </span>

            </div>

            <h1 className="text-6xl font-black leading-[0.95] tracking-tight sm:text-7xl xl:text-9xl">

              COMEDY

              <span className="block bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 bg-clip-text text-transparent">

                VIDEOS

              </span>

            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-neutral-400">

              Real-life stories, relatable Indian humour,
              unforgettable punchlines and entertaining
              stand-up performances.

            </p>

            <p className="mt-5 text-xl font-bold text-orange-400">

              हँसी भी देसी, पंचलाइन भी तीखी!

            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="#all-videos"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold transition hover:scale-105"
              >

                <Play className="h-5 w-5 fill-current" />

                Explore Videos

                <ArrowDown className="h-4 w-4 transition group-hover:translate-y-1" />

              </a>

              <Link
                href={`/videos/${featuredVideo.slug}`}
                className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-8 py-4 font-bold transition hover:border-orange-500 hover:bg-orange-500/10"
              >

                <Clapperboard className="h-5 w-5 text-orange-400" />

                Featured Video

              </Link>

            </div>

          </motion.div>


          {/* HERO FEATURED ARTWORK */}

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.8,
            }}
            className="relative"
          >

            <div className="absolute -inset-5 rounded-[3rem] bg-gradient-to-br from-red-600/15 to-orange-500/10 blur-3xl" />

            <Link
              href={`/videos/${featuredVideo.slug}`}
              className="relative block overflow-hidden rounded-[2.5rem] border border-orange-500/30 bg-neutral-950 shadow-2xl"
            >

              <VideoThumbnail
                video={featuredVideo}
                featured
              />

              <div className="p-7">

                <div className="mb-3 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-orange-400">

                  <Sparkles className="h-4 w-4" />

                  Featured Performance

                </div>

                <h2 className="text-2xl font-black sm:text-3xl">

                  {featuredVideo.title}

                </h2>

                <p className="mt-3 text-neutral-400">

                  {featuredVideo.hindiTitle}

                </p>

                <div className="mt-6 flex items-center justify-between">

                  <span className="text-sm text-neutral-500">

                    {featuredVideo.duration} min

                  </span>

                  <span className="flex items-center gap-2 font-bold text-orange-400">

                    Watch Now

                    <ArrowRight className="h-5 w-5" />

                  </span>

                </div>

              </div>

            </Link>

          </motion.div>

        </div>

      </section>


      {/* =============================================
          FEATURE STRIP
      ============================================= */}

      <section className="border-y border-white/10 bg-white/[0.025]">

        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-6 py-9 lg:grid-cols-4">

          {[
            {
              icon: Mic2,
              title: "Stand-Up",
              subtitle: "Original Performances",
            },
            {
              icon: Film,
              title: `${videos.length} Videos`,
              subtitle: "Comedy Collection",
            },
            {
              icon: Flame,
              title: "Desi Humour",
              subtitle: "Extra Mirchi",
            },
            {
              icon: Smile,
              title: "Entertainment",
              subtitle: "Relatable Comedy",
            },
          ].map((item) => {

            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-center gap-4 rounded-2xl p-3"
              >

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10">

                  <Icon className="h-6 w-6 text-orange-500" />

                </div>

                <div>

                  <h3 className="font-bold">

                    {item.title}

                  </h3>

                  <p className="mt-1 text-xs text-neutral-500">

                    {item.subtitle}

                  </p>

                </div>

              </div>
            );

          })}

        </div>

      </section>


      {/* =============================================
          COMEDY COLLECTION
      ============================================= */}

      <section
        id="all-videos"
        className="mx-auto max-w-7xl scroll-mt-28 px-6 py-24 lg:px-12"
      >

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
          }}
          variants={fadeUp}
          transition={{
            duration: 0.6,
          }}
          className="mb-12"
        >

          <div className="mb-5 flex items-center gap-3">

            <span className="h-[2px] w-12 bg-orange-500" />

            <span className="text-sm font-black uppercase tracking-[0.25em] text-orange-400">

              Comedy Collection

            </span>

          </div>

          <h2 className="text-5xl font-black tracking-tight sm:text-7xl">

            Explore

            <span className="ml-3 bg-gradient-to-r from-red-500 to-orange-400 bg-clip-text text-transparent">

              Videos.

            </span>

          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-400">

            Discover entertaining comedy performances
            inspired by everyday Indian life, family,
            office culture and relatable situations.

          </p>

        </motion.div>


        {/* SEARCH AND SORT */}

        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

          <div className="relative w-full max-w-xl">

            <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-500" />

            <input
              type="search"
              aria-label="Search comedy videos"
              placeholder="Search videos, topics or categories..."
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setVisibleCount(6);
              }}
              className="w-full rounded-2xl border border-white/10 bg-white/[0.04] py-4 pl-14 pr-12 text-white outline-none transition placeholder:text-neutral-600 focus:border-orange-500"
            />

            {searchQuery && (

              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setSearchQuery("");
                  setVisibleCount(6);
                }}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white"
              >

                <X className="h-5 w-5" />

              </button>

            )}

          </div>

          <select
            aria-label="Sort videos"
            value={sortBy}
            onChange={(event) => {
              setSortBy(event.target.value);
              setVisibleCount(6);
            }}
            className="rounded-2xl border border-white/10 bg-neutral-950 px-5 py-4 text-sm font-bold text-white outline-none focus:border-orange-500"
          >

            <option value="featured">
              Featured First
            </option>

            <option value="latest">
              Latest Videos
            </option>

            <option value="oldest">
              Oldest Videos
            </option>

            <option value="alphabetical">
              Alphabetical
            </option>

          </select>

        </div>


        {/* CATEGORY FILTER */}

        <div className="mb-8 flex flex-wrap gap-3">

          {videoCategories.map((category) => (

            <button
              key={category}
              type="button"
              aria-pressed={
                activeCategory === category
              }
              onClick={() => {
                setActiveCategory(category);
                setVisibleCount(6);
              }}
              className={`rounded-full border px-5 py-3 text-sm font-bold transition duration-300 ${
                activeCategory === category
                  ? "border-orange-500 bg-gradient-to-r from-red-600 to-orange-500 text-white"
                  : "border-white/10 bg-white/[0.03] text-neutral-400 hover:border-orange-500/50 hover:text-white"
              }`}
            >

              {category}

            </button>

          ))}

        </div>


        {/* RESULT COUNT */}

        <div className="mb-8 flex items-center justify-between">

          <p
            aria-live="polite"
            className="text-sm text-neutral-500"
          >

            Showing{" "}

            <span className="font-bold text-orange-400">

              {Math.min(
                visibleCount,
                filteredVideos.length
              )}

            </span>

            {" "}of {filteredVideos.length} videos

          </p>

          {(searchQuery ||
            activeCategory !== "All Videos" ||
            sortBy !== "featured") && (

            <button
              type="button"
              onClick={resetFilters}
              className="text-sm font-bold text-orange-400 transition hover:text-yellow-400"
            >

              Clear Filters

            </button>

          )}

        </div>


        {/* VIDEO GRID */}

        <motion.div
          layout
          className="grid grid-cols-1 gap-7 md:grid-cols-2 xl:grid-cols-3"
        >

          <AnimatePresence>

            {filteredVideos
              .slice(0, visibleCount)
              .map((video, index) => (

                <VideoCard
                  key={video.id}
                  video={video}
                  index={index}
                />

              ))}

          </AnimatePresence>

        </motion.div>


        {/* EMPTY STATE */}

        {filteredVideos.length === 0 && (

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.025] px-6 py-24 text-center">

            <Search className="mx-auto mb-6 h-16 w-16 text-neutral-600" />

            <h3 className="text-3xl font-black">

              No Videos Found

            </h3>

            <p className="mt-4 text-neutral-400">

              Try another search term or comedy category.

            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-8 rounded-full bg-orange-500 px-8 py-4 font-bold text-black transition hover:bg-orange-400"
            >

              Reset Filters

            </button>

          </div>

        )}


        {/* LOAD MORE */}

        {visibleCount < filteredVideos.length && (

          <div className="mt-14 text-center">

            <button
              type="button"
              onClick={() =>
                setVisibleCount(
                  (previous) => previous + 6
                )
              }
              className="group inline-flex items-center gap-3 rounded-full border border-orange-500/40 bg-orange-500/5 px-9 py-4 font-bold text-orange-400 transition hover:bg-orange-500 hover:text-black"
            >

              Load More Videos

              <ArrowDown className="h-5 w-5 transition group-hover:translate-y-1" />

            </button>

          </div>

        )}

      </section>


      {/* =============================================
          COMEDY CATEGORIES
      ============================================= */}

      <section className="border-y border-white/10 bg-white/[0.025] px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">

            <p className="mb-4 text-sm font-black uppercase tracking-[0.25em] text-orange-400">

              Find Your Favourite

            </p>

            <h2 className="text-4xl font-black sm:text-6xl">

              Comedy Categories

            </h2>

            <p className="mt-5 text-neutral-400">

              Different stories. Different flavours.
              Same extra mirchi.

            </p>

          </div>

          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">

            {[
              {
                name: "Desi Comedy",
                emoji: "🌶️",
              },
              {
                name: "Family",
                emoji: "😂",
              },
              {
                name: "Office",
                emoji: "💼",
              },
              {
                name: "Relationships",
                emoji: "😄",
              },
              {
                name: "Daily Life",
                emoji: "☕",
              },
              {
                name: "Social Satire",
                emoji: "🤔",
              },
              {
                name: "Duet Comedy",
                emoji: "🎙️",
              },
            ].map((category) => (

              <button
                type="button"
                key={category.name}
                onClick={() => {
                  setActiveCategory(category.name);
                  setSearchQuery("");
                  setVisibleCount(6);

                  document
                    .getElementById("all-videos")
                    ?.scrollIntoView({
                      behavior: "smooth",
                    });
                }}
                className="group rounded-[2rem] border border-white/10 bg-neutral-950 p-7 text-center transition duration-500 hover:-translate-y-2 hover:border-orange-500/40 hover:bg-orange-950/20"
              >

                <span className="block text-5xl transition duration-500 group-hover:scale-110">

                  {category.emoji}

                </span>

                <h3 className="mt-5 text-lg font-black">

                  {category.name}

                </h3>

                <p className="mt-2 text-sm text-neutral-500">

                  {
                    videos.filter(
                      (video) =>
                        video.category === category.name
                    ).length
                  }{" "}Videos

                </p>

              </button>

            ))}

          </div>

        </div>

      </section>


      {/* =============================================
          FINAL CTA
      ============================================= */}

      <section className="relative overflow-hidden px-6 py-28">

        <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-red-600/15 blur-[140px]" />

        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-orange-600/15 blur-[140px]" />

        <div className="relative mx-auto max-w-4xl text-center">

          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-[2rem] border border-orange-500/30 bg-orange-500/10">

            <Video className="h-10 w-10 text-orange-500" />

          </div>

          <p className="mb-5 text-sm font-black uppercase tracking-[0.3em] text-orange-400">

            Mic Mein Mirchi

          </p>

          <h2 className="text-4xl font-black leading-tight sm:text-6xl">

            Life Is Serious.

            <span className="block bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">

              Comedy Doesn&apos;t Have To Be.

            </span>

          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-neutral-400">

            Take a break from everyday routines and
            explore relatable stories, entertaining
            performances and unforgettable punchlines.

          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <a
              href="#all-videos"
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold transition hover:scale-105"
            >

              <Play className="h-5 w-5 fill-current" />

              Explore Comedy

            </a>

            <Link
              href="/reels"
              className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-8 py-4 font-bold transition hover:border-orange-500"
            >

              <Clapperboard className="h-5 w-5 text-orange-400" />

              Reels & Shorts

              <ArrowRight className="h-5 w-5" />

            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}
