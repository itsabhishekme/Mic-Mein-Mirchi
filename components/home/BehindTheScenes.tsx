import Link from "next/link";

import {
  ArrowUpRight,
  ArrowRight,
  Camera,
  Clapperboard,
  Film,
  Mic2,
  Sparkles,
  Video,
  Users,
  Laugh,
  Lightbulb,
} from "lucide-react";

const backstageStories = [
  {
    id: 1,
    number: "01",
    title: "Before the Spotlight",
    category: "Backstage Moments",
    description:
      "Discover the preparation, nervous energy and excitement before stepping onto the comedy stage.",
    icon: Mic2,
    gradient: "from-red-600/30 to-orange-500/5",
    iconColor: "text-red-400",
    duration: "Stage Preparation",
  },
  {
    id: 2,
    number: "02",
    title: "The Making of a Punchline",
    category: "Creative Process",
    description:
      "Every great joke begins with an observation. Explore how everyday experiences become unforgettable punchlines.",
    icon: Lightbulb,
    gradient: "from-yellow-500/30 to-orange-600/5",
    iconColor: "text-yellow-400",
    duration: "Comedy Writing",
  },
  {
    id: 3,
    number: "03",
    title: "Unscripted & Unfiltered",
    category: "Exclusive Moments",
    description:
      "Experience the spontaneous conversations, funny mistakes and unexpected moments beyond the stage.",
    icon: Camera,
    gradient: "from-purple-600/30 to-pink-500/5",
    iconColor: "text-purple-400",
    duration: "Behind the Camera",
  },
  {
    id: 4,
    number: "04",
    title: "Beyond the Microphone",
    category: "Comedy Life",
    description:
      "Explore the stories, experiences and creative journey behind Mic Mein Mirchi.",
    icon: Film,
    gradient: "from-orange-600/30 to-red-500/5",
    iconColor: "text-orange-400",
    duration: "Creative Journey",
  },
];

const backstageHighlights = [
  {
    icon: Clapperboard,
    title: "Exclusive Footage",
    description: "Beyond the final performance",
  },
  {
    icon: Users,
    title: "Real Moments",
    description: "Authentic and unfiltered",
  },
  {
    icon: Laugh,
    title: "Extra Laughter",
    description: "Comedy beyond the stage",
  },
  {
    icon: Video,
    title: "Creative Stories",
    description: "From ideas to punchlines",
  },
];

export default function BehindTheScenes() {
  return (
    <section
      id="behind-the-scenes"
      aria-labelledby="behind-the-scenes-title"
      className="relative isolate overflow-hidden bg-[#080808] py-24 text-white lg:py-32"
    >
      {/* BACKGROUND EFFECTS */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-red-600/10 blur-[150px]" />

        <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-orange-600/10 blur-[150px]" />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:60px_60px]" />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* SECTION HEADER */}

        <div className="mx-auto mb-16 max-w-4xl text-center">

          {/* BADGE */}

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2.5">

            <Clapperboard
              size={16}
              className="text-red-400"
            />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-red-400">
              Beyond the Stage
            </span>

            <Sparkles
              size={14}
              className="text-yellow-400"
            />

          </div>

          {/* HEADING */}

          <h2
            id="behind-the-scenes-title"
            className="text-4xl font-black leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Behind the{" "}

            <span className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
              Scenes
            </span>

          </h2>

          {/* HEADING UNDERLINE */}

          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400" />

          {/* DESCRIPTION */}

          <p className="mx-auto mt-7 max-w-3xl text-base leading-relaxed text-neutral-400 md:text-lg">
            The laughter begins long before the microphone
            turns on. Discover the untold stories, creative
            process, backstage madness and real moments
            behind Mic Mein Mirchi.
          </p>

        </div>

        {/* FEATURED BACKSTAGE SECTION */}

        <div className="relative mb-14 overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#19100d] via-[#111111] to-[#090909]">

          {/* FEATURED BACKGROUND */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-red-600/20 blur-[100px]" />

            <div className="absolute bottom-0 left-0 h-64 w-64 rounded-full bg-orange-500/10 blur-[100px]" />

            <div className="absolute right-8 top-8 text-white/[0.03]">
              <Clapperboard size={280} strokeWidth={0.5} />
            </div>
          </div>

          <div className="relative grid items-center gap-10 p-8 md:p-12 lg:grid-cols-2 lg:p-16">

            {/* FEATURED CONTENT */}

            <div>

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2">

                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500" />
                </span>

                <span className="text-xs font-bold uppercase tracking-widest text-orange-400">
                  Backstage Access
                </span>

              </div>

              <h3 className="mb-6 text-3xl font-black leading-tight md:text-5xl">

                The Stage Is Only{" "}

                <span className="text-orange-400">
                  Half the Story.
                </span>

              </h3>

              <p className="mb-8 text-base leading-relaxed text-neutral-400 md:text-lg">
                From writing the first joke to delivering the
                final punchline, every performance has a
                story. Explore the creativity, challenges,
                funny mistakes and unexpected moments that
                make comedy truly special.
              </p>

              <Link
                href="/behind-the-scenes"
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 px-7 py-4 font-bold text-white shadow-lg shadow-red-600/20 transition duration-300 hover:-translate-y-1 hover:shadow-orange-500/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400"
              >

                <Film size={20} />

                Explore Backstage

                <ArrowRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />

              </Link>

            </div>

            {/* FEATURED VISUAL */}

            <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden rounded-[2rem] border border-white/10 bg-black/40 lg:min-h-[360px]">

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ef444420,transparent_65%)]"
              />

              <div
                aria-hidden="true"
                className="absolute h-64 w-64 rounded-full border border-red-500/10"
              />

              <div
                aria-hidden="true"
                className="absolute h-48 w-48 rounded-full border border-orange-500/20"
              />

              <div
                aria-hidden="true"
                className="absolute h-36 w-36 rounded-full border border-yellow-500/20"
              />

              <div className="relative flex flex-col items-center px-6 py-12 text-center">

                <div className="relative mb-7 flex h-24 w-24 items-center justify-center rounded-3xl border border-orange-500/30 bg-gradient-to-br from-red-600/30 to-orange-500/10 shadow-2xl shadow-red-500/20">

                  <Clapperboard
                    size={48}
                    strokeWidth={1.5}
                    className="text-orange-400"
                  />

                </div>

                <span className="text-xs font-bold uppercase tracking-[0.35em] text-orange-400">
                  Mic Mein Mirchi
                </span>

                <h4 className="mt-3 text-2xl font-black sm:text-3xl">
                  Backstage Stories
                </h4>

                <p className="mt-3 text-sm text-neutral-500">
                  Real • Raw • Unscripted
                </p>

              </div>

              <div className="absolute left-5 top-5 flex items-center gap-2">

                <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />

                <span className="text-xs font-bold tracking-widest text-neutral-400">
                  BACKSTAGE
                </span>

              </div>

              <div className="absolute bottom-5 right-5 rounded-lg border border-white/10 bg-black/60 px-3 py-2">

                <Camera
                  size={18}
                  className="text-neutral-400"
                />

              </div>

            </div>

          </div>

        </div>

        {/* BACKSTAGE STORIES GRID */}

        <div className="mb-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {backstageStories.map((story) => {
            const Icon = story.icon;

            return (
              <article
                key={story.id}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#111111] transition-all duration-500 hover:-translate-y-2 hover:border-orange-500/40 hover:shadow-2xl hover:shadow-orange-600/10"
              >

                {/* CARD VISUAL */}

                <div
                  className={`relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br ${story.gradient}`}
                >

                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:25px_25px]"
                  />

                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-1 text-7xl font-black text-white/[0.04]"
                  >
                    {story.number}
                  </span>

                  <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/10 bg-black/30 shadow-xl transition duration-500 group-hover:rotate-6 group-hover:scale-110">

                    <Icon
                      size={38}
                      strokeWidth={1.5}
                      className={story.iconColor}
                    />

                  </div>

                  <span className="absolute bottom-4 left-4 rounded-full border border-white/10 bg-black/60 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-neutral-300">
                    {story.duration}
                  </span>

                </div>

                {/* CARD CONTENT */}

                <div className="flex flex-1 flex-col p-6">

                  <span className="mb-3 text-[10px] font-bold uppercase tracking-[0.2em] text-orange-400">
                    {story.category}
                  </span>

                  <h3 className="mb-4 text-xl font-black leading-snug transition-colors duration-300 group-hover:text-orange-400">
                    {story.title}
                  </h3>

                  <p className="mb-6 flex-1 text-sm leading-relaxed text-neutral-400">
                    {story.description}
                  </p>

                  <Link
                    href="/behind-the-scenes"
                    aria-label={`Explore ${story.title}`}
                    className="group/link inline-flex items-center gap-2 text-sm font-bold text-orange-400 transition-colors hover:text-yellow-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400"
                  >

                    Explore Story

                    <ArrowUpRight
                      size={17}
                      className="transition-transform duration-300 group-hover/link:-translate-y-1 group-hover/link:translate-x-1"
                    />

                  </Link>

                </div>

              </article>
            );
          })}

        </div>

        {/* BACKSTAGE HIGHLIGHTS */}

        <div className="mb-16 grid gap-5 rounded-[2rem] border border-white/10 bg-white/[0.025] p-6 sm:grid-cols-2 md:p-8 lg:grid-cols-4">

          {backstageHighlights.map((highlight) => {
            const Icon = highlight.icon;

            return (
              <div
                key={highlight.title}
                className="group flex items-center gap-4 rounded-2xl p-4 transition duration-300 hover:bg-white/5"
              >

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10 transition duration-300 group-hover:border-orange-500/50 group-hover:bg-orange-500/20">

                  <Icon
                    size={25}
                    className="text-orange-400"
                  />

                </div>

                <div>

                  <h4 className="mb-1 text-sm font-bold">
                    {highlight.title}
                  </h4>

                  <p className="text-xs leading-relaxed text-neutral-500">
                    {highlight.description}
                  </p>

                </div>

              </div>
            );
          })}

        </div>

        {/* BOTTOM CTA */}

        <div className="relative overflow-hidden rounded-[2rem] border border-red-500/20 bg-gradient-to-r from-red-950/40 via-[#15100b] to-orange-950/30 px-6 py-12 text-center md:px-12">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,#f9731615,transparent_70%)]"
          />

          <div className="relative">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10">

              <Sparkles
                size={26}
                className="text-yellow-400"
              />

            </div>

            <h3 className="mb-4 text-2xl font-black sm:text-3xl md:text-4xl">

              More Than Comedy.{" "}

              <span className="bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">
                It&apos;s a Journey.
              </span>

            </h3>

            <p className="mx-auto mb-8 max-w-2xl text-sm leading-relaxed text-neutral-400 md:text-base">
              Every laugh has a story, every performance has
              a journey, and every punchline has a little
              madness behind it.
            </p>

            <Link
              href="/behind-the-scenes"
              className="group inline-flex items-center justify-center gap-3 rounded-full border border-orange-500/40 bg-orange-500/10 px-8 py-4 text-sm font-bold text-orange-400 transition duration-300 hover:border-orange-500 hover:bg-orange-500 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400"
            >

              View All Behind the Scenes

              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />

            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}