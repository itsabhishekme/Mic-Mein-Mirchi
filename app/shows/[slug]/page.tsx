
import type { Metadata } from "next";

import Link from "next/link";

import { notFound } from "next/navigation";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Flame,
  Globe2,
  Info,
  Laugh,
  MapPin,
  Mic2,
  Sparkles,
  Star,
  Ticket,
  Users,
  Building2,
  MessageCircle,
} from "lucide-react";


// ==================================================
// TYPES
// ==================================================

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

type ComedyShow = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  fullDescription: string;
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
  highlights: string[];
  audience: string[];
};


// ==================================================
// SHOW DATABASE
// ==================================================

const shows: ComedyShow[] = [
  {
    slug: "mic-mein-mirchi-live",
    title: "Mic Mein Mirchi Live",
    subtitle: "Sach Bhi, Satire Bhi, Mirchi Bhi!",
    description:
      "An evening of relatable Indian stories, everyday observations, hilarious punchlines and signature desi humour.",
    fullDescription:
      "Mic Mein Mirchi Live brings together original stand-up comedy, humorous storytelling and sharp observations about everyday Indian life. From family conversations and office culture to social expectations and ordinary human experiences, this comedy concept transforms familiar situations into memorable punchlines. The show celebrates the ability to find laughter even in life's most ordinary moments.",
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
    highlights: [
      "Original stand-up comedy material",
      "Relatable Indian storytelling",
      "Observational humour",
      "Signature Mic Mein Mirchi punchlines",
      "Everyday life and social satire",
      "Interactive comedy experience",
    ],
    audience: [
      "Stand-up comedy enthusiasts",
      "Hindi and Hinglish comedy lovers",
      "Friends and family groups",
      "College and corporate audiences",
    ],
  },
  {
    slug: "desi-family-drama",
    title: "Desi Family Drama",
    subtitle: "हर घर की कहानी, कॉमेडी की ज़ुबानी!",
    description:
      "From curious relatives to dramatic family conversations, discover the comedy hidden inside every Indian household.",
    fullDescription:
      "Every Indian household has its own collection of unforgettable characters, hilarious conversations and unexpected situations. Desi Family Drama explores curious relatives, parental expectations, family gatherings and the everyday conversations that often become comedy without anyone realizing it. A light-hearted celebration of familiar family experiences.",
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
    highlights: [
      "Indian family humour",
      "Funny relatives and conversations",
      "Childhood observations",
      "Family gathering stories",
      "Relatable household situations",
      "Original Hindi punchlines",
    ],
    audience: [
      "Family comedy lovers",
      "Hindi-speaking audiences",
      "Friends and family groups",
      "Fans of relatable storytelling",
    ],
  },
  {
    slug: "corporate-comedy-night",
    title: "Corporate Comedy Night",
    subtitle: "काम कम, ड्रामा ज़्यादा!",
    description:
      "Office meetings, deadlines, Monday mornings and corporate culture transformed into unforgettable comedy.",
    fullDescription:
      "Corporate Comedy Night explores the funny side of professional life. From endless meetings and unexpected deadlines to office conversations and the universal experience of Monday mornings, this performance turns workplace observations into entertaining comedy. Designed around relatable situations that professionals encounter in their everyday working lives.",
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
    highlights: [
      "Corporate culture comedy",
      "Office meetings and deadlines",
      "Monday morning humour",
      "Workplace observations",
      "Professional life storytelling",
      "Corporate event entertainment",
    ],
    audience: [
      "Corporate professionals",
      "IT employees",
      "Office teams",
      "Company event organizers",
    ],
  },
  {
    slug: "desi-love-and-laughter",
    title: "Desi Love & Laughter",
    subtitle: "प्यार, तकरार और हँसी बेशुमार!",
    description:
      "A humorous exploration of relationships, everyday misunderstandings and the funny side of human connections.",
    fullDescription:
      "Desi Love & Laughter explores the amusing side of human relationships, communication, expectations and misunderstandings. Through observational humour and relatable stories, this comedy concept highlights how everyday conversations and differences can become unexpected sources of laughter.",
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
    highlights: [
      "Relationship observations",
      "Humorous conversations",
      "Everyday misunderstandings",
      "Relatable storytelling",
      "Light-hearted Hindi comedy",
      "Original punchlines",
    ],
    audience: [
      "Comedy enthusiasts",
      "Friends and groups",
      "Hindi comedy audiences",
      "Observational comedy fans",
    ],
  },
  {
    slug: "middle-class-mirchi",
    title: "Middle Class Mirchi",
    subtitle: "बजट छोटा, कहानियाँ बड़ी!",
    description:
      "Indian middle-class life, shopping habits, household budgeting and relatable everyday struggles.",
    fullDescription:
      "Middle Class Mirchi celebrates the extraordinary comedy hidden in ordinary life. Shopping discounts, household budgets, family decisions, online purchases and countless everyday situations provide the foundation for a collection of witty observations and relatable Indian humour.",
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
    highlights: [
      "Indian middle-class stories",
      "Shopping and discount humour",
      "Everyday budgeting observations",
      "Desi household experiences",
      "Relatable situations",
      "Signature comedy storytelling",
    ],
    audience: [
      "Observational comedy lovers",
      "Hindi-speaking audiences",
      "Families and friends",
      "Desi entertainment enthusiasts",
    ],
  },
  {
    slug: "log-kya-kahenge",
    title: "Log Kya Kahenge?",
    subtitle: "समाज के सवाल, हमारे पंचलाइन!",
    description:
      "A witty comedy special exploring social expectations, unsolicited advice and the absurdities of everyday society.",
    fullDescription:
      "Log Kya Kahenge? takes a humorous look at social expectations, unsolicited advice and the contradictions that appear in everyday society. Through thoughtful observations and witty punchlines, the show encourages audiences to laugh at familiar social pressures while reflecting on their absurdities.",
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
    highlights: [
      "Social satire",
      "Unsolicited advice comedy",
      "Everyday social expectations",
      "Thoughtful observations",
      "Relatable Indian situations",
      "Original satirical storytelling",
    ],
    audience: [
      "Social satire enthusiasts",
      "Stand-up comedy lovers",
      "Hindi and Hinglish audiences",
      "Fans of observational humour",
    ],
  },
];


// ==================================================
// STATIC PARAMS
// ==================================================

export function generateStaticParams() {
  return shows.map((show) => ({
    slug: show.slug,
  }));
}


// ==================================================
// DYNAMIC SEO METADATA
// ==================================================

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {

  const { slug } = await params;

  const show = shows.find(
    (item) => item.slug === slug
  );

  if (!show) {
    return {
      title: "Show Not Found",
      description:
        "The requested Mic Mein Mirchi comedy show could not be found.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: show.title,

    description: show.description,

    keywords: [
      show.title,
      show.category,
      "Mic Mein Mirchi",
      "Stand-Up Comedy",
      "Hindi Comedy",
      "Desi Comedy",
      "Live Comedy Shows",
    ],

    openGraph: {
      title: `${show.title} | Mic Mein Mirchi`,
      description: show.description,
      type: "website",
    },
  };
}


// ==================================================
// MAIN SHOW DETAILS PAGE
// ==================================================

export default async function ShowDetailsPage({
  params,
}: PageProps) {

  const { slug } = await params;

  const show = shows.find(
    (item) => item.slug === slug
  );

  if (!show) {
    notFound();
  }

  const relatedShows = shows
    .filter((item) => item.slug !== show.slug)
    .slice(0, 3);


  // ==================================================
  // EVENT INFORMATION
  // ==================================================

  const eventDetails = [
    {
      icon: CalendarDays,
      label: "Show Date",
      value: show.date,
    },
    {
      icon: Clock3,
      label: "Show Time",
      value: show.time,
    },
    {
      icon: MapPin,
      label: "City",
      value: show.city,
    },
    {
      icon: Building2,
      label: "Venue",
      value: show.venue,
    },
    {
      icon: Ticket,
      label: "Duration",
      value: show.duration,
    },
    {
      icon: Globe2,
      label: "Language",
      value: show.language,
    },
  ];


  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">


      {/* =============================================
          BREADCRUMB
      ============================================= */}

      <section className="border-b border-white/10">

        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-6 py-6 text-sm lg:px-12">

          <Link
            href="/"
            className="text-neutral-500 transition hover:text-orange-400"
          >

            Home

          </Link>

          <ChevronRight className="h-4 w-4 text-neutral-700" />

          <Link
            href="/shows"
            className="text-neutral-500 transition hover:text-orange-400"
          >

            Shows

          </Link>

          <ChevronRight className="h-4 w-4 text-neutral-700" />

          <span className="font-semibold text-orange-400">

            {show.title}

          </span>

        </div>

      </section>


      {/* =============================================
          SHOW HERO
      ============================================= */}

      <section className="relative isolate overflow-hidden">

        <div
          className={`absolute inset-0 -z-10 bg-gradient-to-br ${show.gradient} opacity-70`}
        />

        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-black/20 to-[#080808]" />

        <div className="absolute -right-40 top-0 -z-10 h-[550px] w-[550px] rounded-full bg-orange-500/15 blur-[160px]" />

        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12">


          {/* BACK BUTTON */}

          <Link
            href="/shows"
            className="mb-12 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-bold text-neutral-300 transition hover:border-orange-500 hover:text-orange-400"
          >

            <ArrowLeft className="h-4 w-4" />

            Back to All Shows

          </Link>


          <div className="grid items-center gap-16 lg:grid-cols-2">


            {/* HERO CONTENT */}

            <div>

              <div className="mb-8 flex flex-wrap gap-3">

                <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-3 text-xs font-black uppercase tracking-widest text-orange-400">

                  <Flame className="h-4 w-4" />

                  {show.status}

                </span>

                <span className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-xs font-bold text-neutral-300">

                  {show.category}

                </span>

              </div>

              <p className="mb-5 text-sm font-black uppercase tracking-[0.3em] text-orange-400">

                Mic Mein Mirchi Presents

              </p>

              <h1 className="bg-gradient-to-br from-white via-white to-orange-400 bg-clip-text text-5xl font-black leading-tight tracking-tight text-transparent sm:text-7xl">

                {show.title}

              </h1>

              <p className="mt-6 text-2xl font-black leading-relaxed text-orange-400">

                {show.subtitle}

              </p>

              <p className="mt-7 max-w-xl text-lg leading-relaxed text-neutral-400">

                {show.description}

              </p>

              <div className="mt-8 flex flex-wrap gap-5 text-sm text-neutral-300">

                <span className="flex items-center gap-2">

                  <Clock3 className="h-5 w-5 text-orange-500" />

                  {show.duration}

                </span>

                <span className="flex items-center gap-2">

                  <Globe2 className="h-5 w-5 text-orange-500" />

                  {show.language}

                </span>

              </div>

              <div className="mt-10 flex flex-wrap gap-4">

                <Link
                  href="/booking"
                  className="inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold text-white transition hover:scale-105"
                >

                  <Ticket className="h-5 w-5" />

                  Booking Enquiry

                </Link>

                <a
                  href="#about-show"
                  className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-8 py-4 font-bold transition hover:border-orange-500"
                >

                  About the Show

                  <ArrowRight className="h-5 w-5 text-orange-400" />

                </a>

              </div>

            </div>


            {/* SHOW ARTWORK */}

            <div
              className={`relative flex aspect-square items-center justify-center overflow-hidden rounded-[3rem] border border-orange-500/20 bg-gradient-to-br ${show.gradient} shadow-2xl`}
            >

              <div className="absolute h-[65%] w-[65%] rounded-full border border-orange-500/20" />

              <div className="absolute h-[80%] w-[80%] rounded-full border border-orange-500/10" />

              <div className="absolute h-[50%] w-[50%] rounded-full bg-orange-500/20 blur-[90px]" />

              <div className="absolute left-6 top-6 rounded-full border border-white/10 bg-black/50 px-5 py-3 text-xs font-black uppercase tracking-widest text-orange-400">

                Original Comedy

              </div>

              <span
                aria-hidden="true"
                className="relative text-[100px] sm:text-[160px]"
              >

                {show.emoji}

              </span>

              <div className="absolute inset-x-6 bottom-8 text-center">

                <Mic2 className="mx-auto mb-4 h-8 w-8 text-orange-400" />

                <p className="text-xl font-black uppercase tracking-[0.25em] text-white">

                  Mic Mein Mirchi

                </p>

                <p className="mt-3 text-xs font-semibold text-orange-400">

                  Sach Bhi, Satire Bhi, Mirchi Bhi!

                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* =============================================
          EVENT DETAILS GRID
      ============================================= */}

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-12">

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">

          {eventDetails.map((detail) => {

            const Icon = detail.icon;

            return (
              <article
                key={detail.label}
                className="rounded-2xl border border-white/10 bg-white/[0.035] p-5 transition hover:border-orange-500/30"
              >

                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10">

                  <Icon className="h-6 w-6 text-orange-400" />

                </div>

                <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">

                  {detail.label}

                </p>

                <p className="mt-3 text-sm font-black leading-relaxed">

                  {detail.value}

                </p>

              </article>
            );
          })}

        </div>

      </section>


      {/* =============================================
          ABOUT SHOW AND BOOKING SIDEBAR
      ============================================= */}

      <section
        id="about-show"
        className="mx-auto grid max-w-7xl scroll-mt-28 gap-12 px-6 py-20 lg:grid-cols-[minmax(0,1fr)_360px] lg:px-12"
      >


        {/* MAIN CONTENT */}

        <div className="min-w-0">


          {/* ABOUT THE SHOW */}

          <div>

            <p className="text-sm font-black uppercase tracking-[0.3em] text-orange-400">

              Behind The Punchlines

            </p>

            <h2 className="mt-5 text-4xl font-black sm:text-5xl">

              About the

              <span className="text-orange-500">

                {" "}Show.

              </span>

            </h2>

            <p className="mt-8 text-lg leading-[1.9] text-neutral-400">

              {show.fullDescription}

            </p>

          </div>


          {/* SHOW HIGHLIGHTS */}

          <div className="mt-16">

            <div className="mb-7 flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10">

                <Sparkles className="h-6 w-6 text-orange-400" />

              </div>

              <h2 className="text-3xl font-black sm:text-4xl">

                Show Highlights

              </h2>

            </div>

            <div className="grid gap-4 sm:grid-cols-2">

              {show.highlights.map((highlight) => (

                <div
                  key={highlight}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5"
                >

                  <CheckCircle2 className="h-6 w-6 shrink-0 text-orange-400" />

                  <p className="text-sm font-semibold text-neutral-300">

                    {highlight}

                  </p>

                </div>

              ))}

            </div>

          </div>


          {/* TARGET AUDIENCE */}

          <div className="mt-16">

            <div className="mb-7 flex items-center gap-4">

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10">

                <Users className="h-6 w-6 text-orange-400" />

              </div>

              <h2 className="text-3xl font-black sm:text-4xl">

                Who Is This For?

              </h2>

            </div>

            <div className="grid gap-4 sm:grid-cols-2">

              {show.audience.map((audience) => (

                <div
                  key={audience}
                  className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5"
                >

                  <Star className="h-5 w-5 shrink-0 text-yellow-400" />

                  <p className="text-sm font-semibold text-neutral-300">

                    {audience}

                  </p>

                </div>

              ))}

            </div>

          </div>


          {/* COMEDY EXPERIENCE */}

          <div className="mt-16 rounded-[2rem] border border-orange-500/20 bg-gradient-to-br from-red-950/40 via-neutral-950 to-black p-8 sm:p-10">

            <Laugh className="mb-6 h-12 w-12 text-orange-400" />

            <h2 className="text-3xl font-black">

              More Than Just Jokes.

            </h2>

            <p className="mt-5 leading-relaxed text-neutral-400">

              Comedy is a way of observing life from
              a different perspective. Mic Mein
              Mirchi turns everyday experiences into
              moments of humour, connection and
              shared entertainment.

            </p>

            <p className="mt-7 text-lg font-black text-orange-400">

              हँसी भी देसी, पंचलाइन भी तीखी!

            </p>

          </div>

        </div>


        {/* =============================================
            BOOKING SIDEBAR
        ============================================= */}

        <aside>

          <div className="space-y-6 lg:sticky lg:top-28">


            {/* BOOKING CARD */}

            <div className="rounded-[2rem] border border-orange-500/20 bg-neutral-950 p-7 shadow-2xl">

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/10">

                <Ticket className="h-7 w-7 text-orange-400" />

              </div>

              <h2 className="text-2xl font-black">

                Show Booking

              </h2>

              <p className="mt-3 text-sm leading-relaxed text-neutral-500">

                Send an enquiry for this comedy show
                or a customized performance.

              </p>

              <div className="my-7 space-y-5 border-y border-white/10 py-6">

                <div className="flex justify-between gap-4 text-sm">

                  <span className="text-neutral-500">
                    Status
                  </span>

                  <span className="text-right font-bold text-orange-400">
                    {show.status}
                  </span>

                </div>

                <div className="flex justify-between gap-4 text-sm">

                  <span className="text-neutral-500">
                    Duration
                  </span>

                  <span className="text-right font-bold">
                    {show.duration}
                  </span>

                </div>

                <div className="flex justify-between gap-4 text-sm">

                  <span className="text-neutral-500">
                    Language
                  </span>

                  <span className="text-right font-bold">
                    {show.language}
                  </span>

                </div>

                <div className="flex justify-between gap-4 text-sm">

                  <span className="text-neutral-500">
                    Pricing
                  </span>

                  <span className="text-right font-bold">
                    To Be Announced
                  </span>

                </div>

              </div>

              <Link
                href="/booking"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 px-5 py-4 font-bold transition hover:brightness-110"
              >

                Send Booking Enquiry

                <ArrowUpRight className="h-5 w-5" />

              </Link>

              <p className="mt-5 text-center text-xs leading-relaxed text-neutral-600">

                An enquiry does not confirm a
                reservation or ticket purchase.

              </p>

            </div>


            {/* IMPORTANT INFORMATION */}

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.025] p-7">

              <div className="mb-5 flex items-center gap-3">

                <Info className="h-6 w-6 text-orange-400" />

                <h3 className="text-lg font-black">

                  Important Information

                </h3>

              </div>

              <div className="space-y-4 text-sm leading-relaxed text-neutral-400">

                <p>
                  • Event dates and venues are
                  subject to official confirmation.
                </p>

                <p>
                  • Ticket prices and availability
                  will be announced separately.
                </p>

                <p>
                  • Show duration may vary depending
                  on the event format.
                </p>

                <p>
                  • Customized performances can
                  be discussed through a booking enquiry.
                </p>

              </div>

            </div>


            {/* CONTACT CARD */}

            <div className="rounded-[2rem] border border-white/10 bg-neutral-950 p-7">

              <MessageCircle className="mb-5 h-9 w-9 text-orange-400" />

              <h3 className="text-xl font-black">

                Have Questions?

              </h3>

              <p className="mt-3 text-sm leading-relaxed text-neutral-500">

                Contact Mic Mein Mirchi for
                information about performances
                and event enquiries.

              </p>

              <Link
                href="/contact"
                className="mt-6 flex items-center justify-between rounded-xl border border-orange-500/30 px-5 py-4 text-sm font-bold text-orange-400 transition hover:bg-orange-500 hover:text-black"
              >

                Contact Us

                <ArrowRight className="h-4 w-4" />

              </Link>

            </div>

          </div>

        </aside>

      </section>


      {/* =============================================
          RELATED SHOWS
      ============================================= */}

      <section className="border-t border-white/10 bg-white/[0.02]">

        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12">

          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">

            <div>

              <p className="text-sm font-black uppercase tracking-[0.3em] text-orange-400">

                Keep Laughing

              </p>

              <h2 className="mt-5 text-4xl font-black sm:text-6xl">

                Related

                <span className="ml-3 text-orange-500">

                  Shows.

                </span>

              </h2>

            </div>

            <Link
              href="/shows"
              className="inline-flex items-center gap-3 rounded-full border border-white/10 px-6 py-3 font-bold transition hover:border-orange-500 hover:text-orange-400"
            >

              All Shows

              <ArrowRight className="h-4 w-4" />

            </Link>

          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {relatedShows.map((relatedShow) => (

              <Link
                key={relatedShow.slug}
                href={`/shows/${relatedShow.slug}`}
                className="group overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-950 transition duration-500 hover:-translate-y-2 hover:border-orange-500/40"
              >

                <div
                  className={`relative flex aspect-video items-center justify-center overflow-hidden bg-gradient-to-br ${relatedShow.gradient}`}
                >

                  <div className="absolute h-40 w-40 rounded-full border border-orange-500/15" />

                  <div className="absolute h-56 w-56 rounded-full border border-orange-500/10" />

                  <span
                    aria-hidden="true"
                    className="relative text-8xl transition duration-500 group-hover:scale-125"
                  >

                    {relatedShow.emoji}

                  </span>

                  <span className="absolute left-4 top-4 rounded-full bg-black/60 px-4 py-2 text-xs font-bold text-orange-400">

                    {relatedShow.status}

                  </span>

                </div>

                <div className="p-7">

                  <p className="text-xs font-black uppercase tracking-widest text-orange-400">

                    {relatedShow.category}

                  </p>

                  <h3 className="mt-4 text-2xl font-black transition group-hover:text-orange-400">

                    {relatedShow.title}

                  </h3>

                  <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-neutral-500">

                    {relatedShow.description}

                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-6">

                    <span className="flex items-center gap-2 text-sm text-neutral-400">

                      <Clock3 className="h-4 w-4 text-orange-400" />

                      {relatedShow.duration}

                    </span>

                    <ArrowUpRight className="h-6 w-6 text-orange-400 transition group-hover:-translate-y-1 group-hover:translate-x-1" />

                  </div>

                </div>

              </Link>

            ))}

          </div>

        </div>

      </section>


      {/* =============================================
          FINAL CTA
      ============================================= */}

      <section className="relative overflow-hidden border-t border-white/10 bg-gradient-to-br from-red-950/40 via-black to-orange-950/20 px-6 py-24">

        <div className="absolute -left-20 top-0 h-80 w-80 rounded-full bg-red-600/15 blur-[130px]" />

        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-orange-600/15 blur-[130px]" />

        <div className="relative mx-auto max-w-4xl text-center">

          <Mic2
            className="mx-auto mb-8 h-16 w-16 text-orange-400"
            strokeWidth={1.5}
          />

          <h2 className="text-4xl font-black leading-tight sm:text-6xl">

            Life Is Serious.

            <span className="block bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent">

              Comedy Shouldn&apos;t Be.

            </span>

          </h2>

          <p className="mt-7 text-lg leading-relaxed text-neutral-400">

            Celebrate everyday stories, unforgettable
            punchlines and the lighter side of life
            with Mic Mein Mirchi.

          </p>

          <Link
            href="/shows"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold transition hover:scale-105"
          >

            Explore More Comedy Shows

            <ArrowRight className="h-5 w-5" />

          </Link>

          <p className="mt-10 font-bold tracking-wide text-orange-400">

            Sach Bhi, Satire Bhi, Mirchi Bhi!

          </p>

        </div>

      </section>

    </main>
  );
}
