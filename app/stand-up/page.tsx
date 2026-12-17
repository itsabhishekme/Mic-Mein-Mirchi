
import type { Metadata } from "next";
import Link from "next/link";

import {
  Mic2,
  Play,
  ArrowRight,
  ArrowUpRight,
  Flame,
  Laugh,
  Users,
  BriefcaseBusiness,
  Heart,
  Smartphone,
  House,
  Sparkles,
  CalendarDays,

  Quote,
  Ticket,
  Clapperboard,
  MessageCircle,
  Zap,
  Globe,
  ChevronRight,
} from "lucide-react";

/* =====================================================
   SEO METADATA
===================================================== */

export const metadata: Metadata = {
  title: "Stand-Up Comedy",

  description:
    "Experience Mic Mein Mirchi's Hindi stand-up comedy, desi humour, relatable punchlines, observational comedy and social satire by Abhishek Shrivastava.",

  keywords: [
    "Mic Mein Mirchi",
    "Stand Up Comedy",
    "Hindi Stand Up Comedy",
    "Abhishek Shrivastava",
    "Indian Comedy",
    "Desi Comedy",
    "Observational Comedy",
    "Hindi Comedy Videos",
    "Comedy Reels",
    "Social Satire",
    "Comedy Shows",
    "Funny Punchlines",
  ],

  openGraph: {
    title: "Stand-Up Comedy | Mic Mein Mirchi",

    description:
      "Sach Bhi, Satire Bhi, Mirchi Bhi! Discover relatable Hindi comedy and hilarious observations from everyday Indian life.",

    type: "website",
    locale: "en_IN",
    siteName: "Mic Mein Mirchi",
  },

  robots: {
    index: true,
    follow: true,
  },
};

/* =====================================================
   COMEDY CATEGORIES
===================================================== */

const comedyCategories = [
  {
    id: "family",
    title: "Desi Family",
    hindi: "घर-घर की कहानी",
    description:
      "Indian parents, relatives, family functions and the legendary question — Log kya kahenge?",
    icon: House,
    emoji: "🏠",
    gradient: "from-red-500/20 to-orange-500/5",
    iconColor: "text-red-400",
    border: "hover:border-red-500/50",
  },
  {
    id: "corporate",
    title: "Corporate Comedy",
    hindi: "ऑफिस का ड्रामा",
    description:
      "Office meetings, deadlines, managers, appraisals and the never-ending struggle for work-life balance.",
    icon: BriefcaseBusiness,
    emoji: "💼",
    gradient: "from-blue-500/20 to-cyan-500/5",
    iconColor: "text-blue-400",
    border: "hover:border-blue-500/50",
  },
  {
    id: "relationships",
    title: "Relationship Comedy",
    hindi: "प्यार और पंचलाइन",
    description:
      "Funny conversations, expectations, misunderstandings and the lighter side of relationships.",
    icon: Heart,
    emoji: "❤️",
    gradient: "from-pink-500/20 to-rose-500/5",
    iconColor: "text-pink-400",
    border: "hover:border-pink-500/50",
  },
  {
    id: "technology",
    title: "Digital Life",
    hindi: "ऑनलाइन दुनिया",
    description:
      "Online shopping, social media, smartphones and our increasingly complicated digital lives.",
    icon: Smartphone,
    emoji: "📱",
    gradient: "from-purple-500/20 to-indigo-500/5",
    iconColor: "text-purple-400",
    border: "hover:border-purple-500/50",
  },
  {
    id: "society",
    title: "Social Satire",
    hindi: "समाज की मिर्ची",
    description:
      "A humorous perspective on social expectations, everyday contradictions and Indian culture.",
    icon: Globe,
    emoji: "🌍",
    gradient: "from-yellow-500/20 to-amber-500/5",
    iconColor: "text-yellow-400",
    border: "hover:border-yellow-500/50",
  },
  {
    id: "everyday",
    title: "Everyday Comedy",
    hindi: "ज़िंदगी की कॉमेडी",
    description:
      "Traffic, neighbours, unexpected situations and ordinary moments with extraordinary punchlines.",
    icon: Laugh,
    emoji: "😂",
    gradient: "from-emerald-500/20 to-green-500/5",
    iconColor: "text-emerald-400",
    border: "hover:border-emerald-500/50",
  },
];

/* =====================================================
   FEATURED COMEDY CONCEPTS
===================================================== */

const featuredPerformances = [
  {
    id: 1,
    title: "Indian Parents: The Original CCTV",
    hindi: "भारतीय माता-पिता",
    category: "Desi Family",
    description:
      "Privacy at home? Indian parents have a completely different definition.",
    emoji: "😂",
    gradient: "from-red-950 via-neutral-900 to-black",
  },
  {
    id: 2,
    title: "Office Meetings: Kaam Kam, Drama Zyada",
    hindi: "ऑफिस मीटिंग",
    category: "Corporate Comedy",
    description:
      "A meeting to discuss why we have too many meetings.",
    emoji: "💼",
    gradient: "from-blue-950 via-neutral-900 to-black",
  },
  {
    id: 3,
    title: "Online Shopping: Saving Ka Scam",
    hindi: "ऑनलाइन शॉपिंग",
    category: "Digital Life",
    description:
      "When saving five hundred rupees somehow costs five thousand.",
    emoji: "🛒",
    gradient: "from-purple-950 via-neutral-900 to-black",
  },
  {
    id: 4,
    title: "Relatives: The Unofficial Interview Panel",
    hindi: "रिश्तेदारों के सवाल",
    category: "Desi Family",
    description:
      "Every family function comes with an unexpected interview.",
    emoji: "🤣",
    gradient: "from-orange-950 via-neutral-900 to-black",
  },
  {
    id: 5,
    title: "Relationship Status: It's Complicated",
    hindi: "प्यार की कॉमेडी",
    category: "Relationship Comedy",
    description:
      "Sometimes understanding a conversation is more difficult than an exam.",
    emoji: "❤️",
    gradient: "from-pink-950 via-neutral-900 to-black",
  },
  {
    id: 6,
    title: "Indian Traffic: The Daily Adventure",
    hindi: "ट्रैफिक की कहानी",
    category: "Everyday Comedy",
    description:
      "Google Maps says twenty minutes. Indian traffic says good luck.",
    emoji: "🚗",
    gradient: "from-emerald-950 via-neutral-900 to-black",
  },
];

/* =====================================================
   SIGNATURE PUNCHLINES
===================================================== */

const punchlines = [
  {
    id: 1,
    quote:
      "ज़िंदगी ने दिए problems, हमने बना दिए punchlines!",
    category: "Life Comedy",
  },
  {
    id: 2,
    quote:
      "ऑफिस में काम से ज़्यादा मुश्किल है, काम करते हुए दिखना!",
    category: "Corporate Comedy",
  },
  {
    id: 3,
    quote:
      "भारतीय रिश्तेदारों के पास सवाल इतने हैं कि Google भी नौकरी छोड़ दे!",
    category: "Desi Comedy",
  },
];

/* =====================================================
   BRAND FEATURES
===================================================== */

const brandFeatures = [
  {
    title: "Desi Humour",
    description:
      "Comedy inspired by the everyday experiences of Indian audiences.",
    icon: Laugh,
  },
  {
    title: "Original Punchlines",
    description:
      "Creative observations, fresh perspectives and original comedy ideas.",
    icon: Flame,
  },
  {
    title: "Relatable Stories",
    description:
      "Because the funniest stories are often the ones we actually live.",
    icon: MessageCircle,
  },
  {
    title: "Entertainment First",
    description:
      "A space to enjoy humour, share laughter and celebrate everyday life.",
    icon: Users,
  },
];


/* =====================================================
   MAIN STAND-UP PAGE
===================================================== */

export default function StandUpPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">

      {/* =================================================
          HERO SECTION
      ================================================= */}

      <section className="relative isolate flex min-h-[85vh] items-center overflow-hidden">

        {/* Background Image */}

        <div
          aria-hidden="true"
          className="absolute inset-0 -z-30 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('/images/banners/stand-up-banner.webp')",
          }}
        />

        {/* Background Overlays */}

        <div className="absolute inset-0 -z-20 bg-gradient-to-r from-black via-black/85 to-black/30" />

        <div className="absolute inset-0 -z-20 bg-gradient-to-t from-[#080808] via-transparent to-black/40" />

        {/* Ambient Lighting */}

        <div className="pointer-events-none absolute -left-40 top-10 -z-10 h-96 w-96 rounded-full bg-red-600/20 blur-[150px]" />

        <div className="pointer-events-none absolute -right-40 bottom-10 -z-10 h-96 w-96 rounded-full bg-orange-500/10 blur-[150px]" />

        <div className="relative mx-auto w-full max-w-7xl px-6 py-24 lg:px-12">

          {/* Breadcrumb */}

          <div className="mb-10 flex items-center gap-2 text-sm text-neutral-400">

            <Link
              href="/"
              className="transition hover:text-red-400"
            >
              Home
            </Link>

            <ChevronRight className="h-4 w-4" />

            <span className="text-orange-400">
              Stand-Up Comedy
            </span>

          </div>

          {/* Hero Content */}

          <div className="max-w-4xl">

            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-red-500/30 bg-red-500/10 px-5 py-3">

              <Flame className="h-5 w-5 text-red-500" />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-300">
                The Ultimate Desi Comedy Experience
              </span>

            </div>

            <h1 className="text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">

              Life Is Serious.

              <span className="mt-3 block bg-gradient-to-r from-red-500 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
                We Are Not.
              </span>

            </h1>

            <h2 className="mt-7 text-2xl font-black text-neutral-200 md:text-4xl">
              Mic Mein Mirchi
              <span className="ml-3">🎙️🌶️</span>
            </h2>

            <p className="mt-7 max-w-2xl text-base leading-relaxed text-neutral-300 md:text-xl">

              Welcome to a world where everyday problems become
              hilarious punchlines, ordinary stories become
              extraordinary comedy, and laughter comes with
              an extra dose of desi mirchi.

            </p>

            <p className="mt-6 text-xl font-bold text-orange-400 md:text-2xl">

              सच भी, Satire भी, मिर्ची भी!

            </p>

            {/* Hero Buttons */}

            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                href="/videos"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold text-white shadow-xl shadow-red-600/20 transition duration-300 hover:-translate-y-1 hover:shadow-red-600/40"
              >

                <Play className="h-5 w-5 fill-current" />

                Watch Comedy

                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />

              </Link>

              <Link
                href="/shows"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 bg-white/5 px-8 py-4 font-bold backdrop-blur-md transition hover:border-orange-500 hover:bg-orange-500/10"
              >

                <Ticket className="h-5 w-5 text-orange-400" />

                Explore Shows

              </Link>

            </div>

            {/* Hero Highlights */}

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm font-medium text-neutral-300">

              <span className="flex items-center gap-2">

                <Mic2 className="h-5 w-5 text-red-400" />

                Hindi Comedy

              </span>

              <span className="flex items-center gap-2">

                <Laugh className="h-5 w-5 text-yellow-400" />

                Relatable Humour

              </span>

              <span className="flex items-center gap-2">

                <Flame className="h-5 w-5 text-orange-400" />

                Desi Punchlines

              </span>

            </div>

          </div>

        </div>

      </section>

      {/* =================================================
          BRAND HIGHLIGHTS
      ================================================= */}

      <section className="relative border-y border-white/10 bg-[#101010]">

        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-white/10 px-4 py-8 md:grid-cols-4 md:divide-x lg:px-12">

          {[
            {
              icon: Mic2,
              value: "Desi",
              label: "Stand-Up Comedy",
            },
            {
              icon: Flame,
              value: "Fiery",
              label: "Punchlines",
            },
            {
              icon: Laugh,
              value: "Pure",
              label: "Entertainment",
            },
            {
              icon: Heart,
              value: "Real",
              label: "Life Stories",
            },
          ].map((item) => {

            const Icon = item.icon;

            return (

              <div
                key={item.label}
                className="flex flex-col items-center px-4 py-6 text-center"
              >

                <Icon className="mb-4 h-8 w-8 text-orange-400" />

                <h3 className="text-3xl font-black md:text-4xl">

                  {item.value}

                </h3>

                <p className="mt-2 text-sm text-neutral-400">

                  {item.label}

                </p>

              </div>

            );

          })}

        </div>

      </section>

      {/* =================================================
          ABOUT STAND-UP COMEDY
      ================================================= */}

      <section className="relative py-24 lg:py-32">

        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-12">

          {/* Visual Card */}

          <div className="relative">

            <div className="absolute -inset-5 rounded-[3rem] bg-gradient-to-br from-red-600/20 to-orange-600/10 blur-3xl" />

            <div className="relative flex min-h-[500px] flex-col items-center justify-center overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-[#26100c] via-[#111111] to-black p-8 text-center">

              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.15),transparent_60%)]" />

              <div className="relative flex h-40 w-40 items-center justify-center rounded-full border border-orange-500/30 bg-orange-500/10 shadow-[0_0_80px_rgba(249,115,22,0.15)]">

                <Mic2
                  strokeWidth={1.5}
                  className="h-24 w-24 text-orange-400"
                />

              </div>

              <div className="relative mt-8">

                <p className="text-sm font-bold uppercase tracking-[0.4em] text-neutral-400">

                  Presenting

                </p>

                <h2 className="mt-4 text-4xl font-black md:text-6xl">

                  MIC MEIN

                  <span className="mt-2 block bg-gradient-to-r from-red-500 to-orange-400 bg-clip-text text-transparent">

                    MIRCHI

                  </span>

                </h2>

                <p className="mt-5 font-bold text-yellow-400">

                  STAND-UP COMEDY

                </p>

              </div>

            </div>

          </div>

          {/* About Content */}

          <div>

            <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.25em] text-orange-400">

              <Sparkles className="h-5 w-5" />

              Beyond The Punchline

            </span>

            <h2 className="mt-6 text-4xl font-black leading-tight md:text-6xl">

              More Than Just

              <span className="block text-red-500">

                Making You Laugh.

              </span>

            </h2>

            <p className="mt-7 text-lg leading-relaxed text-neutral-400">

              Mic Mein Mirchi is a comedy platform created by
              Abhishek Shrivastava, celebrating the funny,
              unexpected and relatable moments of everyday life.

            </p>

            <p className="mt-5 text-lg leading-relaxed text-neutral-400">

              From Indian families and office culture to
              relationships, social media and everyday struggles,
              every story has a humorous side waiting to
              be discovered.

            </p>

            <div className="mt-8 rounded-2xl border-l-4 border-orange-500 bg-white/[0.04] p-6">

              <Quote className="mb-3 h-8 w-8 text-orange-400" />

              <p className="text-xl font-bold leading-relaxed">

                Comedy is not about escaping life.
                It is about discovering the laughter hidden
                within it.

              </p>

              <p className="mt-4 text-sm text-neutral-400">

                — Mic Mein Mirchi

              </p>

            </div>

            <Link
              href="/about"
              className="mt-8 inline-flex items-center gap-3 font-bold text-orange-400 transition hover:text-yellow-400"
            >

              Discover Our Story

              <ArrowRight className="h-5 w-5" />

            </Link>

          </div>

        </div>

      </section>

      {/* =================================================
          COMEDY CATEGORIES
      ================================================= */}

      <section className="relative border-y border-white/5 bg-[#0e0e0e] py-24">

        <div className="mx-auto max-w-7xl px-6 lg:px-12">

          <div className="mx-auto mb-16 max-w-3xl text-center">

            <span className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">

              Pick Your Flavour

            </span>

            <h2 className="mt-5 text-4xl font-black md:text-6xl">

              Every Mood.

              <span className="block text-red-500">

                Every Mirchi.

              </span>

            </h2>

            <p className="mt-6 text-lg leading-relaxed text-neutral-400">

              Explore comedy inspired by family, work,
              relationships, technology and the beautiful
              chaos of everyday life.

            </p>

          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {comedyCategories.map((category) => {

              const Icon = category.icon;

              return (

                <article
                  key={category.id}
                  className={`group relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br ${category.gradient} p-8 transition duration-500 hover:-translate-y-2 ${category.border}`}
                >

                  <div className="flex items-center justify-between">

                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5">

                      <Icon
                        className={`h-8 w-8 ${category.iconColor}`}
                      />

                    </div>

                    <span className="text-4xl">

                      {category.emoji}

                    </span>

                  </div>

                  <h3 className="mt-8 text-2xl font-black">

                    {category.title}

                  </h3>

                  <p
                    lang="hi"
                    className="mt-2 font-bold text-orange-300"
                  >

                    {category.hindi}

                  </p>

                  <p className="mt-4 min-h-24 leading-relaxed text-neutral-400">

                    {category.description}

                  </p>

                  <Link
                    href="/videos"
                    className="mt-7 inline-flex items-center gap-2 font-bold text-white transition group-hover:text-orange-400"
                  >

                    Explore Comedy

                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1" />

                  </Link>

                </article>

              );

            })}

          </div>

        </div>

      </section>

      {/* =================================================
          FEATURED PERFORMANCES
      ================================================= */}

      <section className="py-24 lg:py-32">

        <div className="mx-auto max-w-7xl px-6 lg:px-12">

          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div>

              <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.3em] text-orange-400">

                <Clapperboard className="h-5 w-5" />

                Comedy Spotlight

              </span>

              <h2 className="mt-5 text-4xl font-black md:text-6xl">

                Featured

                <span className="block text-red-500">

                  Comedy Stories

                </span>

              </h2>

            </div>

            <Link
              href="/videos"
              className="inline-flex w-fit items-center gap-3 rounded-full border border-white/15 px-6 py-3 font-bold transition hover:border-red-500 hover:bg-red-500/10"
            >

              All Videos

              <ArrowRight className="h-5 w-5" />

            </Link>

          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

            {featuredPerformances.map((performance) => (

              <article
                key={performance.id}
                className="group overflow-hidden rounded-[2rem] border border-white/10 bg-[#111111] transition duration-500 hover:-translate-y-2 hover:border-red-500/40"
              >

                {/* Concept Artwork */}

                <div
                  className={`relative flex aspect-video items-center justify-center overflow-hidden bg-gradient-to-br ${performance.gradient}`}
                >

                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.07),transparent_65%)]" />

                  <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/50 px-4 py-2 text-xs font-bold text-orange-300 backdrop-blur-md">

                    {performance.category}

                  </span>

                  <span className="text-7xl transition duration-500 group-hover:scale-110">

                    {performance.emoji}

                  </span>

                  <div className="absolute bottom-4 right-4 rounded-lg bg-black/60 px-3 py-2 text-xs font-semibold text-neutral-300">

                    Comedy Concept

                  </div>

                </div>

                {/* Card Information */}

                <div className="p-7">

                  <p
                    lang="hi"
                    className="mb-3 text-sm font-bold text-orange-400"
                  >

                    {performance.hindi}

                  </p>

                  <h3 className="text-xl font-black leading-snug transition group-hover:text-red-400">

                    {performance.title}

                  </h3>

                  <p className="mt-4 min-h-16 leading-relaxed text-neutral-400">

                    {performance.description}

                  </p>

                  <Link
                    href="/videos"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-orange-400 transition hover:text-yellow-400"
                  >

                    Explore Videos

                    <ArrowRight className="h-4 w-4" />

                  </Link>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* =================================================
          SIGNATURE PUNCHLINES
      ================================================= */}

      <section className="relative isolate overflow-hidden border-y border-red-500/20 bg-[#160909] py-24">

        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.15),transparent_70%)]" />

        <div className="mx-auto max-w-7xl px-6 lg:px-12">

          <div className="mb-14 text-center">

            <Flame className="mx-auto mb-6 h-12 w-12 text-orange-400" />

            <span className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">

              The Mirchi Collection

            </span>

            <h2 className="mt-5 text-4xl font-black md:text-6xl">

              Signature

              <span className="block text-red-500">

                Punchlines

              </span>

            </h2>

            <p className="mt-5 text-neutral-400">

              छोटी सी बात, बड़ी सी हँसी!

            </p>

          </div>

          <div className="grid gap-7 lg:grid-cols-3">

            {punchlines.map((punchline) => (

              <article
                key={punchline.id}
                className="relative flex flex-col rounded-[2rem] border border-red-500/20 bg-black/30 p-8 backdrop-blur-sm transition duration-300 hover:border-orange-500/50"
              >

                <Quote className="mb-7 h-10 w-10 text-red-500" />

                <blockquote
                  lang="hi"
                  className="flex-1 text-xl font-bold leading-relaxed md:text-2xl"
                >

                  “{punchline.quote}”

                </blockquote>

                <div className="mt-8 border-t border-white/10 pt-5">

                  <p className="font-bold text-orange-400">

                    Mic Mein Mirchi

                  </p>

                  <p className="mt-1 text-xs uppercase tracking-widest text-neutral-500">

                    {punchline.category}

                  </p>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* =================================================
          WHY MIC MEIN MIRCHI
      ================================================= */}

      <section className="py-24">

        <div className="mx-auto max-w-7xl px-6 lg:px-12">

          <div className="mx-auto mb-16 max-w-3xl text-center">

            <span className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">

              Our Comedy Philosophy

            </span>

            <h2 className="mt-5 text-4xl font-black md:text-6xl">

              Why

              <span className="block text-red-500">

                Mic Mein Mirchi?

              </span>

            </h2>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {brandFeatures.map((feature) => {

              const Icon = feature.icon;

              return (

                <article
                  key={feature.title}
                  className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-7 text-center transition duration-300 hover:-translate-y-2 hover:border-orange-500/40"
                >

                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[1.5rem] bg-gradient-to-br from-red-500/20 to-orange-500/10">

                    <Icon className="h-9 w-9 text-orange-400" />

                  </div>

                  <h3 className="mt-7 text-xl font-black">

                    {feature.title}

                  </h3>

                  <p className="mt-4 leading-relaxed text-neutral-400">

                    {feature.description}

                  </p>

                </article>

              );

            })}

          </div>

        </div>

      </section>

      {/* =================================================
          LIVE SHOWS AND BOOKING
      ================================================= */}

      <section className="px-6 pb-24 lg:px-12">

        <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[3rem] border border-orange-500/20 bg-gradient-to-br from-[#311009] via-[#180b08] to-black px-8 py-16 md:px-16 md:py-24">

          <div className="absolute -right-20 -top-20 -z-10 h-96 w-96 rounded-full bg-orange-600/20 blur-[130px]" />

          <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto]">

            <div>

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-sm font-bold text-orange-400">

                <CalendarDays className="h-4 w-4" />

                Live Comedy Experience

              </div>

              <h2 className="text-4xl font-black leading-tight md:text-6xl">

                Bring The Mirchi

                <span className="block text-orange-400">

                  To Your Event!

                </span>

              </h2>

              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-300">

                Interested in a comedy performance for a
                corporate event, college festival, private
                gathering or community celebration?
                Explore our booking enquiry page.

              </p>

              <div className="mt-9 flex flex-wrap gap-4">

                <Link
                  href="/booking"
                  className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold transition hover:-translate-y-1"
                >

                  <Ticket className="h-5 w-5" />

                  Booking Enquiry

                  <ArrowRight className="h-5 w-5" />

                </Link>

                <Link
                  href="/shows"
                  className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-8 py-4 font-bold transition hover:border-orange-500"
                >

                  Upcoming Shows

                </Link>

              </div>

            </div>

            <div
              aria-hidden="true"
              className="mx-auto flex h-52 w-52 items-center justify-center rounded-full border border-orange-500/20 bg-orange-500/10 shadow-[0_0_80px_rgba(249,115,22,0.15)]"
            >

              <Mic2
                strokeWidth={1.5}
                className="h-32 w-32 text-orange-400"
              />

            </div>

          </div>

        </div>

      </section>

      {/* =================================================
          FINAL CTA
      ================================================= */}

      <section className="relative isolate overflow-hidden py-28 text-center">

        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(220,38,38,0.12),transparent_65%)]" />

        <div className="mx-auto max-w-4xl px-6">

          <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full border border-red-500/30 bg-red-500/10">

            <Zap className="h-12 w-12 text-orange-400" />

          </div>

          <p className="text-sm font-bold uppercase tracking-[0.35em] text-orange-400">

            Keep Laughing. Keep Living.

          </p>

          <h2 className="mt-6 text-5xl font-black leading-tight md:text-7xl">

            ज़िंदगी में थोड़ा

            <span className="block bg-gradient-to-r from-red-500 via-orange-400 to-yellow-400 bg-clip-text text-transparent">

              Mirchi होना चाहिए!

            </span>

          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-neutral-400">

            Because every day deserves a little laughter,
            every story deserves a punchline, and every
            moment deserves to be enjoyed.

          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <Link
              href="/reels"
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold shadow-xl shadow-red-600/20 transition hover:-translate-y-1"
            >

              <Play className="h-5 w-5 fill-current" />

              Watch Comedy Reels

              <ArrowRight className="h-5 w-5" />

            </Link>

            <Link
              href="/community"
              className="inline-flex items-center gap-3 rounded-full border border-white/20 px-8 py-4 font-bold transition hover:border-orange-500 hover:bg-orange-500/10"
            >

              <Users className="h-5 w-5 text-orange-400" />

              Join Community

            </Link>

          </div>

          <div className="mt-12">

            <p className="text-2xl font-black">

              Mic Mein Mirchi 🎙️🌶️

            </p>

            <p className="mt-3 font-semibold text-orange-400">

              Sach Bhi, Satire Bhi, Mirchi Bhi!

            </p>

          </div>

        </div>

      </section>

    </main>
  );
}
