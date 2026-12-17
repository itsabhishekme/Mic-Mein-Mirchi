import Link from "next/link";

import {
  ArrowUpRight,
  Mic2,
  Users,
  BriefcaseBusiness,
  Heart,
  Laugh,
  Smartphone,
  Clapperboard,
  Flame,
  MessageCircle,
  Zap,
  Sparkles,
  ArrowRight,
} from "lucide-react";

const comedyCategories = [
  {
    id: 1,
    title: "Stand-Up Comedy",
    description:
      "Original stand-up performances packed with hilarious observations and unforgettable punchlines.",
    icon: Mic2,
    href: "/stand-up",
    gradient: "from-red-500/20 to-orange-500/5",
    iconColor: "text-red-400",
    iconBackground: "bg-red-500/10",
    border: "hover:border-red-500/50",
    number: "01",
  },
  {
    id: 2,
    title: "Desi Family",
    description:
      "Indian parents, relatives, family functions and everyday household drama with a comedy twist.",
    icon: Users,
    href: "/videos?category=desi-family",
    gradient: "from-yellow-500/20 to-orange-500/5",
    iconColor: "text-yellow-400",
    iconBackground: "bg-yellow-500/10",
    border: "hover:border-yellow-500/50",
    number: "02",
  },
  {
    id: 3,
    title: "Corporate Comedy",
    description:
      "Office politics, endless meetings, deadlines and the hilarious reality of corporate life.",
    icon: BriefcaseBusiness,
    href: "/videos?category=corporate",
    gradient: "from-blue-500/20 to-cyan-500/5",
    iconColor: "text-blue-400",
    iconBackground: "bg-blue-500/10",
    border: "hover:border-blue-500/50",
    number: "03",
  },
  {
    id: 4,
    title: "Relationship Comedy",
    description:
      "Dating, friendships, relationships and the funny misunderstandings that come with them.",
    icon: Heart,
    href: "/videos?category=relationships",
    gradient: "from-pink-500/20 to-rose-500/5",
    iconColor: "text-pink-400",
    iconBackground: "bg-pink-500/10",
    border: "hover:border-pink-500/50",
    number: "04",
  },
  {
    id: 5,
    title: "Everyday Humour",
    description:
      "Finding extraordinary comedy in the ordinary moments of our everyday lives.",
    icon: Laugh,
    href: "/videos?category=everyday-humour",
    gradient: "from-green-500/20 to-emerald-500/5",
    iconColor: "text-green-400",
    iconBackground: "bg-green-500/10",
    border: "hover:border-green-500/50",
    number: "05",
  },
  {
    id: 6,
    title: "Social Media Comedy",
    description:
      "Influencers, viral trends, online drama and the entertaining world of social media.",
    icon: Smartphone,
    href: "/videos?category=social-media",
    gradient: "from-purple-500/20 to-violet-500/5",
    iconColor: "text-purple-400",
    iconBackground: "bg-purple-500/10",
    border: "hover:border-purple-500/50",
    number: "06",
  },
  {
    id: 7,
    title: "Comedy Specials",
    description:
      "Extended comedy performances, unique storytelling and specially curated entertainment.",
    icon: Clapperboard,
    href: "/specials",
    gradient: "from-orange-500/20 to-red-500/5",
    iconColor: "text-orange-400",
    iconBackground: "bg-orange-500/10",
    border: "hover:border-orange-500/50",
    number: "07",
  },
  {
    id: 8,
    title: "Roast & Satire",
    description:
      "Sharp observations, playful roasts and intelligent satire on everyday situations.",
    icon: Flame,
    href: "/videos?category=roast-satire",
    gradient: "from-rose-500/20 to-red-500/5",
    iconColor: "text-rose-400",
    iconBackground: "bg-rose-500/10",
    border: "hover:border-rose-500/50",
    number: "08",
  },
  {
    id: 9,
    title: "Crowd Work",
    description:
      "Spontaneous conversations, unexpected reactions and hilarious audience interactions.",
    icon: MessageCircle,
    href: "/videos?category=crowd-work",
    gradient: "from-teal-500/20 to-cyan-500/5",
    iconColor: "text-teal-400",
    iconBackground: "bg-teal-500/10",
    border: "hover:border-teal-500/50",
    number: "09",
  },
  {
    id: 10,
    title: "Reels & Shorts",
    description:
      "Quick laughs, entertaining moments and short comedy videos for your daily dose of humour.",
    icon: Zap,
    href: "/reels",
    gradient: "from-amber-500/20 to-yellow-500/5",
    iconColor: "text-amber-400",
    iconBackground: "bg-amber-500/10",
    border: "hover:border-amber-500/50",
    number: "10",
  },
  {
    id: 11,
    title: "Indian Society",
    description:
      "Relatable humour inspired by Indian culture, traditions, habits and social expectations.",
    icon: Sparkles,
    href: "/videos?category=indian-society",
    gradient: "from-indigo-500/20 to-purple-500/5",
    iconColor: "text-indigo-400",
    iconBackground: "bg-indigo-500/10",
    border: "hover:border-indigo-500/50",
    number: "11",
  },
  {
    id: 12,
    title: "Behind the Scenes",
    description:
      "Discover the creative process, funny backstage moments and stories behind the microphone.",
    icon: Clapperboard,
    href: "/behind-the-scenes",
    gradient: "from-fuchsia-500/20 to-pink-500/5",
    iconColor: "text-fuchsia-400",
    iconBackground: "bg-fuchsia-500/10",
    border: "hover:border-fuchsia-500/50",
    number: "12",
  },
];

export default function ComedyCategories() {
  return (
    <section
      id="comedy-categories"
      aria-labelledby="comedy-categories-heading"
      className="relative isolate overflow-hidden bg-[#080808] py-20 text-white sm:py-24 lg:py-32"
    >
      {/* BACKGROUND GLOW */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-60 top-0 h-[500px] w-[500px] rounded-full bg-red-600/10 blur-[150px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-60 bottom-0 h-[500px] w-[500px] rounded-full bg-orange-500/10 blur-[150px]"
      />

      {/* BACKGROUND GRID */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADER */}

        <div className="mx-auto mb-14 max-w-4xl text-center sm:mb-20">

          {/* SECTION BADGE */}

          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-orange-500/20 bg-orange-500/10 px-5 py-3">

            <Flame
              size={18}
              aria-hidden="true"
              className="text-orange-400"
            />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
              Explore Comedy
            </span>

          </div>

          {/* HEADING */}

          <h2
            id="comedy-categories-heading"
            className="text-4xl font-black leading-tight tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Find Your Favourite

            <span className="mt-2 block bg-gradient-to-r from-red-500 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
              Flavour of Comedy
            </span>
          </h2>

          {/* DECORATIVE LINE */}

          <div className="mx-auto my-7 h-1 w-28 rounded-full bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400" />

          {/* DESCRIPTION */}

          <p className="mx-auto max-w-3xl text-base leading-relaxed text-neutral-400 sm:text-lg">
            From desi family drama to corporate madness,
            relationships, social satire and everyday life —
            discover comedy that feels relatable, entertaining
            and perfectly seasoned with mirchi.
          </p>

        </div>

        {/* CATEGORY GRID */}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {comedyCategories.map((category) => {

            const Icon = category.icon;

            return (
              <Link
                key={category.id}
                href={category.href}
                aria-label={`Explore ${category.title}`}
                className={`
                  group relative flex min-h-[310px] flex-col
                  overflow-hidden rounded-[2rem]
                  border border-white/10
                  bg-[#111111] p-7
                  transition-all duration-500
                  hover:bg-[#161616]
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-orange-400
                  motion-safe:hover:-translate-y-2
                  ${category.border}
                `}
              >

                {/* CATEGORY GRADIENT */}

                <div
                  aria-hidden="true"
                  className={`
                    pointer-events-none absolute inset-0
                    bg-gradient-to-br
                    ${category.gradient}
                    opacity-60 transition-opacity duration-500
                    group-hover:opacity-100
                  `}
                />

                {/* DECORATIVE GLOW */}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full bg-white/5 blur-3xl transition duration-500 group-hover:bg-white/10"
                />

                {/* CARD CONTENT */}

                <div className="relative z-10 flex h-full flex-1 flex-col">

                  {/* ICON AND NUMBER */}

                  <div className="mb-7 flex items-start justify-between">

                    <div
                      className={`
                        flex h-[70px] w-[70px]
                        items-center justify-center
                        rounded-2xl border border-white/10
                        shadow-xl transition-transform duration-500
                        motion-safe:group-hover:scale-110
                        motion-safe:group-hover:rotate-3
                        ${category.iconBackground}
                      `}
                    >

                      <Icon
                        size={32}
                        strokeWidth={1.8}
                        aria-hidden="true"
                        className={category.iconColor}
                      />

                    </div>

                    <span
                      aria-hidden="true"
                      className="text-4xl font-black tracking-tighter text-white/10 transition-colors duration-500 group-hover:text-white/20"
                    >
                      {category.number}
                    </span>

                  </div>

                  {/* CATEGORY TITLE */}

                  <h3 className="mb-3 text-xl font-extrabold tracking-tight text-white transition-colors duration-300 group-hover:text-orange-300">
                    {category.title}
                  </h3>

                  {/* CATEGORY DESCRIPTION */}

                  <p className="mb-7 flex-1 text-sm leading-7 text-neutral-400 transition-colors duration-300 group-hover:text-neutral-300">
                    {category.description}
                  </p>

                  {/* CARD FOOTER */}

                  <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5">

                    <span className="text-xs font-bold uppercase tracking-[0.12em] text-neutral-300 transition-colors duration-300 group-hover:text-orange-400">
                      Explore Comedy
                    </span>

                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all duration-500 group-hover:border-orange-500 group-hover:bg-orange-500">

                      <ArrowUpRight
                        size={18}
                        aria-hidden="true"
                        className="text-neutral-300 transition-colors duration-300 group-hover:text-black"
                      />

                    </div>

                  </div>

                </div>

              </Link>
            );
          })}

        </div>

        {/* BOTTOM CTA */}

        <div className="relative mt-16 overflow-hidden rounded-[2.5rem] border border-orange-500/20 bg-gradient-to-br from-red-950/40 via-[#111111] to-orange-950/30 p-8 sm:p-12 lg:p-14">

          {/* CTA BACKGROUND ICON */}

          <Flame
            aria-hidden="true"
            size={280}
            strokeWidth={0.5}
            className="pointer-events-none absolute -bottom-24 -right-10 rotate-12 text-orange-500/10"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">

            {/* CTA CONTENT */}

            <div className="max-w-2xl">

              <div className="mb-4 flex items-center gap-2">

                <span className="h-2 w-2 rounded-full bg-orange-500 motion-safe:animate-pulse" />

                <span className="text-xs font-bold uppercase tracking-[0.25em] text-orange-400">
                  Unlimited Entertainment
                </span>

              </div>

              <h3 className="text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">

                Life Is Better With

                <span className="block bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
                  A Little Mirchi!
                </span>

              </h3>

              <p className="mt-4 text-base leading-relaxed text-neutral-400">
                Explore original comedy, relatable stories,
                hilarious punchlines and entertaining moments
                from Mic Mein Mirchi.
              </p>

            </div>

            {/* CTA BUTTON */}

            <Link
              href="/videos"
              className="group inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-5 font-bold text-white shadow-lg shadow-orange-600/20 transition-all duration-500 hover:shadow-orange-500/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400 motion-safe:hover:-translate-y-1"
            >

              Watch All Comedy

              <ArrowRight
                size={20}
                aria-hidden="true"
                className="transition-transform duration-300 motion-safe:group-hover:translate-x-1"
              />

            </Link>

          </div>

        </div>

        {/* BRAND TAGLINE */}

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 text-center">

          <Mic2
            size={18}
            aria-hidden="true"
            className="text-orange-400"
          />

          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 sm:text-sm">
            Sach Bhi.
            <span className="mx-2 text-orange-500">•</span>
            Satire Bhi.
            <span className="mx-2 text-orange-500">•</span>
            Mirchi Bhi!
          </p>

          <Flame
            size={18}
            aria-hidden="true"
            className="text-red-500"
          />

        </div>

      </div>

    </section>
  );
}