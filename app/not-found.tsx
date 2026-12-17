
import Link from "next/link";

import {
  Mic2,
  Home,
  ArrowLeft,
  PlayCircle,
  Flame,
  Laugh,
  CalendarDays,
  Clapperboard,
  Sparkles,
  SearchX,
  ArrowRight,
} from "lucide-react";

const quickLinks = [
  {
    title: "Stand-Up Comedy",
    description: "Get your daily dose of laughter.",
    href: "/stand-up",
    icon: Mic2,
  },
  {
    title: "Comedy Videos",
    description: "Watch hilarious comedy moments.",
    href: "/videos",
    icon: PlayCircle,
  },
  {
    title: "Reels & Shorts",
    description: "Small videos. Big laughs.",
    href: "/reels",
    icon: Clapperboard,
  },
  {
    title: "Upcoming Shows",
    description: "Discover upcoming live comedy.",
    href: "/shows",
    icon: CalendarDays,
  },
];

export default function NotFound() {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#080808] text-white">

      {/* BACKGROUND EFFECTS */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -left-40 top-0 h-96 w-96 rounded-full bg-red-600/20 blur-[140px]" />

        <div className="absolute -right-40 top-40 h-96 w-96 rounded-full bg-orange-500/15 blur-[140px]" />

        <div className="absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-yellow-500/10 blur-[150px]" />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:60px_60px]" />

        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/70" />
      </div>

      {/* MAIN CONTENT */}

      <section className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-5 py-20 text-center sm:px-8 lg:px-12">

        {/* BRAND BADGE */}

        <div className="mb-10 inline-flex items-center gap-3 rounded-full border border-red-500/30 bg-red-500/10 px-6 py-3 shadow-[0_0_30px_rgba(239,68,68,0.15)]">

          <Mic2
            size={20}
            className="text-red-500"
          />

          <span className="text-xs font-black uppercase tracking-[0.25em] text-red-400 sm:text-sm">
            Mic Mein Mirchi
          </span>

          <Flame
            size={20}
            className="text-orange-500"
          />

        </div>

        {/* ERROR ICON */}

        <div className="relative mb-6">

          <div className="absolute inset-0 rounded-full bg-red-500/30 blur-3xl" />

          <div className="relative flex h-24 w-24 items-center justify-center rounded-[2rem] border border-white/10 bg-white/5 shadow-2xl backdrop-blur-xl sm:h-28 sm:w-28">

            <SearchX
              size={52}
              strokeWidth={1.5}
              className="text-orange-400"
            />

          </div>

          <Sparkles
            size={25}
            className="absolute -right-4 -top-3 text-yellow-400"
          />

        </div>

        {/* ERROR CODE */}

        <div className="relative select-none">

          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 bg-clip-text text-[100px] font-black leading-none text-transparent opacity-50 blur-2xl sm:text-[180px] lg:text-[230px]"
          >
            404
          </span>

          <span className="relative block bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 bg-clip-text text-[100px] font-black leading-none tracking-tighter text-transparent sm:text-[180px] lg:text-[230px]">
            404
          </span>

        </div>

        {/* ERROR HEADING */}

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-yellow-500/20 bg-yellow-500/10 px-5 py-2">

          <Laugh
            size={18}
            className="text-yellow-400"
          />

          <span className="text-sm font-semibold text-yellow-400">
            Oops! The Joke Is Missing
          </span>

        </div>

        <h1 className="mt-8 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-7xl">

          Page Not Found,

          <span className="mt-2 block bg-gradient-to-r from-red-500 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
            Comedy Still On!
          </span>

        </h1>

        {/* DESCRIPTION */}

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">

          Looks like this page left the stage before delivering
          its punchline. But don&apos;t worry, the laughter
          continues at Mic Mein Mirchi!

        </p>

        {/* HINDI PUNCHLINE */}

        <div className="mt-8 max-w-xl rounded-3xl border border-orange-500/20 bg-gradient-to-br from-orange-500/10 to-red-500/5 px-6 py-6 backdrop-blur-lg sm:px-10">

          <div className="mb-3 flex items-center justify-center gap-2">

            <Flame
              size={18}
              className="text-orange-500"
            />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
              404 Special Punchline
            </span>

          </div>

          <p className="text-lg font-semibold leading-relaxed text-neutral-200 sm:text-xl">
            &quot;Page bhi zindagi ki tarah hai,
            jab zaroorat hoti hai tab milta hi nahi!&quot;
          </p>

        </div>

        {/* ACTION BUTTONS */}

        <div className="mt-10 flex w-full max-w-lg flex-col items-center justify-center gap-4 sm:w-auto sm:max-w-none sm:flex-row">

          <Link
            href="/"
            className="group inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold text-white shadow-[0_10px_40px_rgba(239,68,68,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_50px_rgba(239,68,68,0.5)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400 sm:w-auto"
          >

            <Home size={21} />

            Back to Home

            <ArrowRight
              size={20}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />

          </Link>

          <Link
            href="/videos"
            className="group inline-flex w-full items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-8 py-4 font-bold text-white backdrop-blur-lg transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/50 hover:bg-orange-500/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400 sm:w-auto"
          >

            <PlayCircle
              size={22}
              className="text-orange-400"
            />

            Watch Comedy

          </Link>

        </div>

        {/* EXPLORE WEBSITE */}

        <div className="mt-20 w-full">

          <div className="mb-8">

            <span className="text-xs font-bold uppercase tracking-[0.3em] text-orange-400">
              Keep Exploring
            </span>

            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              The Show Must Go On!
            </h2>

            <p className="mt-3 text-sm text-neutral-400 sm:text-base">
              Find something worth laughing about.
            </p>

          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {quickLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 text-left transition-all duration-500 hover:-translate-y-2 hover:border-orange-500/40 hover:bg-white/[0.06] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400"
                >

                  {/* CARD GLOW */}

                  <div
                    aria-hidden="true"
                    className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-orange-500/10 blur-3xl transition-all duration-500 group-hover:bg-orange-500/25"
                  />

                  {/* CARD ICON */}

                  <div className="relative mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-500/20 bg-gradient-to-br from-red-500/15 to-orange-500/10">

                    <Icon
                      size={29}
                      className="text-orange-400"
                    />

                  </div>

                  {/* CARD CONTENT */}

                  <h3 className="relative text-lg font-bold transition-colors group-hover:text-orange-400">
                    {item.title}
                  </h3>

                  <p className="relative mt-2 text-sm leading-relaxed text-neutral-400">
                    {item.description}
                  </p>

                  <div className="relative mt-5 flex items-center gap-2 text-sm font-semibold text-orange-400">

                    Explore Now

                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-2"
                    />

                  </div>

                </Link>
              );
            })}

          </div>

        </div>

        {/* BOTTOM BRANDING */}

        <div className="mt-16 w-full border-t border-white/10 pt-8">

          <div className="flex items-center justify-center gap-3">

            <Mic2
              size={26}
              className="text-red-500"
            />

            <span className="text-xl font-black">
              Mic Mein{" "}
              <span className="text-red-500">
                Mirchi
              </span>
            </span>

            <Flame
              size={24}
              className="text-orange-500"
            />

          </div>

          <p className="mt-3 text-sm font-semibold tracking-wide text-neutral-400">
            Sach Bhi, Satire Bhi, Mirchi Bhi!
          </p>

          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-2 text-sm text-neutral-500 transition-colors hover:text-orange-400"
          >

            <ArrowLeft size={16} />

            Return to the main stage

          </Link>

        </div>

      </section>

    </main>
  );
}
