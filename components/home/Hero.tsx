
"use client";

import Image from "next/image";
import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";

import {
  ArrowRight,
  ArrowDown,
  Mic2,
  Flame,
  Play,
  CalendarDays,
  Sparkles,
  Laugh,
  Clapperboard,
} from "lucide-react";

import {
  FaYoutube,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa6";

/* =========================
   SOCIAL MEDIA
========================= */

const socialLinks = [
  {
    name: "YouTube",
    icon: FaYoutube,
    href: process.env.NEXT_PUBLIC_YOUTUBE_URL,
    color: "hover:bg-red-600",
  },
  {
    name: "Facebook",
    icon: FaFacebookF,
    href: process.env.NEXT_PUBLIC_FACEBOOK_URL,
    color: "hover:bg-blue-600",
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    href: process.env.NEXT_PUBLIC_INSTAGRAM_URL,
    color: "hover:bg-pink-600",
  },
];

/* =========================
   COMEDY FEATURES
========================= */

const features = [
  {
    icon: Mic2,
    title: "Stand-Up Comedy",
    description: "Real Stories. Real Laughs.",
  },
  {
    icon: Flame,
    title: "Desi Satire",
    description: "Extra Spicy Humour.",
  },
  {
    icon: Clapperboard,
    title: "Comedy Reels",
    description: "Small Clips. Big Laughs.",
  },
];

/* =========================
   HERO COMPONENT
========================= */

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-screen w-full items-center overflow-hidden bg-[#080808] text-white"
    >
      {/* BACKGROUND IMAGE */}

      <div className="absolute inset-0 -z-30">
        <Image
          src="/images/banners/hero-banner.webp"
          alt="Mic Mein Mirchi stand-up comedy stage"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-[65%_center]"
        />
      </div>

      {/* DARK OVERLAYS */}

      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-black via-black/85 to-black/15" />

      <div className="absolute inset-0 -z-20 bg-gradient-to-t from-[#080808] via-transparent to-black/50" />

      <div className="absolute inset-0 -z-20 bg-black/20" />

      {/* CINEMATIC GLOW EFFECTS */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-96 w-96 rounded-full bg-red-600/20 blur-[140px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 -z-10 h-96 w-96 rounded-full bg-orange-600/20 blur-[150px]"
      />

      {/* DECORATIVE GRID */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* FLOATING MICROPHONE */}

      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? undefined
            : {
                y: [0, -18, 0],
                rotate: [-8, 8, -8],
              }
        }
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[9%] top-[18%] hidden text-orange-500/25 xl:block"
      >
        <Mic2 size={120} strokeWidth={1} />
      </motion.div>

      {/* FLOATING FLAME */}

      <motion.div
        aria-hidden="true"
        animate={
          reduceMotion
            ? undefined
            : {
                y: [0, 15, 0],
                rotate: [0, 12, 0],
              }
        }
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[24%] right-[12%] hidden text-red-500/30 xl:block"
      >
        <Flame size={90} strokeWidth={1} />
      </motion.div>

      {/* MAIN CONTAINER */}

      <div className="relative mx-auto w-full max-w-7xl px-6 pb-32 pt-32 sm:px-10 lg:px-16 lg:pb-40 lg:pt-40">

        <div className="max-w-4xl">

          {/* TOP BADGE */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: -20 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-3 backdrop-blur-xl"
          >
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75 motion-reduce:animate-none" />

              <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500" />
            </span>

            <Mic2 className="h-4 w-4 text-orange-400" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-orange-300 sm:text-sm">
              The Home of Desi Comedy
            </span>
          </motion.div>

          {/* INTRODUCTION */}

          <motion.p
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.1,
            }}
            className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-neutral-400 sm:text-base"
          >
            Abhishek Shrivastava Presents
          </motion.p>

          {/* MAIN HEADING */}

          <motion.h1
            id="hero-heading"
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 40 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
            className="text-6xl font-black uppercase leading-[0.95] tracking-tighter sm:text-7xl md:text-8xl lg:text-9xl"
          >
            <span className="block text-white">
              Mic Mein
            </span>

            <span className="relative mt-2 inline-block bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
              Mirchi

              <Flame
                aria-hidden="true"
                className="absolute -right-10 -top-5 h-10 w-10 text-orange-500 sm:-right-14 sm:h-14 sm:w-14"
              />
            </span>
          </motion.h1>

          {/* DECORATIVE LINE */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { scaleX: 0 }
            }
            animate={{ scaleX: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.4,
            }}
            className="my-7 h-1 w-48 origin-left rounded-full bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 sm:w-72"
          />

          {/* BRAND TAGLINE */}

          <motion.h2
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.4,
            }}
            className="mb-6 text-2xl font-black leading-relaxed sm:text-3xl md:text-4xl"
          >
            <span className="text-white">
              Sach Bhi,
            </span>{" "}

            <span className="text-yellow-400">
              Satire Bhi,
            </span>{" "}

            <span className="text-red-500">
              Mirchi Bhi!
            </span>
          </motion.h2>

          {/* DESCRIPTION */}

          <motion.p
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.5,
            }}
            className="max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg md:text-xl"
          >
            Turning everyday life into extraordinary
            laughter. Experience stand-up comedy,
            relatable stories, fearless satire and
            authentic desi humour — served with an
            extra dose of mirchi.
          </motion.p>

          {/* PUNCHLINE */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0 }
            }
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.7,
              delay: 0.6,
            }}
            className="mt-6 flex max-w-xl items-center gap-3 border-l-2 border-orange-500 pl-4"
          >
            <Laugh className="h-6 w-6 shrink-0 text-yellow-400" />

            <p className="font-medium italic text-neutral-300">
              &ldquo;Zindagi ne diye problems, humne
              bana diye punchlines!&rdquo;
            </p>
          </motion.div>

          {/* CTA BUTTONS */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 25 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.7,
            }}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap"
          >

            {/* WATCH COMEDY */}

            <Link
              href="/videos"
              className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-red-600 to-orange-500 px-8 py-5 text-base font-bold text-white shadow-[0_0_40px_rgba(239,68,68,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_50px_rgba(239,68,68,0.45)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400 motion-reduce:transform-none"
            >
              <Play
                className="h-5 w-5"
                fill="currentColor"
              />

              Watch Comedy

              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>

            {/* BOOK A SHOW */}

            <Link
              href="/booking"
              className="group inline-flex items-center justify-center gap-3 rounded-2xl border border-white/25 bg-white/5 px-8 py-5 text-base font-bold backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-orange-500 hover:bg-orange-500/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400 motion-reduce:transform-none"
            >
              <CalendarDays className="h-5 w-5 text-orange-400" />

              Book a Show

              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>

          {/* COMEDY FEATURES */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 30 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.8,
            }}
            className="mt-12 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3"
          >
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:bg-orange-500/5 motion-reduce:transform-none"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-red-600/20 to-orange-500/20 text-orange-400">
                    <Icon size={24} />
                  </div>

                  <h3 className="text-sm font-bold text-white sm:text-base">
                    {feature.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </motion.div>

          {/* SOCIAL MEDIA */}

          {socialLinks.some((social) => social.href) && (
            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.9,
              }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
                Follow the Mirchi
              </span>

              <div className="h-px w-8 bg-orange-500/50" />

              {socialLinks.map((social) => {
                const Icon = social.icon;

                if (!social.href) return null;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow Mic Mein Mirchi on ${social.name}`}
                    className={`flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-orange-400 motion-reduce:transform-none ${social.color}`}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </motion.div>
          )}
        </div>
      </div>

      {/* RIGHT SIDE VERTICAL TEXT */}

      <div className="absolute right-5 top-1/2 hidden -translate-y-1/2 items-center gap-5 xl:flex">
        <div className="h-24 w-px bg-gradient-to-b from-transparent via-orange-500 to-transparent" />

        <span
          className="text-xs font-bold uppercase tracking-[0.4em] text-orange-400/70"
          style={{ writingMode: "vertical-rl" }}
        >
          Comedy With A Kick
        </span>
      </div>

      {/* SCROLL INDICATOR */}

      <motion.div
        initial={
          reduceMotion
            ? false
            : { opacity: 0 }
        }
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <a
          href="#featured-comedy"
          className="group flex flex-col items-center gap-3 text-neutral-400 transition hover:text-orange-400"
        >
          <span className="text-[10px] font-bold uppercase tracking-[0.3em]">
            Explore More
          </span>

          <motion.div
            animate={
              reduceMotion
                ? undefined
                : { y: [0, 8, 0] }
            }
            transition={{
              duration: 1.8,
              repeat: Infinity,
            }}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-orange-500/30 bg-orange-500/10"
          >
            <ArrowDown size={18} />
          </motion.div>
        </a>
      </motion.div>

      {/* BOTTOM BRAND LABEL */}

      <div className="absolute bottom-10 right-10 hidden items-center gap-2 lg:flex">
        <Sparkles className="h-4 w-4 text-yellow-400" />

        <span className="text-xs font-medium uppercase tracking-widest text-neutral-500">
          An Original Comedy Experience
        </span>
      </div>

      {/* BOTTOM BORDER */}

      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-orange-500/60 to-transparent" />
    </section>
  );
}
