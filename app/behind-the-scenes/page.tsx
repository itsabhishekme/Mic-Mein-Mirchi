
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  Mic2,
  Camera,
  Clapperboard,
  Film,
  NotebookPen,
  Headphones,
  Video,
  Sparkles,
  Flame,
  Laugh,
  Lightbulb,
  Users,
  Clock,
  PlayCircle,
  Heart,
  ChevronRight,
} from "lucide-react";

/* =========================================================
   SEO METADATA
========================================================= */

export const metadata: Metadata = {
  title: "Behind the Scenes | Mic Mein Mirchi",

  description:
    "Discover what happens behind the microphone at Mic Mein Mirchi. Explore comedy writing, rehearsals, backstage moments, creative storytelling and the making of stand-up comedy.",

  keywords: [
    "Mic Mein Mirchi",
    "Behind the Scenes",
    "Abhishek Shrivastava",
    "Stand Up Comedy",
    "Comedy Making",
    "Comedy Writing",
    "Indian Comedy",
    "Hindi Comedy",
    "Backstage Comedy",
    "Desi Comedy",
    "Comedy Rehearsals",
  ],

  openGraph: {
    title: "Behind the Scenes | Mic Mein Mirchi",

    description:
      "Beyond the microphone, beyond the laughter. Discover the creative process behind every punchline.",

    type: "website",

    siteName: "Mic Mein Mirchi",

    images: [
      {
        url: "/images/behind-the-scenes/hero.webp",
        width: 1920,
        height: 1080,
        alt: "Mic Mein Mirchi Behind the Scenes",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Behind the Scenes | Mic Mein Mirchi",

    description:
      "Every punchline has a story behind it.",
  },
};

/* =========================================================
   CREATIVE PROCESS
========================================================= */

const creativeProcess = [
  {
    number: "01",

    icon: Lightbulb,

    title: "Finding the Funny",

    description:
      "Every joke begins with an observation. Everyday situations, family conversations and unexpected moments become the foundation of comedy.",

    color: "from-yellow-500/20 to-orange-500/5",
  },

  {
    number: "02",

    icon: NotebookPen,

    title: "Writing the Punchlines",

    description:
      "Turning ordinary experiences into extraordinary laughter through storytelling, clever timing and a little extra mirchi.",

    color: "from-red-500/20 to-orange-500/5",
  },

  {
    number: "03",

    icon: Mic2,

    title: "Rehearsals & Delivery",

    description:
      "Practicing expressions, pauses, voice modulation and delivery until every punchline finds its perfect rhythm.",

    color: "from-purple-500/20 to-pink-500/5",
  },

  {
    number: "04",

    icon: Camera,

    title: "Lights, Camera, Comedy",

    description:
      "Creating the right atmosphere with lighting, camera angles, sound and the unmistakable energy of a comedy stage.",

    color: "from-blue-500/20 to-cyan-500/5",
  },

  {
    number: "05",

    icon: Clapperboard,

    title: "Editing the Magic",

    description:
      "Bringing together performances, reactions and creative edits to make every comedy video an entertaining experience.",

    color: "from-green-500/20 to-emerald-500/5",
  },

  {
    number: "06",

    icon: Laugh,

    title: "Sharing the Laughter",

    description:
      "Taking the finished comedy performance from the stage to audiences across YouTube, Facebook and Instagram.",

    color: "from-orange-500/20 to-red-500/5",
  },
];

/* =========================================================
   BEHIND THE SCENES STORIES
========================================================= */

const backstageStories = [
  {
    id: 1,

    title: "Before the First Punchline",

    category: "Comedy Writing",

    description:
      "Discover how everyday observations become relatable jokes and memorable comedy moments.",

    image:
      "/images/behind-the-scenes/comedy-writing.webp",

    icon: NotebookPen,

    duration: "Creative Process",
  },

  {
    id: 2,

    title: "The Art of Getting the Timing Right",

    category: "Rehearsals",

    description:
      "Explore the practice, pauses and expressions that turn a simple joke into a powerful punchline.",

    image:
      "/images/behind-the-scenes/rehearsal.webp",

    icon: Mic2,

    duration: "Stage Preparation",
  },

  {
    id: 3,

    title: "Creating the Comedy Club Experience",

    category: "Production",

    description:
      "From warm spotlights to microphone placement, discover the details behind a cinematic comedy atmosphere.",

    image:
      "/images/behind-the-scenes/production.webp",

    icon: Camera,

    duration: "Production Journey",
  },

  {
    id: 4,

    title: "When Things Don't Go as Planned",

    category: "Fun Moments",

    description:
      "Unexpected mistakes, forgotten lines and spontaneous laughter are all part of the creative journey.",

    image:
      "/images/behind-the-scenes/bloopers.webp",

    icon: Laugh,

    duration: "Unscripted Moments",
  },

  {
    id: 5,

    title: "Behind Every Comedy Reel",

    category: "Video Creation",

    description:
      "Discover how short comedy concepts are transformed into entertaining reels and digital performances.",

    image:
      "/images/behind-the-scenes/video-creation.webp",

    icon: Video,

    duration: "Content Creation",
  },

  {
    id: 6,

    title: "From Raw Footage to Final Cut",

    category: "Post Production",

    description:
      "Explore the editing decisions, sound design and creative details that shape the final comedy experience.",

    image:
      "/images/behind-the-scenes/editing.webp",

    icon: Headphones,

    duration: "Post Production",
  },
];

/* =========================================================
   BACKSTAGE GALLERY
========================================================= */

const galleryImages = [
  {
    id: 1,
    title: "Before the Show",
    image: "/images/behind-the-scenes/gallery-01.webp",
  },

  {
    id: 2,
    title: "The Writing Desk",
    image: "/images/behind-the-scenes/gallery-02.webp",
  },

  {
    id: 3,
    title: "Microphone Check",
    image: "/images/behind-the-scenes/gallery-03.webp",
  },

  {
    id: 4,
    title: "Production Moments",
    image: "/images/behind-the-scenes/gallery-04.webp",
  },

  {
    id: 5,
    title: "Stage Rehearsals",
    image: "/images/behind-the-scenes/gallery-05.webp",
  },

  {
    id: 6,
    title: "Behind the Camera",
    image: "/images/behind-the-scenes/gallery-06.webp",
  },
];

/* =========================================================
   BRAND VALUES
========================================================= */

const brandValues = [
  {
    icon: Flame,
    title: "Bold Humour",
    description: "A little extra mirchi in every punchline.",
  },

  {
    icon: Heart,
    title: "Authentic Stories",
    description: "Comedy inspired by relatable everyday experiences.",
  },

  {
    icon: Sparkles,
    title: "Creative Freedom",
    description: "Exploring fresh ideas and unexpected perspectives.",
  },

  {
    icon: Users,
    title: "Shared Laughter",
    description: "Connecting people through the joy of comedy.",
  },
];


/* =========================================================
   MAIN PAGE
========================================================= */

export default function BehindTheScenesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">

      {/* =====================================================
          HERO SECTION
      ===================================================== */}

      <section className="relative flex min-h-[750px] items-center overflow-hidden">

        {/* Background Image */}

        <Image
          src="/images/behind-the-scenes/hero.webp"
          alt="Mic Mein Mirchi backstage comedy atmosphere"
          fill
          preload
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Dark Overlays */}

        <div className="absolute inset-0 bg-black/55" />

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-black/20" />

        {/* Background Glow */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-red-600/20 blur-[150px]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 lg:px-12">

          <div className="max-w-4xl">

            {/* Breadcrumb */}

            <nav
              aria-label="Breadcrumb"
              className="mb-12 flex flex-wrap items-center gap-2 text-sm text-neutral-400"
            >

              <Link
                href="/"
                className="transition hover:text-orange-400"
              >
                Home
              </Link>

              <ChevronRight size={15} />

              <span
                aria-current="page"
                className="text-orange-400"
              >
                Behind the Scenes
              </span>

            </nav>

            {/* Badge */}

            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-3 text-sm font-semibold text-orange-400">

              <Clapperboard size={17} />

              THE MAKING OF LAUGHTER

            </div>

            {/* Heading */}

            <h1 className="text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-[100px]">

              Behind the

              <span className="mt-3 block bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent">

                Scenes.

              </span>

            </h1>

            {/* Description */}

            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-neutral-300 sm:text-xl">

              Beyond the microphone, beyond the spotlight,
              beyond the laughter. Discover the stories,
              struggles, creativity and preparation behind
              every punchline at Mic Mein Mirchi.

            </p>

            <p className="mt-6 text-lg font-bold italic text-orange-400">

              Every Punchline Has a Story Behind It.

            </p>

            {/* Buttons */}

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="#creative-process"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold text-white shadow-xl shadow-red-900/30 transition duration-300 hover:-translate-y-1"
              >

                <Film size={20} />

                Explore the Journey

                <ArrowRight size={18} />

              </a>

              <Link
                href="/videos"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/5 px-8 py-4 font-bold backdrop-blur-md transition hover:border-orange-500/50 hover:bg-white/10"
              >

                <PlayCircle size={21} />

                Watch Comedy

              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================================
          INTRODUCTION SECTION
      ===================================================== */}

      <section className="relative px-6 py-24 lg:px-12">

        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          {/* Image */}

          <div className="group relative min-h-[380px] overflow-hidden rounded-[2rem] border border-white/10 sm:min-h-[520px]">

            <Image
              src="/images/behind-the-scenes/backstage.webp"
              alt="Preparing for a stand-up comedy performance"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />

            <div className="absolute bottom-8 left-8 right-8">

              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-xs font-bold">

                <Mic2 size={15} />

                MIC MEIN MIRCHI

              </div>

              <h2 className="text-3xl font-black">

                More Than Just a Mic.

              </h2>

            </div>

          </div>

          {/* Content */}

          <div>

            <div className="mb-6 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.25em] text-orange-400">

              <span className="h-px w-10 bg-orange-500" />

              The Untold Side

            </div>

            <h2 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">

              Laughter Doesn&apos;t

              <span className="block text-orange-500">

                Happen by Accident.

              </span>

            </h2>

            <p className="mt-7 text-lg leading-relaxed text-neutral-400">

              What audiences experience in a few minutes
              is shaped by observation, writing, rehearsals,
              creative decisions and the courage to try
              something different.

            </p>

            <p className="mt-5 text-lg leading-relaxed text-neutral-400">

              Mic Mein Mirchi is about discovering humour
              in everyday life, turning ordinary conversations
              into memorable stories and finding laughter
              in unexpected places.

            </p>

            <blockquote className="mt-8 rounded-r-2xl border-l-4 border-orange-500 bg-orange-500/5 p-6">

              <p className="text-xl font-semibold italic leading-relaxed text-neutral-200">

                &ldquo;The audience sees the laughter.
                Behind it lies a journey of creativity,
                preparation and countless little moments.&rdquo;

              </p>

              <cite className="mt-4 block text-sm font-bold not-italic text-orange-400">

                — Mic Mein Mirchi

              </cite>

            </blockquote>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-3 font-bold text-orange-400 transition hover:text-yellow-400"
            >

              Discover Our Story

              <ArrowUpRight size={18} />

            </Link>

          </div>

        </div>

      </section>

      {/* =====================================================
          CREATIVE PROCESS SECTION
      ===================================================== */}

      <section
        id="creative-process"
        className="relative scroll-mt-24 border-y border-white/5 bg-[#101010] px-6 py-28 lg:px-12"
      >

        <div className="mx-auto max-w-7xl">

          {/* Section Heading */}

          <div className="mx-auto mb-16 max-w-3xl text-center">

            <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-5 py-2 text-sm font-bold uppercase tracking-wider text-orange-400">

              <Sparkles size={16} />

              From Idea to Stage

            </span>

            <h2 className="mt-6 text-4xl font-black sm:text-6xl">

              How Comedy

              <span className="block bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">

                Comes Alive.

              </span>

            </h2>

            <p className="mt-6 text-lg leading-relaxed text-neutral-400">

              From the first observation to the final
              performance, explore the creative journey
              behind Mic Mein Mirchi.

            </p>

          </div>

          {/* Process Cards */}

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {creativeProcess.map((item) => {

              const Icon = item.icon;

              return (

                <article
                  key={item.number}
                  className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#151515] p-8 transition duration-500 hover:-translate-y-2 hover:border-orange-500/40"
                >

                  <span
                    aria-hidden="true"
                    className="absolute right-5 top-2 text-7xl font-black text-white/[0.04] transition group-hover:text-orange-500/10"
                  >

                    {item.number}

                  </span>

                  <div
                    className={`mb-7 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br ${item.color}`}
                  >

                    <Icon
                      size={34}
                      className="text-orange-400 transition duration-500 group-hover:scale-110"
                    />

                  </div>

                  <span className="text-xs font-bold uppercase tracking-widest text-orange-500">

                    Step {item.number}

                  </span>

                  <h3 className="mt-3 text-2xl font-black">

                    {item.title}

                  </h3>

                  <p className="mt-4 leading-relaxed text-neutral-400">

                    {item.description}

                  </p>

                  <div className="mt-7 h-1 w-12 rounded-full bg-gradient-to-r from-red-600 to-yellow-400 transition-all duration-500 group-hover:w-24" />

                </article>

              );

            })}

          </div>

        </div>

      </section>

      {/* =====================================================
          BACKSTAGE STORIES
      ===================================================== */}

      <section className="px-6 py-28 lg:px-12">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">

            <div className="max-w-3xl">

              <div className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-orange-400">

                <span className="h-px w-10 bg-orange-500" />

                Beyond the Spotlight

              </div>

              <h2 className="text-4xl font-black sm:text-6xl">

                Backstage

                <span className="text-orange-500">

                  {" "}Stories.

                </span>

              </h2>

              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-400">

                Discover the moments, creative decisions
                and experiences that make the comedy
                journey special.

              </p>

            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-3 self-start rounded-full border border-white/15 px-6 py-3 font-semibold transition hover:border-orange-500 hover:text-orange-400 lg:self-auto"
            >

              Explore Our Blog

              <ArrowRight size={18} />

            </Link>

          </div>

          {/* Story Cards */}

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

            {backstageStories.map((story) => {

              const Icon = story.icon;

              return (

                <article
                  key={story.id}
                  className="group overflow-hidden rounded-[2rem] border border-white/10 bg-[#111111] transition duration-500 hover:-translate-y-2 hover:border-orange-500/40"
                >

                  {/* Story Image */}

                  <div className="relative aspect-video overflow-hidden">

                    <Image
                      src={story.image}
                      alt={story.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                    <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/70 px-4 py-2 text-xs font-bold text-orange-400 backdrop-blur-lg">

                      {story.category}

                    </span>

                    <div className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/60 text-orange-400 backdrop-blur-md">

                      <Icon size={22} />

                    </div>

                  </div>

                  {/* Story Content */}

                  <div className="p-7">

                    <div className="mb-4 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-neutral-500">

                      <Clock size={14} />

                      {story.duration}

                    </div>

                    <h3 className="text-2xl font-black leading-snug transition group-hover:text-orange-400">

                      {story.title}

                    </h3>

                    <p className="mt-4 leading-relaxed text-neutral-400">

                      {story.description}

                    </p>

                  </div>

                </article>

              );

            })}

          </div>

        </div>

      </section>

      {/* =====================================================
          CREATOR MESSAGE SECTION
      ===================================================== */}

      <section className="relative overflow-hidden border-y border-orange-500/10 bg-gradient-to-br from-[#1c0905] via-[#110b08] to-black px-6 py-28 lg:px-12">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-orange-600/10 blur-[140px]"
        />

        <div className="relative mx-auto max-w-4xl text-center">

          <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full border border-orange-500/30 bg-orange-500/10">

            <Mic2
              size={44}
              className="text-orange-400"
            />

          </div>

          <span className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">

            Behind the Microphone

          </span>

          <h2 className="mt-7 text-4xl font-black leading-tight sm:text-6xl">

            Comedy Is Not Just

            <span className="block text-orange-500">

              About Making People Laugh.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg italic leading-relaxed text-neutral-300 sm:text-2xl">

            It is about seeing life differently, finding
            humour in ordinary situations and turning
            familiar experiences into moments people
            can laugh about together.

          </p>

          <div className="mx-auto mt-10 h-px w-24 bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

          <div className="mt-8">

            <h3 className="text-2xl font-black">

              Abhishek Shrivastava

            </h3>

            <p className="mt-2 text-sm font-medium tracking-wide text-orange-400">

              Creator — Mic Mein Mirchi

            </p>

          </div>

        </div>

      </section>

      {/* =====================================================
          BACKSTAGE GALLERY
      ===================================================== */}

      <section className="px-6 py-28 lg:px-12">

        <div className="mx-auto max-w-7xl">

          <div className="mb-16 text-center">

            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-5 py-2 text-sm font-bold text-orange-400">

              <Camera size={17} />

              CAPTURED MOMENTS

            </div>

            <h2 className="mt-6 text-4xl font-black sm:text-6xl">

              Behind the

              <span className="text-orange-500">

                {" "}Camera.

              </span>

            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-lg text-neutral-400">

              A visual exploration of the preparation,
              creativity and atmosphere behind the comedy.

            </p>

          </div>

          {/* Gallery Grid */}

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {galleryImages.map((item) => (

              <figure
                key={item.id}
                className="group relative aspect-[4/3] overflow-hidden rounded-[1.75rem] border border-white/10"
              >

                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />

                <figcaption className="absolute bottom-6 left-6 right-6 flex items-center justify-between gap-3">

                  <h3 className="text-xl font-bold">

                    {item.title}

                  </h3>

                  <Camera
                    size={22}
                    className="text-orange-400"
                  />

                </figcaption>

              </figure>

            ))}

          </div>

          <div className="mt-12 text-center">

            <Link
              href="/gallery"
              className="inline-flex items-center gap-3 rounded-full bg-white/5 px-8 py-4 font-bold ring-1 ring-white/15 transition hover:bg-orange-500 hover:ring-orange-500"
            >

              View Full Gallery

              <ArrowRight size={19} />

            </Link>

          </div>

        </div>

      </section>

      {/* =====================================================
          BRAND VALUES SECTION
      ===================================================== */}

      <section className="border-y border-white/5 bg-[#101010] px-6 py-24 lg:px-12">

        <div className="mx-auto max-w-7xl">

          <div className="mb-14 text-center">

            <h2 className="text-4xl font-black sm:text-5xl">

              What Makes Us

              <span className="text-orange-500">

                {" "}Different?

              </span>

            </h2>

            <p className="mt-5 text-lg text-neutral-400">

              The creative spirit behind Mic Mein Mirchi.

            </p>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {brandValues.map((value) => {

              const Icon = value.icon;

              return (

                <article
                  key={value.title}
                  className="group rounded-[2rem] border border-white/10 bg-black/40 p-8 text-center transition duration-500 hover:-translate-y-2 hover:border-orange-500/30"
                >

                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-400 transition group-hover:bg-orange-500 group-hover:text-white">

                    <Icon size={29} />

                  </div>

                  <h3 className="text-xl font-black">

                    {value.title}

                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-neutral-400">

                    {value.description}

                  </p>

                </article>

              );

            })}

          </div>

        </div>

      </section>

      
      {/* =====================================================
          FINAL CALL TO ACTION
      ===================================================== */}

      <section className="px-6 pb-28 lg:px-12">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[3rem] border border-orange-500/20 bg-gradient-to-br from-red-950 via-[#190a07] to-black px-8 py-20 text-center sm:px-16 sm:py-28">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-red-600/20 blur-[120px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-orange-600/20 blur-[120px]"
          />

          <div className="relative z-10">

            <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-orange-500/30 bg-orange-500/10">

              <Flame
                size={40}
                className="text-orange-400"
              />

            </div>

            <h2 className="text-4xl font-black leading-tight sm:text-6xl lg:text-7xl">

              Ready for Some

              <span className="block bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent">

                Extra Mirchi?

              </span>

            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-neutral-300">

              Explore relatable stories, entertaining
              performances, comedy reels and unexpected
              punchlines. Because life is better with laughter.

            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">

              <Link
                href="/videos"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-9 py-4 font-bold shadow-xl shadow-red-900/30 transition hover:-translate-y-1"
              >

                <PlayCircle size={21} />

                Watch Our Comedy

              </Link>

              <Link
                href="/community"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/5 px-9 py-4 font-bold transition hover:border-orange-500 hover:bg-white/10"
              >

                <Users size={21} />

                Join Our Community

              </Link>

            </div>

            <p className="mt-10 text-lg font-black italic text-orange-400">

              Sach Bhi, Satire Bhi, Mirchi Bhi!

            </p>

          </div>

        </div>

      </section>

    </main>
  );
}
