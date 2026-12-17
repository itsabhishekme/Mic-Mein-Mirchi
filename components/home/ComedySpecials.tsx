import Link from "next/link";
import Image from "next/image";

import {
  ArrowRight,
  Play,
  Mic2,
  Clock3,
  Flame,
  Sparkles,
  CalendarDays,
  Clapperboard,
  ChevronRight,
} from "lucide-react";

const comedySpecials = [
  {
    id: 1,
    title: "Middle Class Mahabharat",
    slug: "middle-class-mahabharat",
    description:
      "From family expectations to monthly budgets, explore the hilarious reality of Indian middle-class life.",
    image: "/images/specials/middle-class-mahabharat.webp",
    category: "Observational Comedy",
    duration: "45 Min",
    status: "Coming Soon",
    featured: true,
  },
  {
    id: 2,
    title: "Corporate Ka Circus",
    slug: "corporate-ka-circus",
    description:
      "Meetings, deadlines, managers and Monday mornings. Welcome to the funniest circus nobody paid to join.",
    image: "/images/specials/corporate-ka-circus.webp",
    category: "Corporate Comedy",
    duration: "30 Min",
    status: "Coming Soon",
    featured: false,
  },
  {
    id: 3,
    title: "Desi Family Unlimited",
    slug: "desi-family-unlimited",
    description:
      "Indian parents, relatives, family functions and unsolicited advice served with an extra dose of mirchi.",
    image: "/images/specials/desi-family-unlimited.webp",
    category: "Desi Comedy",
    duration: "35 Min",
    status: "Coming Soon",
    featured: false,
  },
  {
    id: 4,
    title: "Single, Sorted & Confused",
    slug: "single-sorted-confused",
    description:
      "Modern relationships, awkward conversations and the unpredictable comedy of being single.",
    image: "/images/specials/single-sorted-confused.webp",
    category: "Relationship Comedy",
    duration: "40 Min",
    status: "Coming Soon",
    featured: false,
  },
];

export default function ComedySpecials() {
  const featuredSpecial = comedySpecials[0];
  const otherSpecials = comedySpecials.slice(1);

  return (
    <section
      id="comedy-specials"
      className="relative isolate overflow-hidden bg-[#080808] py-24 text-white lg:py-32"
    >
      {/* BACKGROUND EFFECTS */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-52 top-20 h-[500px] w-[500px] rounded-full bg-red-600/10 blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-orange-500/10 blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:32px_32px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADER */}

        <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

          <div className="max-w-3xl">

            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2.5">

              <Flame className="h-4 w-4 text-red-500" />

              <span className="text-xs font-bold uppercase tracking-[0.25em] text-red-400">
                Mic Mein Mirchi Originals
              </span>

            </div>

            <h2 className="text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">

              Comedy

              <span className="block bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
                Specials.
              </span>

            </h2>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">

              Bigger stories. Bolder punchlines. Extra mirchi.
              Experience original stand-up comedy specials
              inspired by everyday life, Indian culture and
              everything we secretly laugh about.

            </p>

          </div>

          <Link
            href="/specials"
            className="group inline-flex w-fit items-center justify-center gap-3 rounded-full border border-white/15 bg-white/5 px-7 py-4 text-sm font-bold transition duration-300 hover:border-red-500 hover:bg-red-600"
          >

            Explore All Specials

            <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />

          </Link>

        </div>

        {/* FEATURED COMEDY SPECIAL */}

        <article className="group relative mb-12 overflow-hidden rounded-[2rem] border border-white/10 bg-[#111111] shadow-2xl lg:rounded-[2.5rem]">

          <div className="grid lg:grid-cols-[1.15fr_1fr]">

            {/* FEATURED IMAGE */}

            <div className="relative min-h-[320px] overflow-hidden sm:min-h-[420px] lg:min-h-[520px]">

              <Image
                src={featuredSpecial.image}
                alt={featuredSpecial.title}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/30" />

              {/* FEATURED BADGE */}

              <div className="absolute left-5 top-5 sm:left-8 sm:top-8">

                <div className="flex items-center gap-2 rounded-full bg-red-600 px-5 py-2.5 shadow-lg shadow-red-600/30">

                  <Sparkles className="h-4 w-4" />

                  <span className="text-xs font-black uppercase tracking-widest">
                    Featured Special
                  </span>

                </div>

              </div>

              {/* PLAY ICON */}

              <Link
                href={`/specials/${featuredSpecial.slug}`}
                aria-label={`Explore ${featuredSpecial.title}`}
                className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md transition duration-300 hover:scale-110 hover:border-red-500 hover:bg-red-600 sm:h-24 sm:w-24"
              >

                <Play className="ml-1 h-9 w-9 fill-white text-white" />

              </Link>

              {/* IMAGE BOTTOM LABEL */}

              <div className="absolute bottom-6 left-6 flex items-center gap-3 sm:bottom-8 sm:left-8">

                <Mic2 className="h-6 w-6 text-orange-400" />

                <span className="text-sm font-bold uppercase tracking-[0.2em]">
                  A Mic Mein Mirchi Original
                </span>

              </div>

            </div>

            {/* FEATURED CONTENT */}

            <div className="relative flex flex-col justify-center p-7 sm:p-12 lg:p-14">

              <div
                aria-hidden="true"
                className="absolute right-0 top-0 h-48 w-48 rounded-full bg-red-600/10 blur-[100px]"
              />

              <div className="relative">

                <div className="mb-6 flex flex-wrap items-center gap-3">

                  <span className="rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-xs font-bold text-orange-400">
                    {featuredSpecial.category}
                  </span>

                  <span className="flex items-center gap-2 text-sm text-neutral-400">

                    <Clock3 className="h-4 w-4" />

                    {featuredSpecial.duration}

                  </span>

                </div>

                <h3 className="text-4xl font-black leading-tight sm:text-5xl">

                  {featuredSpecial.title}

                </h3>

                <div className="my-6 h-1 w-20 rounded-full bg-gradient-to-r from-red-600 to-yellow-400" />

                <p className="text-base leading-loose text-neutral-400 sm:text-lg">

                  {featuredSpecial.description}

                </p>

                {/* CREATOR DETAILS */}

                <div className="mt-8 flex items-center gap-4">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-red-500/20 bg-gradient-to-br from-red-600/20 to-orange-500/20">

                    <Mic2 className="h-7 w-7 text-red-400" />

                  </div>

                  <div>

                    <p className="text-xs uppercase tracking-widest text-neutral-500">
                      Stand-Up Special By
                    </p>

                    <h4 className="mt-1 text-lg font-bold">
                      Abhishek Shrivastava
                    </h4>

                  </div>

                </div>

                {/* ACTION BUTTONS */}

                <div className="mt-9 flex flex-wrap items-center gap-4">

                  <Link
                    href={`/specials/${featuredSpecial.slug}`}
                    className="group/button inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-600 px-8 py-4 text-sm font-black shadow-lg shadow-red-600/20 transition duration-300 hover:-translate-y-1 hover:shadow-red-600/40"
                  >

                    <Clapperboard className="h-5 w-5" />

                    Explore Special

                    <ArrowRight className="h-4 w-4 transition-transform group-hover/button:translate-x-1" />

                  </Link>

                  <span className="inline-flex items-center gap-2 rounded-full border border-yellow-500/20 bg-yellow-500/10 px-5 py-4 text-sm font-semibold text-yellow-400">

                    <CalendarDays className="h-4 w-4" />

                    {featuredSpecial.status}

                  </span>

                </div>

              </div>

            </div>

          </div>

        </article>

        {/* OTHER SPECIALS HEADING */}

        <div className="mb-8 flex items-center gap-4">

          <div className="h-8 w-1 rounded-full bg-gradient-to-b from-red-500 to-orange-500" />

          <h3 className="text-2xl font-black sm:text-3xl">
            More Mirchi. More Laughter.
          </h3>

          <div className="hidden h-px flex-1 bg-white/10 sm:block" />

        </div>

        {/* COMEDY SPECIALS GRID */}

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">

          {otherSpecials.map((special) => (

            <article
              key={special.id}
              className="group/card flex flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] transition duration-500 hover:-translate-y-2 hover:border-red-500/40 hover:bg-white/[0.055] hover:shadow-2xl hover:shadow-red-950/20"
            >

              {/* CARD IMAGE */}

              <div className="relative aspect-video overflow-hidden">

                <Image
                  src={special.image}
                  alt={special.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover/card:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-black/20" />

                {/* STATUS */}

                <span className="absolute left-4 top-4 rounded-full border border-yellow-500/30 bg-black/60 px-4 py-2 text-[10px] font-black uppercase tracking-widest text-yellow-400 backdrop-blur-md">

                  {special.status}

                </span>

                {/* DURATION */}

                <span className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full bg-black/70 px-3 py-2 text-xs font-semibold backdrop-blur-md">

                  <Clock3 className="h-3.5 w-3.5 text-orange-400" />

                  {special.duration}

                </span>

                {/* PLAY BUTTON */}

                <Link
                  href={`/specials/${special.slug}`}
                  aria-label={`Explore ${special.title}`}
                  className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md transition duration-300 hover:scale-110 hover:bg-red-600"
                >

                  <Play className="ml-0.5 h-6 w-6 fill-white" />

                </Link>

              </div>

              {/* CARD CONTENT */}

              <div className="flex flex-1 flex-col p-6 sm:p-7">

                <div className="mb-4 flex items-center gap-2">

                  <Flame className="h-4 w-4 text-orange-500" />

                  <span className="text-xs font-bold uppercase tracking-wider text-orange-400">

                    {special.category}

                  </span>

                </div>

                <h4 className="text-2xl font-black leading-tight transition-colors group-hover/card:text-orange-400">

                  {special.title}

                </h4>

                <p className="mb-7 mt-4 flex-1 text-sm leading-relaxed text-neutral-400">

                  {special.description}

                </p>

                <div className="border-t border-white/10 pt-5">

                  <Link
                    href={`/specials/${special.slug}`}
                    className="group/link flex items-center justify-between text-sm font-bold"
                  >

                    <span className="transition-colors group-hover/link:text-orange-400">
                      Explore Special
                    </span>

                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition duration-300 group-hover/link:border-red-600 group-hover/link:bg-red-600">

                      <ChevronRight className="h-5 w-5" />

                    </span>

                  </Link>

                </div>

              </div>

            </article>

          ))}

        </div>

        {/* BOTTOM CTA */}

        <div className="relative mt-16 overflow-hidden rounded-[2rem] border border-red-500/20 bg-gradient-to-r from-red-950/40 via-[#121212] to-orange-950/30 p-8 sm:p-12">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-red-600/10 blur-[90px]"
          />

          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">

            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">

              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl border border-orange-500/20 bg-orange-500/10">

                <Mic2 className="h-10 w-10 text-orange-400" />

              </div>

              <div>

                <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
                  The Stage Is Set
                </p>

                <h3 className="text-2xl font-black sm:text-4xl">
                  Ready for Extra Mirchi?
                </h3>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-400 sm:text-base">

                  Discover more comedy, original punchlines
                  and stories that turn everyday life into
                  unforgettable laughter.

                </p>

              </div>

            </div>

            <Link
              href="/specials"
              className="group flex shrink-0 items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-black text-black transition duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:text-white"
            >

              View All Specials

              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />

            </Link>

          </div>

        </div>

        {/* BRAND TAGLINE */}

        <div className="mt-12 text-center">

          <p className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-500">

            Sach Bhi.

            <span className="mx-2 text-orange-500">
              Satire Bhi.
            </span>

            <span className="text-red-500">
              Mirchi Bhi!
            </span>

          </p>

        </div>

      </div>

    </section>
  );
}