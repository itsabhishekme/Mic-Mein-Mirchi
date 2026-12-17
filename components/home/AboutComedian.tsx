import Image from "next/image";
import Link from "next/link";

import {
  Mic2,
  Flame,
  Laugh,
  Users,
  Sparkles,
  ArrowUpRight,
  ArrowRight,
  Play,
  Quote,
  AudioLines,
} from "lucide-react";

const comedyFeatures = [
  {
    icon: Mic2,
    title: "Stand-Up Comedy",
    description:
      "Everyday experiences transformed into unforgettable punchlines.",
    color: "text-red-500",
    background: "bg-red-500/10",
  },
  {
    icon: Flame,
    title: "Fearless Satire",
    description:
      "A humorous perspective on society, culture and everyday life.",
    color: "text-orange-500",
    background: "bg-orange-500/10",
  },
  {
    icon: Laugh,
    title: "Desi Humour",
    description:
      "Authentic Indian humour inspired by relatable situations.",
    color: "text-yellow-400",
    background: "bg-yellow-400/10",
  },
  {
    icon: Users,
    title: "Real Stories",
    description:
      "Real-life observations, unexpected twists and shared laughter.",
    color: "text-pink-500",
    background: "bg-pink-500/10",
  },
];

const brandHighlights = [
  {
    value: "100%",
    label: "Desi Vibes",
  },
  {
    value: "24/7",
    label: "Comedy Mode",
  },
  {
    value: "∞",
    label: "Laughter",
  },
];

export default function AboutComedian() {
  return (
    <section
      id="about-comedian"
      aria-labelledby="about-comedian-title"
      className="relative isolate overflow-hidden bg-[#080808] py-20 text-white sm:py-24 lg:py-32"
    >
      {/* BACKGROUND EFFECTS */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-red-600/10 blur-[150px]" />

        <div className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-orange-500/10 blur-[150px]" />

        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] bg-[size:28px_28px]" />

        <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-red-500/50 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* SECTION HEADER */}

        <div className="mx-auto mb-16 max-w-3xl text-center">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-500/20 bg-red-500/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.25em] text-red-400">

            <Mic2 className="h-4 w-4" />

            Behind The Mic

          </div>

          <h2
            id="about-comedian-title"
            className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-7xl"
          >
            Meet The Face Behind

            <span className="mt-2 block bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
              The Mirchi.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-neutral-400 sm:text-lg">
            Every joke has a story. Every punchline has a
            perspective. Discover the creative mind behind
            Mic Mein Mirchi.
          </p>

        </div>

        {/* MAIN ABOUT GRID */}

        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* COMEDIAN IMAGE */}

          <div className="relative mx-auto w-full max-w-xl">

            {/* IMAGE GLOW */}

            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-red-600/30 via-transparent to-orange-500/20 blur-2xl"
            />

            <div className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-900 shadow-2xl">

              <div className="relative aspect-[4/5] overflow-hidden">

                <Image
                  src="/images/comedian/abhishek.webp"
                  alt="Abhishek Shrivastava holding a microphone on the Mic Mein Mirchi comedy stage"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                {/* IMAGE OVERLAY */}

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

                <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent" />

                {/* TOP BADGE */}

                <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/15 bg-black/60 px-4 py-2 backdrop-blur-xl">

                  <span className="relative flex h-2.5 w-2.5">

                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75 motion-reduce:animate-none" />

                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />

                  </span>

                  <span className="text-xs font-bold uppercase tracking-widest">
                    On The Mic
                  </span>

                </div>

                {/* IMAGE CAPTION */}

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">

                  <div className="mb-4 flex items-center gap-2 text-orange-400">

                    <AudioLines className="h-5 w-5" />

                    <span className="text-xs font-bold uppercase tracking-[0.2em]">
                      The Voice Behind The Brand
                    </span>

                  </div>

                  <h3 className="text-3xl font-black tracking-tight sm:text-4xl">
                    Abhishek
                    <br />
                    Shrivastava
                  </h3>

                  <p className="mt-3 text-sm text-neutral-300">
                    Creator · Storyteller · Comedy Enthusiast
                  </p>

                  <div className="mt-5 h-1 w-24 rounded-full bg-gradient-to-r from-red-500 to-yellow-400" />

                </div>

              </div>

            </div>

            {/* FLOATING MICROPHONE ICON */}

            <div
              aria-hidden="true"
              className="absolute -right-3 top-1/3 hidden h-20 w-20 rotate-12 items-center justify-center rounded-3xl border border-orange-400/30 bg-gradient-to-br from-red-600 to-orange-500 shadow-[0_0_40px_rgba(249,115,22,0.35)] sm:flex"
            >

              <Mic2 className="h-10 w-10 text-white" />

            </div>

            {/* BRAND LABEL */}

            <div className="relative mx-auto -mt-5 flex w-fit items-center gap-3 rounded-2xl border border-white/10 bg-neutral-950 px-6 py-4 shadow-2xl">

              <Flame className="h-7 w-7 text-orange-500" />

              <div>

                <p className="text-xs uppercase tracking-widest text-neutral-500">
                  Comedy With A Twist
                </p>

                <p className="mt-1 font-black text-white">
                  Mic Mein Mirchi
                </p>

              </div>

            </div>

          </div>

          {/* ABOUT CONTENT */}

          <div>

            <div className="mb-5 flex items-center gap-3">

              <div className="h-px w-12 bg-gradient-to-r from-red-500 to-orange-500" />

              <span className="text-sm font-bold uppercase tracking-[0.25em] text-orange-400">
                The Storyteller
              </span>

            </div>

            <h3 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl">

              Hello, I&apos;m

              <span className="mt-2 block bg-gradient-to-r from-red-500 to-orange-400 bg-clip-text text-transparent">
                Abhishek Shrivastava.
              </span>

            </h3>

            <div className="mt-5 flex flex-wrap gap-2">

              {[
                "Comedy",
                "Storytelling",
                "Social Satire",
                "Entertainment",
              ].map((item) => (

                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-neutral-300"
                >
                  {item}
                </span>

              ))}

            </div>

            <div className="mt-8 space-y-5 text-base leading-8 text-neutral-400 sm:text-lg">

              <p>
                I believe comedy is more than just making
                people laugh. It is about observing the world
                differently, finding humour in unexpected
                places and turning everyday experiences into
                memorable stories.
              </p>

              <p>
                <strong className="font-bold text-white">
                  Mic Mein Mirchi
                </strong>{" "}
                is a creative platform where relatable
                experiences meet witty observations, authentic
                desi humour and thought-provoking satire.
              </p>

              <p>
                From Indian family conversations and workplace
                culture to friendships, social expectations and
                life&apos;s everyday chaos — there is always a
                punchline waiting to be discovered.
              </p>

            </div>

            {/* SIGNATURE QUOTE */}

            <div className="relative mt-8 overflow-hidden rounded-3xl border border-orange-500/20 bg-gradient-to-br from-red-500/10 via-orange-500/5 to-transparent p-6 sm:p-8">

              <Quote
                aria-hidden="true"
                className="absolute -right-3 -top-3 h-28 w-28 text-orange-500/10"
              />

              <Quote className="mb-4 h-8 w-8 text-orange-500" />

              <blockquote className="relative text-xl font-bold italic leading-relaxed text-white sm:text-2xl">
                “Zindagi ne diye problems, humne bana diye
                punchlines!”
              </blockquote>

              <p className="mt-4 text-sm font-semibold text-orange-400">
                — Abhishek Shrivastava
              </p>

            </div>

            {/* CALL TO ACTION */}

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">

              <Link
                href="/videos"
                className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-red-600 to-orange-500 px-7 py-4 font-bold text-white shadow-[0_10px_35px_rgba(239,68,68,0.2)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(249,115,22,0.35)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400"
              >

                <Play className="h-5 w-5 fill-current" />

                Watch Comedy

                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />

              </Link>

              <Link
                href="/about"
                className="group inline-flex items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-7 py-4 font-bold text-white transition duration-300 hover:border-orange-500/50 hover:bg-orange-500/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400"
              >

                More About Me

                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />

              </Link>

            </div>

          </div>

        </div>

        {/* BRAND HIGHLIGHTS */}

        <div className="mt-20 grid grid-cols-1 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.025] sm:grid-cols-3 sm:divide-x sm:divide-white/10">

          {brandHighlights.map((item) => (

            <div
              key={item.label}
              className="border-b border-white/10 px-6 py-10 text-center last:border-b-0 sm:border-b-0"
            >

              <p className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-5xl font-black text-transparent sm:text-6xl">
                {item.value}
              </p>

              <p className="mt-3 text-sm font-medium uppercase tracking-widest text-neutral-400">
                {item.label}
              </p>

            </div>

          ))}

        </div>

        {/* COMEDY PHILOSOPHY */}

        <div className="mt-24">

          <div className="mb-12 text-center">

            <div className="mb-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-orange-400">

              <Sparkles className="h-5 w-5" />

              Our Comedy DNA

            </div>

            <h3 className="text-3xl font-black tracking-tight sm:text-5xl">

              More Than Just

              <span className="ml-2 text-orange-500">
                Jokes.
              </span>

            </h3>

            <p className="mx-auto mt-5 max-w-2xl leading-7 text-neutral-400">
              A unique blend of storytelling, humour,
              observation and a little extra mirchi.
            </p>

          </div>

          {/* FEATURE CARDS */}

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {comedyFeatures.map((feature) => {

              const Icon = feature.icon;

              return (

                <article
                  key={feature.title}
                  className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] p-7 transition duration-500 hover:-translate-y-2 hover:border-orange-500/30 hover:bg-white/[0.06]"
                >

                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />

                  <div
                    className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${feature.background}`}
                  >

                    <Icon
                      className={`h-8 w-8 ${feature.color}`}
                    />

                  </div>

                  <h4 className="text-xl font-black">
                    {feature.title}
                  </h4>

                  <p className="mt-4 text-sm leading-7 text-neutral-400">
                    {feature.description}
                  </p>

                  <ArrowUpRight className="mt-6 h-5 w-5 text-neutral-600 transition-colors group-hover:text-orange-500" />

                </article>

              );

            })}

          </div>

        </div>

        {/* BRAND SLOGAN */}

        <div className="relative mt-16 overflow-hidden rounded-[2rem] border border-red-500/20 bg-gradient-to-r from-red-950/50 via-neutral-950 to-orange-950/50 px-6 py-12 text-center sm:px-12">

          <div
            aria-hidden="true"
            className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-red-600/10 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-orange-500/10 blur-3xl"
          />

          <Flame className="relative mx-auto mb-5 h-12 w-12 text-orange-500" />

          <p className="relative mb-4 text-xs font-bold uppercase tracking-[0.3em] text-orange-400">
            The Official Mic Mein Mirchi Philosophy
          </p>

          <h3 className="relative text-3xl font-black leading-tight sm:text-5xl">

            Sach Bhi,

            <span className="text-yellow-400">
              {" "}Satire Bhi,
            </span>

            <span className="text-red-500">
              {" "}Mirchi Bhi!
            </span>

          </h3>

          <p className="relative mx-auto mt-5 max-w-xl text-neutral-400">
            Because life is serious enough. A little laughter
            and a little mirchi make it more entertaining.
          </p>

          <Link
            href="/community"
            className="relative mt-8 inline-flex items-center gap-3 rounded-xl border border-orange-500/30 bg-orange-500/10 px-6 py-3 font-bold text-orange-400 transition hover:bg-orange-500 hover:text-white"
          >

            Join The Mirchi Community

            <ArrowRight className="h-5 w-5" />

          </Link>

        </div>

      </div>

    </section>
  );
}