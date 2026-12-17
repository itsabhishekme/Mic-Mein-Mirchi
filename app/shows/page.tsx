
import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Flame,
  MapPin,
  Mic2,
  Sparkles,
  Ticket,
  Users,
  Star,
  Laugh,
  Music2,
} from "lucide-react";


// ==================================================
// SEO METADATA
// ==================================================

export const metadata: Metadata = {
  title: "Comedy Shows",
  description:
    "Explore Mic Mein Mirchi comedy shows, stand-up performances, comedy specials and live entertainment.",
  keywords: [
    "Mic Mein Mirchi",
    "Stand Up Comedy",
    "Hindi Comedy",
    "Live Comedy Shows",
    "Indian Comedy",
    "Desi Comedy",
    "Comedy Events",
  ],
};


// ==================================================
// SHOW TYPES
// ==================================================

type ComedyShow = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  date: string;
  time: string;
  duration: string;
  venue: string;
  city: string;
  language: string;
  status: "Coming Soon" | "Past Show";
  emoji: string;
  gradient: string;
};


// ==================================================
// SHOW DATA
// ==================================================

const shows: ComedyShow[] = [
  {
    slug: "mic-mein-mirchi-live",
    title: "Mic Mein Mirchi Live",
    subtitle: "Sach Bhi, Satire Bhi, Mirchi Bhi!",
    description:
      "An evening of relatable Indian stories, everyday observations, hilarious punchlines and signature desi humour.",
    category: "Stand-Up Comedy",
    date: "To Be Announced",
    time: "To Be Announced",
    duration: "60 Minutes",
    venue: "To Be Announced",
    city: "Bengaluru",
    language: "Hindi & Hinglish",
    status: "Coming Soon",
    emoji: "🌶️",
    gradient: "from-red-950 via-orange-950 to-black",
  },
  {
    slug: "desi-family-drama",
    title: "Desi Family Drama",
    subtitle: "हर घर की कहानी, कॉमेडी की ज़ुबानी!",
    description:
      "From curious relatives to dramatic family conversations, discover the comedy hidden inside every Indian household.",
    category: "Family Comedy",
    date: "To Be Announced",
    time: "To Be Announced",
    duration: "45 Minutes",
    venue: "To Be Announced",
    city: "To Be Announced",
    language: "Hindi",
    status: "Coming Soon",
    emoji: "😂",
    gradient: "from-amber-950 via-neutral-900 to-black",
  },
  {
    slug: "corporate-comedy-night",
    title: "Corporate Comedy Night",
    subtitle: "काम कम, ड्रामा ज़्यादा!",
    description:
      "Office meetings, deadlines, Monday mornings and corporate culture transformed into unforgettable comedy.",
    category: "Office Comedy",
    date: "To Be Announced",
    time: "To Be Announced",
    duration: "60 Minutes",
    venue: "To Be Announced",
    city: "Bengaluru",
    language: "Hindi & English",
    status: "Coming Soon",
    emoji: "💼",
    gradient: "from-blue-950 via-neutral-900 to-black",
  },
  {
    slug: "desi-love-and-laughter",
    title: "Desi Love & Laughter",
    subtitle: "प्यार, तकरार और हँसी बेशुमार!",
    description:
      "A humorous exploration of relationships, everyday misunderstandings and the funny side of human connections.",
    category: "Relationship Comedy",
    date: "To Be Announced",
    time: "To Be Announced",
    duration: "50 Minutes",
    venue: "To Be Announced",
    city: "To Be Announced",
    language: "Hindi & Hinglish",
    status: "Coming Soon",
    emoji: "❤️",
    gradient: "from-pink-950 via-neutral-900 to-black",
  },
  {
    slug: "middle-class-mirchi",
    title: "Middle Class Mirchi",
    subtitle: "बजट छोटा, कहानियाँ बड़ी!",
    description:
      "Indian middle-class life, shopping habits, household budgeting and relatable everyday struggles.",
    category: "Observational Comedy",
    date: "To Be Announced",
    time: "To Be Announced",
    duration: "60 Minutes",
    venue: "To Be Announced",
    city: "To Be Announced",
    language: "Hindi",
    status: "Coming Soon",
    emoji: "🛒",
    gradient: "from-emerald-950 via-neutral-900 to-black",
  },
  {
    slug: "log-kya-kahenge",
    title: "Log Kya Kahenge?",
    subtitle: "समाज के सवाल, हमारे पंचलाइन!",
    description:
      "A witty comedy special exploring social expectations, unsolicited advice and the absurdities of everyday society.",
    category: "Social Satire",
    date: "To Be Announced",
    time: "To Be Announced",
    duration: "60 Minutes",
    venue: "To Be Announced",
    city: "To Be Announced",
    language: "Hindi & Hinglish",
    status: "Coming Soon",
    emoji: "🤔",
    gradient: "from-purple-950 via-neutral-900 to-black",
  },
];


// ==================================================
// COMEDY CATEGORIES
// ==================================================

const categories = [
  {
    icon: Mic2,
    title: "Stand-Up Comedy",
    description: "Original jokes and powerful punchlines.",
  },
  {
    icon: Users,
    title: "Desi Family Comedy",
    description: "Relatable Indian household stories.",
  },
  {
    icon: Laugh,
    title: "Observational Comedy",
    description: "Finding laughter in everyday life.",
  },
  {
    icon: Flame,
    title: "Social Satire",
    description: "Bold observations with extra mirchi.",
  },
];


// ==================================================
// SHOW CARD
// ==================================================

function ShowCard({ show }: { show: ComedyShow }) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-950 transition duration-500 hover:-translate-y-2 hover:border-orange-500/40 hover:shadow-2xl hover:shadow-orange-500/10">

      {/* SHOW ARTWORK */}

      <div
        className={`relative flex aspect-video items-center justify-center overflow-hidden bg-gradient-to-br ${show.gradient}`}
      >

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.15),transparent_70%)]" />

        <div className="absolute h-40 w-40 rounded-full border border-orange-500/10" />

        <div className="absolute h-56 w-56 rounded-full border border-orange-500/10" />

        <span
          aria-hidden="true"
          className="relative text-8xl transition duration-700 group-hover:scale-125"
        >
          {show.emoji}
        </span>

        <span className="absolute left-5 top-5 rounded-full border border-orange-500/20 bg-black/60 px-4 py-2 text-xs font-bold text-orange-400 backdrop-blur-md">
          {show.status}
        </span>

        <div className="absolute bottom-5 right-5 flex items-center gap-2 text-xs font-black tracking-widest text-orange-400">

          <Mic2 className="h-4 w-4" />

          MMM

        </div>

      </div>


      {/* SHOW CONTENT */}

      <div className="p-6 sm:p-8">

        <span className="text-xs font-black uppercase tracking-[0.2em] text-orange-400">
          {show.category}
        </span>

        <h3 className="mt-4 text-2xl font-black transition group-hover:text-orange-400 sm:text-3xl">
          {show.title}
        </h3>

        <p className="mt-3 font-semibold text-orange-300">
          {show.subtitle}
        </p>

        <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-neutral-400">
          {show.description}
        </p>


        {/* EVENT INFORMATION */}

        <div className="my-6 space-y-4 border-y border-white/10 py-6">

          <div className="flex items-center gap-3 text-sm text-neutral-400">

            <CalendarDays className="h-5 w-5 shrink-0 text-orange-500" />

            {show.date}

          </div>

          <div className="flex items-center gap-3 text-sm text-neutral-400">

            <MapPin className="h-5 w-5 shrink-0 text-orange-500" />

            {show.city}

          </div>

          <div className="flex items-center gap-3 text-sm text-neutral-400">

            <Clock3 className="h-5 w-5 shrink-0 text-orange-500" />

            {show.duration}

          </div>

        </div>


        {/* DETAILS BUTTON */}

        <Link
          href={`/shows/${show.slug}`}
          className="flex w-full items-center justify-between rounded-xl border border-orange-500/30 bg-orange-500/5 px-5 py-4 font-bold text-orange-400 transition hover:bg-orange-500 hover:text-black"
        >

          View Show Details

          <ArrowUpRight className="h-5 w-5" />

        </Link>

      </div>

    </article>
  );
}


// ==================================================
// MAIN SHOWS PAGE
// ==================================================

export default function ShowsPage() {

  const featuredShow = shows[0];

  const upcomingShows = shows.filter(
    (show) => show.status === "Coming Soon"
  );

  const pastShows = shows.filter(
    (show) => show.status === "Past Show"
  );


  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">


      {/* =============================================
          HERO SECTION
      ============================================= */}

      <section className="relative isolate flex min-h-[650px] items-center overflow-hidden">

        <div className="absolute inset-0 -z-10 bg-black" />

        <div className="absolute -left-40 top-0 -z-10 h-[550px] w-[550px] rounded-full bg-red-600/20 blur-[170px]" />

        <div className="absolute -right-40 bottom-0 -z-10 h-[500px] w-[500px] rounded-full bg-orange-600/20 blur-[170px]" />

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

          <div>

            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-3">

              <Flame className="h-5 w-5 text-orange-500" />

              <span className="text-xs font-black uppercase tracking-[0.25em] text-orange-400">
                Mic Mein Mirchi
              </span>

            </div>

            <h1 className="text-6xl font-black leading-[0.95] tracking-tight sm:text-7xl xl:text-9xl">

              LIVE

              <span className="block bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 bg-clip-text text-transparent">

                COMEDY

              </span>

              SHOWS.

            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-neutral-400">

              Experience the magic of live comedy,
              unforgettable punchlines, relatable stories
              and unlimited desi entertainment.

            </p>

            <p className="mt-5 text-xl font-bold text-orange-400">

              हँसी भी देसी, पंचलाइन भी तीखी!

            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="#upcoming-shows"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold transition hover:scale-105"
              >

                <Ticket className="h-5 w-5" />

                Explore Shows

                <ArrowDown className="h-4 w-4 transition group-hover:translate-y-1" />

              </a>

              <Link
                href="/booking"
                className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-8 py-4 font-bold transition hover:border-orange-500 hover:bg-orange-500/10"
              >

                Book a Show

                <ArrowUpRight className="h-5 w-5 text-orange-400" />

              </Link>

            </div>

          </div>


          {/* HERO STAGE ARTWORK */}

          <div className="relative mx-auto flex aspect-square w-full max-w-[500px] items-center justify-center">

            <div className="absolute inset-10 rounded-full border border-orange-500/20" />

            <div className="absolute inset-20 rounded-full border border-red-500/30" />

            <div className="absolute inset-28 rounded-full bg-red-500/20 blur-[90px]" />

            <div className="absolute inset-5 rounded-full border border-dashed border-orange-500/20 motion-safe:animate-pulse" />

            <div className="relative flex h-56 w-56 items-center justify-center rounded-[4rem] border border-orange-500/30 bg-gradient-to-br from-red-950 to-black shadow-[0_0_100px_rgba(249,115,22,0.2)] sm:h-72 sm:w-72">

              <Mic2
                className="h-32 w-32 text-orange-400 sm:h-40 sm:w-40"
                strokeWidth={1.3}
              />

              <span
                aria-hidden="true"
                className="absolute -right-10 -top-10 rotate-12 text-8xl"
              >
                🌶️
              </span>

            </div>

            <div className="absolute bottom-5 left-0 rounded-2xl border border-white/10 bg-black/90 p-5 shadow-2xl">

              <div className="flex items-center gap-3">

                <Music2 className="h-8 w-8 text-orange-500" />

                <div>

                  <p className="font-black">
                    Live Stage
                  </p>

                  <p className="text-xs text-neutral-500">
                    Original Comedy
                  </p>

                </div>

              </div>

            </div>

            <div className="absolute right-0 top-5 rounded-2xl border border-white/10 bg-black/90 p-5 shadow-2xl">

              <div className="flex items-center gap-3">

                <Sparkles className="h-8 w-8 text-yellow-400" />

                <div>

                  <p className="font-black">
                    Pure Entertainment
                  </p>

                  <p className="text-xs text-neutral-500">
                    Extra Mirchi
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =============================================
          FEATURE STRIP
      ============================================= */}

      <section className="border-y border-white/10 bg-white/[0.025]">

        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 lg:grid-cols-4">

          {[
            {
              icon: Mic2,
              title: "Original Comedy",
              subtitle: "Fresh Punchlines",
            },
            {
              icon: Laugh,
              title: "Desi Humour",
              subtitle: "Relatable Stories",
            },
            {
              icon: Users,
              title: "Live Audience",
              subtitle: "Shared Laughter",
            },
            {
              icon: Star,
              title: "Comedy Specials",
              subtitle: "Unique Experiences",
            },
          ].map((item) => {

            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-center gap-4"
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
          FEATURED SHOW
      ============================================= */}

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-12">

        <div className="mb-10">

          <p className="text-sm font-black uppercase tracking-[0.3em] text-orange-400">
            Spotlight
          </p>

          <h2 className="mt-4 text-4xl font-black sm:text-6xl">

            Featured

            <span className="ml-3 text-orange-500">
              Show.
            </span>

          </h2>

        </div>

        <div className="overflow-hidden rounded-[3rem] border border-orange-500/20 bg-gradient-to-br from-red-950/40 via-neutral-950 to-black">

          <div className="grid items-center lg:grid-cols-2">

            <div className="relative flex min-h-[400px] items-center justify-center overflow-hidden bg-gradient-to-br from-red-950 to-black">

              <div className="absolute h-64 w-64 rounded-full border border-orange-500/20" />

              <div className="absolute h-80 w-80 rounded-full border border-orange-500/10" />

              <div className="absolute h-48 w-48 rounded-full bg-orange-500/20 blur-[80px]" />

              <Mic2
                className="relative h-40 w-40 text-orange-400"
                strokeWidth={1.3}
              />

              <span
                aria-hidden="true"
                className="absolute right-12 top-12 text-7xl"
              >
                🌶️
              </span>

              <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full bg-red-600 px-5 py-3 text-xs font-black uppercase tracking-wider">

                <Flame className="h-4 w-4" />

                Featured Show

              </div>

              <p className="absolute bottom-8 text-xs font-black uppercase tracking-[0.4em] text-orange-400">

                Mic Mein Mirchi

              </p>

            </div>


            {/* FEATURED DETAILS */}

            <div className="p-8 sm:p-12">

              <span className="rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-xs font-bold text-orange-400">

                {featuredShow.status}

              </span>

              <h3 className="mt-6 text-4xl font-black leading-tight sm:text-5xl">

                {featuredShow.title}

              </h3>

              <p className="mt-4 text-xl font-bold text-orange-400">

                {featuredShow.subtitle}

              </p>

              <p className="mt-6 leading-relaxed text-neutral-400">

                {featuredShow.description}

              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">

                {[
                  {
                    icon: CalendarDays,
                    label: "Date",
                    value: featuredShow.date,
                  },
                  {
                    icon: MapPin,
                    label: "City",
                    value: featuredShow.city,
                  },
                  {
                    icon: Clock3,
                    label: "Duration",
                    value: featuredShow.duration,
                  },
                  {
                    icon: Mic2,
                    label: "Language",
                    value: featuredShow.language,
                  },
                ].map((item) => {

                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-white/10 bg-white/5 p-4"
                    >

                      <Icon className="mb-3 h-5 w-5 text-orange-400" />

                      <p className="text-xs text-neutral-500">
                        {item.label}
                      </p>

                      <p className="mt-1 text-sm font-bold">
                        {item.value}
                      </p>

                    </div>
                  );
                })}

              </div>

              <Link
                href={`/shows/${featuredShow.slug}`}
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold transition hover:scale-105"
              >

                Explore Featured Show

                <ArrowRight className="h-5 w-5" />

              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* =============================================
          UPCOMING SHOWS
      ============================================= */}

      <section
        id="upcoming-shows"
        className="mx-auto max-w-7xl scroll-mt-28 px-6 pb-24 lg:px-12"
      >

        <div className="mb-12">

          <div className="mb-5 flex items-center gap-3">

            <span className="h-[2px] w-12 bg-orange-500" />

            <span className="text-sm font-black uppercase tracking-[0.25em] text-orange-400">

              Comedy Collection

            </span>

          </div>

          <h2 className="text-5xl font-black sm:text-7xl">

            Upcoming

            <span className="block bg-gradient-to-r from-red-500 to-orange-400 bg-clip-text text-transparent sm:inline">

              {" "}Shows.

            </span>

          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-400">

            Discover upcoming comedy concepts,
            signature stand-up performances and
            entertainment experiences.

          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {upcomingShows.map((show) => (
            <ShowCard key={show.slug} show={show} />
          ))}

        </div>

      </section>


      {/* =============================================
          COMEDY CATEGORIES
      ============================================= */}

      <section className="border-y border-white/10 bg-white/[0.025]">

        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12">

          <div className="mb-12 text-center">

            <p className="text-sm font-black uppercase tracking-[0.3em] text-orange-400">

              Discover Your Comedy

            </p>

            <h2 className="mt-5 text-4xl font-black sm:text-6xl">

              Every Mood.

              <span className="block text-orange-500">

                Every Punchline.

              </span>

            </h2>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {categories.map((category) => {

              const Icon = category.icon;

              return (
                <article
                  key={category.title}
                  className="group rounded-[2rem] border border-white/10 bg-neutral-950 p-8 transition duration-500 hover:-translate-y-2 hover:border-orange-500/40"
                >

                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500/10 transition group-hover:bg-orange-500">

                    <Icon className="h-8 w-8 text-orange-400 transition group-hover:text-black" />

                  </div>

                  <h3 className="text-xl font-black">

                    {category.title}

                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-neutral-500">

                    {category.description}

                  </p>

                </article>
              );
            })}

          </div>

        </div>

      </section>


      {/* =============================================
          PAST SHOWS
      ============================================= */}

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-12">

        <h2 className="text-4xl font-black sm:text-6xl">

          Past

          <span className="ml-3 text-orange-500">

            Performances.

          </span>

        </h2>

        <p className="mt-5 text-lg text-neutral-400">

          Every performance creates a new story.

        </p>

        {pastShows.length > 0 ? (

          <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

            {pastShows.map((show) => (

              <ShowCard
                key={show.slug}
                show={show}
              />

            ))}

          </div>

        ) : (

          <div className="mt-12 rounded-[2.5rem] border border-dashed border-white/15 bg-white/[0.025] p-12 text-center sm:p-20">

            <Mic2 className="mx-auto mb-6 h-16 w-16 text-orange-500" />

            <h3 className="text-3xl font-black">

              The Journey Begins

            </h3>

            <p className="mx-auto mt-5 max-w-lg leading-relaxed text-neutral-500">

              Past performances and comedy show
              memories will appear here after
              confirmed live events.

            </p>

            <Link
              href="/videos"
              className="mt-8 inline-flex items-center gap-3 rounded-full border border-orange-500/30 px-7 py-3 font-bold text-orange-400 transition hover:bg-orange-500 hover:text-black"
            >

              Explore Comedy Videos

              <ArrowRight className="h-4 w-4" />

            </Link>

          </div>

        )}

      </section>


      {/* =============================================
          BOOKING CTA
      ============================================= */}

      <section className="relative overflow-hidden border-t border-white/10 bg-gradient-to-br from-red-950/50 via-black to-orange-950/30 px-6 py-24">

        <div className="absolute -left-20 top-0 h-80 w-80 rounded-full bg-red-600/20 blur-[130px]" />

        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-orange-600/20 blur-[130px]" />

        <div className="relative mx-auto max-w-4xl text-center">

          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-[1.75rem] border border-orange-500/30 bg-orange-500/10">

            <Ticket className="h-10 w-10 text-orange-400" />

          </div>

          <p className="text-sm font-black uppercase tracking-[0.3em] text-orange-400">

            Bring The Laughter

          </p>

          <h2 className="mt-6 text-4xl font-black leading-tight sm:text-6xl">

            Your Event.

            <span className="block bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">

              Our Punchlines.

            </span>

          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-neutral-400">

            Planning a corporate event, college
            festival, private gathering or comedy
            evening? Send a booking enquiry to
            Mic Mein Mirchi.

          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <Link
              href="/booking"
              className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold transition hover:scale-105"
            >

              Book a Comedy Show

              <ArrowUpRight className="h-5 w-5" />

            </Link>

            <Link
              href="/contact"
              className="rounded-full border border-white/15 bg-white/5 px-8 py-4 font-bold transition hover:border-orange-500"
            >

              Contact Us

            </Link>

          </div>

          <p className="mt-10 font-bold tracking-wide text-orange-400">

            Sach Bhi, Satire Bhi, Mirchi Bhi!

          </p>

        </div>

      </section>

    </main>
  );
}
