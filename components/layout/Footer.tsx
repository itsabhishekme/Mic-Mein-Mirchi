
import Link from "next/link";

import {
  ArrowUp,
  ArrowUpRight,
  ArrowRight,
  Mic2,
  Flame,
  Clapperboard,
  Film,
  Video,
  House,
  Users,
  CalendarDays,
  Images,
  BookOpen,
  Mail,
  ShieldCheck,
  FileText,
  Sparkles,
  Laugh,
  BriefcaseBusiness,
  Heart,
  Coffee,
  Camera,
  Ticket,
  CircleHelp,
  Code2,
} from "lucide-react";


// ==================================================
// WEBSITE CONFIGURATION
// ==================================================

const siteConfig = {
  name: "Mic Mein Mirchi",
  creator: "Abhishek Shrivastava",
  tagline: "Sach Bhi, Satire Bhi, Mirchi Bhi!",
  copyrightYear: 2026,
  description:
    "Turning everyday life into laughter through stand-up comedy, desi humour, relatable stories and fearless satire.",
};


// ==================================================
// QUICK LINKS
// ==================================================

const quickLinks = [
  {
    title: "Home",
    href: "/",
    icon: House,
  },
  {
    title: "About Us",
    href: "/about",
    icon: Users,
  },
  {
    title: "Stand-Up Comedy",
    href: "/stand-up",
    icon: Mic2,
  },
  {
    title: "Comedy Videos",
    href: "/videos",
    icon: Video,
  },
  {
    title: "Reels & Shorts",
    href: "/reels",
    icon: Clapperboard,
  },
  {
    title: "Live Shows",
    href: "/shows",
    icon: CalendarDays,
  },
  {
    title: "Comedy Specials",
    href: "/specials",
    icon: Film,
  },
];


// ==================================================
// EXPLORE LINKS
// ==================================================

const exploreLinks = [
  {
    title: "Gallery",
    href: "/gallery",
    icon: Images,
  },
  {
    title: "Comedy Blog",
    href: "/blog",
    icon: BookOpen,
  },
  {
    title: "Behind the Scenes",
    href: "/behind-the-scenes",
    icon: Camera,
  },
  {
    title: "Community",
    href: "/community",
    icon: Users,
  },
  {
    title: "Book a Show",
    href: "/booking",
    icon: Ticket,
  },
  {
    title: "Contact Us",
    href: "/contact",
    icon: Mail,
  },
];


// ==================================================
// COMEDY CATEGORIES
// ==================================================

const comedyCategories = [
  {
    title: "Desi Comedy",
    icon: Flame,
  },
  {
    title: "Family Comedy",
    icon: Users,
  },
  {
    title: "Office Comedy",
    icon: BriefcaseBusiness,
  },
  {
    title: "Relationship Comedy",
    icon: Heart,
  },
  {
    title: "Daily Life Humour",
    icon: Coffee,
  },
  {
    title: "Social Satire",
    icon: Laugh,
  },
];


// ==================================================
// LEGAL LINKS
// ==================================================

const legalLinks = [
  {
    title: "Privacy Policy",
    href: "/privacy-policy",
    icon: ShieldCheck,
  },
  {
    title: "Terms & Conditions",
    href: "/terms-and-conditions",
    icon: FileText,
  },
  {
    title: "Contact",
    href: "/contact",
    icon: CircleHelp,
  },
];


// ==================================================
// MAIN FOOTER COMPONENT
// ==================================================

export default function Footer() {
  // Static year prevents the Next.js
  // blocking-prerender-current-time error.

  const currentYear = siteConfig.copyrightYear;

  return (
    <footer className="relative isolate overflow-hidden border-t border-white/10 bg-[#080808] text-white">


      {/* =============================================
          BACKGROUND DECORATIONS
      ============================================= */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >

        {/* RED GLOW */}

        <div className="absolute -left-48 top-0 h-[500px] w-[500px] rounded-full bg-red-700/10 blur-[150px]" />


        {/* ORANGE GLOW */}

        <div className="absolute -right-48 bottom-0 h-[500px] w-[500px] rounded-full bg-orange-600/10 blur-[150px]" />


        {/* BACKGROUND GRID */}

        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />


        {/* TOP GRADIENT LINE */}

        <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

      </div>


      {/* =============================================
          TOP CALL TO ACTION
      ============================================= */}

      <section className="mx-auto max-w-7xl px-6 pt-16 lg:px-12">

        <div className="relative overflow-hidden rounded-[2.5rem] border border-orange-500/20 bg-gradient-to-br from-red-950/50 via-neutral-950 to-orange-950/30 p-8 sm:p-12 lg:p-16">


          {/* CTA BACKGROUND EFFECTS */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-orange-500/15 blur-[100px]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-red-600/15 blur-[100px]"
          />


          {/* DECORATIVE MICROPHONE */}

          <Mic2
            aria-hidden="true"
            strokeWidth={0.8}
            className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 rotate-12 text-orange-500/[0.06]"
          />


          <div className="relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">


            {/* CTA CONTENT */}

            <div className="max-w-3xl">

              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2">

                <Flame className="h-4 w-4 text-orange-500" />

                <span className="text-xs font-black uppercase tracking-[0.2em] text-orange-400">

                  The Comedy Experience

                </span>

              </div>

              <h2 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">

                Life Is Serious.

                <span className="block bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent">

                  We Are Not!

                </span>

              </h2>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">

                ज़िंदगी ने दिए Problems, हमने बना दिए Punchlines!
                Discover comedy, laughter and a little extra mirchi
                in every ordinary moment.

              </p>

            </div>


            {/* CTA BUTTONS */}

            <div className="flex w-full shrink-0 flex-col gap-4 sm:w-auto sm:flex-row lg:flex-col">

              <Link
                href="/videos"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold text-white shadow-xl shadow-red-500/10 transition duration-300 hover:scale-105 hover:shadow-orange-500/20"
              >

                <Clapperboard className="h-5 w-5" />

                Watch Comedy

                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />

              </Link>

              <Link
                href="/reels"
                className="group inline-flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white/5 px-8 py-4 font-bold transition duration-300 hover:border-orange-500/40 hover:bg-orange-500/10"
              >

                <Video className="h-5 w-5 text-orange-400" />

                Explore Reels

                <ArrowUpRight className="h-5 w-5 text-orange-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />

              </Link>

            </div>

          </div>

        </div>

      </section>


      {/* =============================================
          MAIN FOOTER CONTENT
      ============================================= */}

      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-12">

        <div className="grid grid-cols-1 gap-14 sm:grid-cols-2 xl:grid-cols-[1.5fr_1fr_1fr_1fr]">


          {/* =========================================
              BRAND INFORMATION
          ========================================= */}

          <div>

            <Link
              href="/"
              aria-label="Mic Mein Mirchi Home"
              className="group inline-flex items-center gap-4"
            >


              {/* BRAND ICON */}

              <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-[1.4rem] border border-orange-500/30 bg-gradient-to-br from-red-600/30 via-orange-500/10 to-black shadow-lg shadow-orange-500/10 transition duration-500 group-hover:rotate-6 group-hover:scale-105">

                <Mic2
                  strokeWidth={1.6}
                  className="h-9 w-9 text-orange-400"
                />

                <span
                  aria-hidden="true"
                  className="absolute -right-2 -top-2 text-2xl"
                >
                  🌶️
                </span>

              </div>


              {/* BRAND NAME */}

              <div>

                <p className="text-lg font-black uppercase tracking-wider text-white">

                  Mic Mein

                </p>

                <p className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-3xl font-black uppercase leading-none tracking-tight text-transparent">

                  Mirchi

                </p>

              </div>

            </Link>


            {/* BRAND DESCRIPTION */}

            <p className="mt-8 max-w-sm text-sm leading-8 text-neutral-400">

              {siteConfig.description}

            </p>


            {/* TAGLINE */}

            <div className="mt-6 rounded-2xl border border-orange-500/15 bg-orange-500/[0.04] p-5">

              <div className="flex items-center gap-3">

                <Flame className="h-5 w-5 shrink-0 text-orange-500" />

                <p className="text-sm font-black leading-relaxed text-orange-400">

                  {siteConfig.tagline}

                </p>

              </div>

            </div>


            {/* CREATOR INFORMATION */}

            <div className="mt-8">

              <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">

                Created By

              </p>

              <p className="mt-2 text-lg font-black text-white">

                {siteConfig.creator}

              </p>

              <p className="mt-1 text-sm text-neutral-500">

                Creator & Storyteller

              </p>

            </div>

          </div>


          {/* =========================================
              QUICK LINKS
          ========================================= */}

          <div>

            <div className="mb-8">

              <h3 className="text-xl font-black">

                Quick Links

              </h3>

              <div className="mt-3 h-1 w-10 rounded-full bg-gradient-to-r from-red-600 to-orange-500" />

            </div>

            <nav aria-label="Footer quick links">

              <ul className="space-y-5">

                {quickLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <li key={item.href}>

                      <Link
                        href={item.href}
                        className="group flex items-center gap-3 text-sm font-medium text-neutral-400 transition duration-300 hover:translate-x-1 hover:text-orange-400"
                      >

                        <Icon
                          aria-hidden="true"
                          className="h-[18px] w-[18px] shrink-0 text-neutral-600 transition group-hover:text-orange-500"
                        />

                        <span>
                          {item.title}
                        </span>

                        <ArrowUpRight
                          aria-hidden="true"
                          className="ml-auto h-4 w-4 shrink-0 opacity-0 transition group-hover:opacity-100"
                        />

                      </Link>

                    </li>
                  );
                })}

              </ul>

            </nav>

          </div>


          {/* =========================================
              EXPLORE SECTION
          ========================================= */}

          <div>

            <div className="mb-8">

              <h3 className="text-xl font-black">

                Explore

              </h3>

              <div className="mt-3 h-1 w-10 rounded-full bg-gradient-to-r from-red-600 to-orange-500" />

            </div>

            <nav aria-label="Explore Mic Mein Mirchi">

              <ul className="space-y-5">

                {exploreLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <li key={item.href}>

                      <Link
                        href={item.href}
                        className="group flex items-center gap-3 text-sm font-medium text-neutral-400 transition duration-300 hover:translate-x-1 hover:text-orange-400"
                      >

                        <Icon
                          aria-hidden="true"
                          className="h-[18px] w-[18px] shrink-0 text-neutral-600 transition group-hover:text-orange-500"
                        />

                        <span>
                          {item.title}
                        </span>

                        <ArrowUpRight
                          aria-hidden="true"
                          className="ml-auto h-4 w-4 shrink-0 opacity-0 transition group-hover:opacity-100"
                        />

                      </Link>

                    </li>
                  );
                })}

              </ul>

            </nav>

          </div>


          {/* =========================================
              COMEDY CATEGORIES
          ========================================= */}

          <div>

            <div className="mb-8">

              <h3 className="text-xl font-black">

                Comedy Categories

              </h3>

              <div className="mt-3 h-1 w-10 rounded-full bg-gradient-to-r from-red-600 to-orange-500" />

            </div>

            <ul className="space-y-3">

              {comedyCategories.map((item) => {
                const Icon = item.icon;

                return (
                  <li
                    key={item.title}
                    className="group flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] px-4 py-3 transition duration-300 hover:border-orange-500/20 hover:bg-orange-500/5"
                  >

                    <Icon
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-orange-500"
                    />

                    <span className="text-xs font-semibold text-neutral-400 transition group-hover:text-orange-400">

                      {item.title}

                    </span>

                  </li>
                );
              })}

            </ul>

          </div>

        </div>

      </div>


      {/* =============================================
          BRAND FEATURES STRIP
      ============================================= */}

      <section className="border-y border-white/[0.06] bg-white/[0.015]">

        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 lg:grid-cols-4 lg:px-12">

          {[
            {
              icon: Mic2,
              title: "Stand-Up Comedy",
              description: "Stories With Punchlines",
            },
            {
              icon: Flame,
              title: "Desi Humour",
              description: "Extra Mirchi",
            },
            {
              icon: Laugh,
              title: "Relatable Comedy",
              description: "Everyday Entertainment",
            },
            {
              icon: Sparkles,
              title: "Creative Satire",
              description: "Humour With Meaning",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left"
              >

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-orange-500/15 bg-orange-500/[0.07]">

                  <Icon className="h-6 w-6 text-orange-500" />

                </div>

                <div>

                  <h4 className="text-sm font-black text-white">

                    {item.title}

                  </h4>

                  <p className="mt-1 text-xs text-neutral-500">

                    {item.description}

                  </p>

                </div>

              </div>
            );
          })}

        </div>

      </section>


      {/* =============================================
          FOOTER PUNCHLINE
      ============================================= */}

      <section className="mx-auto max-w-7xl px-6 py-16 text-center lg:px-12">

        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10">

          <Laugh
            strokeWidth={1.5}
            className="h-8 w-8 text-orange-400"
          />

        </div>

        <p className="text-xs font-black uppercase tracking-[0.3em] text-orange-400">

          A Little More Mirchi

        </p>

        <blockquote className="mx-auto mt-5 max-w-4xl text-2xl font-black leading-relaxed sm:text-3xl lg:text-4xl">

          “हँसी भी देसी,

          <span className="ml-2 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent">

            पंचलाइन भी तीखी!”

          </span>

        </blockquote>

        <p className="mt-5 text-sm leading-relaxed text-neutral-500">

          Because life deserves a little less stress
          and a lot more laughter.

        </p>

      </section>


      {/* =============================================
          COPYRIGHT AND LEGAL SECTION
      ============================================= */}

      <div className="border-t border-white/10">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 py-8 lg:flex-row lg:px-12">


          {/* COPYRIGHT */}

          <div className="text-center lg:text-left">

            <p className="text-sm font-medium text-neutral-500">

              © {currentYear}{" "}

              <Link
                href="/"
                className="font-bold text-orange-400 transition hover:text-orange-300"
              >

                {siteConfig.name}

              </Link>

              . All Rights Reserved.

            </p>

            <p className="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs text-neutral-600 lg:justify-start">

              <Code2 className="h-4 w-4 text-orange-500" />

              Designed with Creativity & Passion

              <span aria-hidden="true" className="text-orange-500">
                •
              </span>

              Made in India 🇮🇳

            </p>

          </div>


          {/* LEGAL LINKS */}

          <nav
            aria-label="Legal information"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-4"
          >

            {legalLinks.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center gap-2 text-xs font-medium text-neutral-500 transition hover:text-orange-400"
                >

                  <Icon
                    aria-hidden="true"
                    className="h-4 w-4 transition group-hover:text-orange-500"
                  />

                  {item.title}

                </Link>
              );
            })}

          </nav>


          {/* BACK TO TOP */}

          <Link
            href="#top"
            aria-label="Back to top of page"
            className="group inline-flex shrink-0 items-center gap-3 rounded-full border border-orange-500/20 bg-orange-500/[0.05] px-5 py-3 text-xs font-bold text-orange-400 transition duration-300 hover:border-orange-500 hover:bg-orange-500 hover:text-black"
          >

            Back to Top

            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-1" />

          </Link>

        </div>

      </div>


      {/* =============================================
          BOTTOM GRADIENT LINE
      ============================================= */}

      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-red-700 via-orange-500 to-yellow-400"
      />


      {/* =============================================
          FINAL BRAND SIGNATURE
      ============================================= */}

      <div className="bg-black px-6 py-4 text-center">

        <p className="text-[10px] font-black uppercase tracking-[0.35em] text-neutral-600">

          Mic Mein Mirchi — The Art of Laughter

        </p>

      </div>

    </footer>
  );
}
