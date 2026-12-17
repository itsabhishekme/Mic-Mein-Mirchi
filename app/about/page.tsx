
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  Mic2,
  Flame,
  Laugh,
  Heart,
  Target,
  Eye,
  Users,
  Clapperboard,
  MessageCircle,
  Sparkles,
  Quote,
  Play,
  CalendarDays,
  Coffee,
  BriefcaseBusiness,
  House,
  Globe,
  Lightbulb,
  Camera,
  CheckCircle2,
  
} from "lucide-react";

/* =========================================
   SEO METADATA
========================================= */

export const metadata: Metadata = {
  title: "About Us | Mic Mein Mirchi",

  description:
    "Discover the story behind Mic Mein Mirchi, a stand-up comedy and entertainment platform created by Abhishek Shrivastava. Desi humour, relatable stories, social satire and unforgettable punchlines.",

  keywords: [
    "Mic Mein Mirchi",
    "Abhishek Shrivastava",
    "Stand Up Comedy",
    "Hindi Comedy",
    "Desi Comedy",
    "Indian Comedy",
    "Comedy Creator",
    "Social Satire",
    "Observational Comedy",
    "Comedy Reels",
    "Comedy Shorts",
  ],

  authors: [
    {
      name: "Abhishek Shrivastava",
    },
  ],

  openGraph: {
    title: "About Us | Mic Mein Mirchi",

    description:
      "Meet the creator and discover the story behind Mic Mein Mirchi.",

    type: "website",

    images: [
      {
        url: "/images/banners/hero-banner.webp",
        width: 1200,
        height: 630,
        alt: "Mic Mein Mirchi Stand-Up Comedy",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "About Mic Mein Mirchi",
    description:
      "Sach Bhi, Satire Bhi, Mirchi Bhi!",
    images: ["/images/banners/hero-banner.webp"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

/* =========================================
   BRAND VALUES
========================================= */

const brandValues = [
  {
    icon: Laugh,
    title: "Laughter First",
    description:
      "Turning ordinary moments into extraordinary laughter through relatable comedy.",
    color: "text-yellow-400",
    background: "bg-yellow-500/10",
  },
  {
    icon: Flame,
    title: "Bold Expression",
    description:
      "Speaking about everyday realities with creativity, confidence and a touch of mirchi.",
    color: "text-red-400",
    background: "bg-red-500/10",
  },
  {
    icon: Heart,
    title: "Authentic Stories",
    description:
      "Finding humour in genuine experiences, human emotions and everyday observations.",
    color: "text-pink-400",
    background: "bg-pink-500/10",
  },
  {
    icon: Users,
    title: "Community",
    description:
      "Creating a welcoming space where people connect through shared experiences and laughter.",
    color: "text-orange-400",
    background: "bg-orange-500/10",
  },
];

/* =========================================
   COMEDY CATEGORIES
========================================= */

const comedyCategories = [
  {
    icon: House,
    title: "Desi Family Comedy",
    description:
      "Indian parents, relatives, family gatherings and unforgettable household conversations.",
    label: "Family",
  },
  {
    icon: BriefcaseBusiness,
    title: "Corporate Comedy",
    description:
      "Office meetings, deadlines, managers, interviews and the realities of working life.",
    label: "Office",
  },
  {
    icon: Heart,
    title: "Relationship Comedy",
    description:
      "Funny observations about relationships, communication and everyday misunderstandings.",
    label: "Relationships",
  },
  {
    icon: Coffee,
    title: "Everyday Life",
    description:
      "Finding hilarious moments in shopping, travelling, technology and daily routines.",
    label: "Lifestyle",
  },
  {
    icon: Globe,
    title: "Social Satire",
    description:
      "Thoughtful humour exploring social habits, cultural expectations and modern society.",
    label: "Satire",
  },
  {
    icon: Clapperboard,
    title: "Comedy Shorts & Reels",
    description:
      "Quick, entertaining comedy moments designed for your daily dose of laughter.",
    label: "Entertainment",
  },
];

/* =========================================
   CREATIVE JOURNEY
========================================= */

const creativeJourney = [
  {
    number: "01",
    icon: Eye,
    title: "Observe",
    description:
      "Every conversation, awkward moment and ordinary experience can become the beginning of a great joke.",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Imagine",
    description:
      "Transform real-life observations into original ideas, relatable stories and unexpected punchlines.",
  },
  {
    number: "03",
    icon: Mic2,
    title: "Perform",
    description:
      "Bring stories to life through timing, expressions, storytelling and stand-up performance.",
  },
  {
    number: "04",
    icon: Camera,
    title: "Share",
    description:
      "Connect with audiences through comedy videos, shorts, reels and digital entertainment.",
  },
];

/* =========================================
   BRAND HIGHLIGHTS
========================================= */

const brandHighlights = [
  {
    value: "100%",
    label: "Desi Flavour",
    icon: Flame,
  },
  {
    value: "6+",
    label: "Comedy Categories",
    icon: Mic2,
  },
  {
    value: "3",
    label: "Social Platforms",
    icon: Globe,
  },
  {
    value: "∞",
    label: "Reasons to Laugh",
    icon: Laugh,
  },
];


/* =========================================
   ABOUT PAGE
========================================= */

export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080808] text-white">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="relative isolate flex min-h-[680px] items-center overflow-hidden">

        <Image
          src="/images/banners/hero-banner.webp"
          alt="Mic Mein Mirchi comedy stage"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Background Overlays */}

        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/20" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-black/30" />

        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-28 lg:px-8">

          <div className="max-w-3xl">

            {/* Badge */}

            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-red-500/30 bg-red-500/10 px-5 py-3 backdrop-blur-xl">

              <Flame
                size={18}
                className="text-orange-400"
              />

              <span className="text-xs font-bold uppercase tracking-[0.25em] text-orange-300">
                The Story Behind The Mic
              </span>

            </div>

            <h1 className="text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">

              MORE THAN

              <span className="mt-3 block bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
                JUST COMEDY.
              </span>

            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-neutral-300 sm:text-xl">

              Welcome to Mic Mein Mirchi — where
              everyday life becomes comedy, ordinary
              conversations become punchlines, and
              laughter brings people together.

            </p>

            <p className="mt-6 text-lg font-bold italic text-yellow-400">
              Sach Bhi, Satire Bhi, Mirchi Bhi!
            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                href="/videos"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold shadow-xl shadow-red-900/30 transition hover:-translate-y-1 hover:shadow-red-500/30"
              >

                <Play size={20} fill="currentColor" />

                Explore Comedy

                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />

              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-8 py-4 font-bold backdrop-blur-xl transition hover:border-yellow-400/50 hover:bg-white/10"
              >

                <MessageCircle size={20} />

                Get In Touch

              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          BRAND HIGHLIGHTS
      ===================================== */}

      <section className="relative z-20 mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid grid-cols-2 overflow-hidden rounded-[2rem] border border-white/10 bg-[#111111] shadow-2xl lg:grid-cols-4">

          {brandHighlights.map((item) => {

            const Icon = item.icon;

            return (

              <div
                key={item.label}
                className="group border border-white/5 p-7 text-center transition hover:bg-orange-500/5 md:p-10"
              >

                <Icon
                  size={30}
                  className="mx-auto mb-5 text-orange-400 transition group-hover:scale-110"
                />

                <div className="bg-gradient-to-r from-orange-400 to-yellow-300 bg-clip-text text-4xl font-black text-transparent md:text-5xl">
                  {item.value}
                </div>

                <p className="mt-3 text-sm font-medium text-neutral-400">
                  {item.label}
                </p>

              </div>

            );

          })}

        </div>

      </section>

      {/* =====================================
          ABOUT BRAND
      ===================================== */}

      <section className="relative py-24 lg:py-32">

        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">

          {/* Logo */}

          <div className="relative">

            <div className="absolute inset-0 rounded-full bg-red-600/15 blur-[100px]" />

            <div className="relative overflow-hidden rounded-[3rem] border border-red-500/20 bg-black p-8 shadow-2xl">

              <Image
                src="/images/logo/logo.png"
                alt="Mic Mein Mirchi official comedy logo"
                width={700}
                height={700}
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="mx-auto h-auto w-full max-w-[500px] object-contain transition duration-700 hover:scale-105"
              />

            </div>

          </div>

          {/* Content */}

          <div>

            <div className="mb-5 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.25em] text-orange-400">

              <span className="h-px w-10 bg-orange-400" />

              Who We Are

            </div>

            <h2 className="text-4xl font-black leading-tight md:text-6xl">

              Welcome to

              <span className="block bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">

                Mic Mein Mirchi

              </span>

            </h2>

            <div className="mt-8 space-y-6 text-lg leading-relaxed text-neutral-400">

              <p>

                Mic Mein Mirchi is a creative comedy
                and entertainment platform built around
                a simple idea: life is full of stories
                worth laughing about.

              </p>

              <p>

                From Indian family conversations and
                office struggles to modern relationships
                and social observations, we transform
                everyday experiences into relatable
                humour and meaningful entertainment.

              </p>

              <p>

                Our approach combines storytelling,
                observational comedy, desi culture
                and thoughtful satire to create content
                that feels familiar, entertaining
                and authentic.

              </p>

            </div>

            <div className="mt-8 space-y-4">

              {[
                "Original and relatable comedy",
                "Authentic Indian storytelling",
                "Thoughtful humour and social satire",
                "Entertainment that connects people",
              ].map((item) => (

                <div
                  key={item}
                  className="flex items-center gap-3"
                >

                  <CheckCircle2
                    size={21}
                    className="shrink-0 text-orange-400"
                  />

                  <span className="text-neutral-200">
                    {item}
                  </span>

                </div>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          MEET THE CREATOR
      ===================================== */}

      <section className="relative overflow-hidden border-y border-white/5 bg-[#0E0E0E] py-24 lg:py-32">

        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-orange-600/10 blur-[160px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">

          {/* Creator Content */}

          <div>

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2">

              <Sparkles
                size={16}
                className="text-orange-400"
              />

              <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-300">

                Meet The Creator

              </span>

            </div>

            <h2 className="text-5xl font-black leading-tight md:text-7xl">

              Abhishek

              <span className="block bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">

                Shrivastava

              </span>

            </h2>

            <p className="mt-5 font-semibold tracking-wide text-yellow-400">

              Creator • Storyteller • Comedy Enthusiast

            </p>

            <div className="mt-8 space-y-6 text-lg leading-relaxed text-neutral-400">

              <p>

                Behind Mic Mein Mirchi is Abhishek
                Shrivastava, a creative storyteller
                exploring the lighter side of human
                experiences through humour, observation
                and digital storytelling.

              </p>

              <p>

                The idea behind this platform is to
                create comedy that goes beyond jokes —
                comedy that reflects everyday life,
                encourages connection and gives people
                a reason to enjoy the moment.

              </p>

              <p>

                By combining creativity, storytelling
                and a love for relatable humour,
                Mic Mein Mirchi aims to build a distinctive
                voice in digital entertainment.

              </p>

            </div>

            {/* Creator Quote */}

            <div className="mt-10 rounded-r-3xl border-l-4 border-orange-500 bg-gradient-to-r from-orange-500/10 to-transparent p-7">

              <Quote
                size={34}
                className="mb-4 text-orange-400"
              />

              <blockquote className="text-xl font-bold italic leading-relaxed text-white md:text-2xl">

                Zindagi ne diye problems, humne
                bana diye punchlines!

              </blockquote>

              <p className="mt-5 text-sm text-orange-400">

                — Abhishek Shrivastava

              </p>

            </div>

          </div>

          {/* Creator Image */}

          <div className="relative">

            <div className="absolute -inset-3 rounded-[3rem] bg-gradient-to-br from-red-600/20 via-transparent to-yellow-500/20 blur-xl" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-[3rem] border border-white/10">

              <Image
                src="/images/comedian/abhishek.webp"
                alt="Abhishek Shrivastava comedy stage portrait"
                fill
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-8">

                <div className="mb-3 flex items-center gap-2 text-orange-400">

                  <Mic2 size={20} />

                  <span className="text-xs font-bold uppercase tracking-widest">

                    Behind The Mic

                  </span>

                </div>

                <h3 className="text-3xl font-black">

                  Abhishek Shrivastava

                </h3>

                <p className="mt-2 text-neutral-300">

                  Creator of Mic Mein Mirchi

                </p>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* =====================================
          MISSION AND VISION
      ===================================== */}

      <section className="py-24 lg:py-32">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mx-auto mb-16 max-w-3xl text-center">

            <span className="text-sm font-bold uppercase tracking-[0.25em] text-orange-400">

              Our Purpose

            </span>

            <h2 className="mt-5 text-4xl font-black md:text-6xl">

              Why We Do

              <span className="text-orange-400">

                {" "}What We Do

              </span>

            </h2>

            <p className="mt-6 text-lg leading-relaxed text-neutral-400">

              Comedy is not only about making people
              laugh. It is also about creating moments
              of connection through shared experiences.

            </p>

          </div>

          <div className="grid gap-8 md:grid-cols-2">

            {/* Mission */}

            <article className="group relative overflow-hidden rounded-[2.5rem] border border-red-500/20 bg-gradient-to-br from-red-950/40 to-[#111111] p-10 transition hover:-translate-y-2 md:p-12">

              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-red-600/10 blur-3xl" />

              <div className="relative mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-red-500/10 text-red-400">

                <Target size={38} />

              </div>

              <h3 className="text-3xl font-black">

                Our Mission

              </h3>

              <p className="mt-6 text-lg leading-relaxed text-neutral-400">

                To create original, relatable and
                entertaining comedy inspired by real
                life, Indian culture and human experiences,
                while encouraging positivity, creativity
                and meaningful connections through laughter.

              </p>

              <div className="mt-8 h-1 w-20 rounded-full bg-gradient-to-r from-red-500 to-orange-500" />

            </article>

            {/* Vision */}

            <article className="group relative overflow-hidden rounded-[2.5rem] border border-yellow-500/20 bg-gradient-to-br from-yellow-950/30 to-[#111111] p-10 transition hover:-translate-y-2 md:p-12">

              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-yellow-600/10 blur-3xl" />

              <div className="relative mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-yellow-500/10 text-yellow-400">

                <Eye size={38} />

              </div>

              <h3 className="text-3xl font-black">

                Our Vision

              </h3>

              <p className="mt-6 text-lg leading-relaxed text-neutral-400">

                To develop Mic Mein Mirchi into a
                distinctive comedy and entertainment
                brand known for authentic storytelling,
                creative expression and humour that
                connects with audiences across cultures
                and generations.

              </p>

              <div className="mt-8 h-1 w-20 rounded-full bg-gradient-to-r from-orange-500 to-yellow-400" />

            </article>

          </div>

        </div>

      </section>

      {/* =====================================
          BRAND VALUES
      ===================================== */}

      <section className="border-y border-white/5 bg-[#0D0D0D] py-24">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mb-16 text-center">

            <span className="text-sm font-bold uppercase tracking-[0.25em] text-orange-400">

              What We Believe In

            </span>

            <h2 className="mt-5 text-4xl font-black md:text-6xl">

              Our Core

              <span className="text-orange-400">

                {" "}Values

              </span>

            </h2>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {brandValues.map((value) => {

              const Icon = value.icon;

              return (

                <article
                  key={value.title}
                  className="group rounded-[2rem] border border-white/10 bg-[#141414] p-8 transition duration-500 hover:-translate-y-2 hover:border-orange-500/30"
                >

                  <div
                    className={`mb-8 flex h-16 w-16 items-center justify-center rounded-2xl ${value.background} ${value.color}`}
                  >

                    <Icon size={30} />

                  </div>

                  <h3 className="text-2xl font-bold">

                    {value.title}

                  </h3>

                  <p className="mt-5 leading-relaxed text-neutral-400">

                    {value.description}

                  </p>

                </article>

              );

            })}

          </div>

        </div>

      </section>

      {/* =====================================
          COMEDY CATEGORIES
      ===================================== */}

      <section className="py-24 lg:py-32">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

            <div className="max-w-3xl">

              <span className="text-sm font-bold uppercase tracking-[0.25em] text-orange-400">

                Our Comedy Universe

              </span>

              <h2 className="mt-5 text-4xl font-black md:text-6xl">

                Every Situation.

                <span className="block text-orange-400">

                  A New Punchline.

                </span>

              </h2>

              <p className="mt-6 text-lg leading-relaxed text-neutral-400">

                From desi households to modern workplaces,
                there is always something worth laughing about.

              </p>

            </div>

            <Link
              href="/stand-up"
              className="inline-flex w-fit items-center gap-3 rounded-full border border-orange-500/30 px-6 py-4 font-bold text-orange-400 transition hover:bg-orange-500/10"
            >

              Explore Stand-Up

              <ArrowUpRight size={20} />

            </Link>

          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {comedyCategories.map((category) => {

              const Icon = category.icon;

              return (

                <article
                  key={category.title}
                  className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#191919] to-[#101010] p-8 transition duration-500 hover:-translate-y-2 hover:border-orange-500/40"
                >

                  <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-orange-500/5 blur-3xl transition group-hover:bg-orange-500/15" />

                  <div className="relative flex items-start justify-between">

                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500/10 text-orange-400">

                      <Icon size={30} />

                    </div>

                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-neutral-400">

                      {category.label}

                    </span>

                  </div>

                  <h3 className="relative mt-8 text-2xl font-bold">

                    {category.title}

                  </h3>

                  <p className="relative mt-4 leading-relaxed text-neutral-400">

                    {category.description}

                  </p>

                  <div className="mt-7 h-1 w-10 rounded-full bg-gradient-to-r from-red-500 to-yellow-400 transition-all duration-500 group-hover:w-24" />

                </article>

              );

            })}

          </div>

        </div>

      </section>

      {/* =====================================
          CREATIVE PROCESS
      ===================================== */}

      <section className="border-y border-white/5 bg-[#0E0E0E] py-24">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mx-auto mb-16 max-w-3xl text-center">

            <span className="text-sm font-bold uppercase tracking-[0.25em] text-orange-400">

              Behind The Punchline

            </span>

            <h2 className="mt-5 text-4xl font-black md:text-6xl">

              Our Creative

              <span className="text-orange-400">

                {" "}Process

              </span>

            </h2>

            <p className="mt-6 text-lg leading-relaxed text-neutral-400">

              Every punchline begins with an observation
              and ends with an opportunity to make
              someone laugh.

            </p>

          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">

            {creativeJourney.map((step) => {

              const Icon = step.icon;

              return (

                <article
                  key={step.number}
                  className="relative rounded-[2rem] border border-white/10 bg-[#151515] p-8"
                >

                  <span className="absolute right-5 top-4 text-6xl font-black text-white/[0.05]">

                    {step.number}

                  </span>

                  <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-red-600 to-orange-500 shadow-lg shadow-orange-950/40">

                    <Icon size={30} />

                  </div>

                  <h3 className="mt-8 text-2xl font-black">

                    {step.title}

                  </h3>

                  <p className="mt-4 leading-relaxed text-neutral-400">

                    {step.description}

                  </p>

                </article>

              );

            })}

          </div>

        </div>

      </section>

      {/* =====================================
          BRAND PHILOSOPHY
      ===================================== */}

      <section className="relative overflow-hidden py-28">

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(234,88,12,0.12),transparent_70%)]" />

        <div className="relative mx-auto max-w-5xl px-6 text-center">

          <Quote
            size={65}
            className="mx-auto mb-10 text-orange-500"
          />

          <blockquote className="text-3xl font-black leading-tight sm:text-5xl lg:text-6xl">

            Life Is Serious Enough.

            <span className="mt-4 block bg-gradient-to-r from-red-500 via-orange-400 to-yellow-300 bg-clip-text text-transparent">

              Comedy Makes It Worth Laughing About.

            </span>

          </blockquote>

          <p className="mt-10 text-xl font-semibold italic text-neutral-400">

            Sach Bhi, Satire Bhi, Mirchi Bhi!

          </p>

          <div className="mx-auto mt-8 h-1 w-28 rounded-full bg-gradient-to-r from-red-600 to-yellow-400" />

          <p className="mt-6 text-sm font-bold uppercase tracking-[0.3em] text-orange-400">

            The Mic Mein Mirchi Philosophy

          </p>

        </div>

      </section>


      {/* =====================================
          FINAL CALL TO ACTION
      ===================================== */}

      <section className="px-6 py-24 lg:py-32">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[3rem] border border-orange-500/20 bg-gradient-to-br from-red-950 via-[#1A0C05] to-[#111111] px-8 py-20 text-center lg:px-20">

          <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full bg-red-600/20 blur-[100px]" />

          <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-yellow-500/10 blur-[100px]" />

          <div className="relative z-10">

            <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full border border-orange-500/20 bg-orange-500/10">

              <Mic2
                size={48}
                className="text-orange-400"
              />

            </div>

            <h2 className="text-4xl font-black leading-tight sm:text-6xl lg:text-7xl">

              Ready For Some

              <span className="block bg-gradient-to-r from-orange-400 to-yellow-300 bg-clip-text text-transparent">

                Extra Mirchi?

              </span>

            </h2>

            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-neutral-300">

              Discover relatable stories, unforgettable
              punchlines and entertaining comedy moments.
              Because every day deserves a little laughter.

            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-5">

              <Link
                href="/videos"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-9 py-5 font-bold transition hover:-translate-y-1 hover:shadow-xl hover:shadow-orange-500/20"
              >

                <Play size={21} fill="currentColor" />

                Watch Comedy

                <ArrowRight
                  size={19}
                  className="transition group-hover:translate-x-1"
                />

              </Link>

              <Link
                href="/booking"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-9 py-5 font-bold backdrop-blur-xl transition hover:border-orange-400 hover:bg-orange-500/10"
              >

                <CalendarDays size={21} />

                Book A Show

              </Link>

            </div>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-3 text-sm font-bold uppercase tracking-widest text-orange-300">

              <Mic2 size={17} />

              Mic Haath Mein

              <Flame size={17} />

              Mirchi Baat Mein

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}
