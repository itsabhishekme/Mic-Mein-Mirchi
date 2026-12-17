
import Link from "next/link";

import {
  Mic2,
  ArrowUpRight,
  ArrowRight,
  Flame,
  Video,
  Clapperboard,
  CalendarDays,
  Camera,
  BookOpen,
  Users,
  Mail,
  MessageCircle,
  Heart,
  ShieldCheck,
  Sparkles,
  Laugh,
  Ticket,
  ChevronRight,
} from "lucide-react";

import {
  FaYoutube,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";

// ==========================================
// BRAND CONFIGURATION
// ==========================================

const brand = {
  name: "Mic Mein Mirchi",
  creator: "Abhishek Shrivastava",
  tagline: "Sach Bhi, Satire Bhi, Mirchi Bhi!",
};

// ==========================================
// QUICK LINKS
// ==========================================

const quickLinks = [
  { title: "Home", href: "/" },
  { title: "About Us", href: "/about" },
  { title: "Stand-Up Comedy", href: "/stand-up" },
  { title: "Comedy Videos", href: "/videos" },
  { title: "Reels & Shorts", href: "/reels" },
  { title: "Upcoming Shows", href: "/shows" },
  { title: "Comedy Specials", href: "/specials" },
  { title: "Contact Us", href: "/contact" },
];

// ==========================================
// EXPLORE ITEMS
// ==========================================

const exploreItems = [
  {
    title: "Comedy Videos",
    description: "Your daily dose of laughter",
    href: "/videos",
    icon: Video,
  },
  {
    title: "Reels & Shorts",
    description: "Small clips, big laughs",
    href: "/reels",
    icon: Clapperboard,
  },
  {
    title: "Live Comedy Shows",
    description: "Experience comedy live",
    href: "/shows",
    icon: CalendarDays,
  },
  {
    title: "Comedy Specials",
    description: "Entertainment with extra mirchi",
    href: "/specials",
    icon: Flame,
  },
];

// ==========================================
// DISCOVER LINKS
// ==========================================

const discoverLinks = [
  {
    title: "Photo Gallery",
    href: "/gallery",
    icon: Camera,
  },
  {
    title: "Comedy Blog",
    href: "/blog",
    icon: BookOpen,
  },
  {
    title: "Behind the Scenes",
    href: "/behind-the-scenes",
    icon: Clapperboard,
  },
  {
    title: "Our Community",
    href: "/community",
    icon: Users,
  },
  {
    title: "Book a Show",
    href: "/booking",
    icon: Ticket,
  },
  {
    title: "Get in Touch",
    href: "/contact",
    icon: Mail,
  },
];

// ==========================================
// SOCIAL MEDIA CONFIGURATION
// ==========================================

const socialLinks = [
  {
    name: "YouTube",
    href: process.env.NEXT_PUBLIC_YOUTUBE_URL,
    icon: FaYoutube,
    style:
      "hover:border-red-500 hover:bg-red-600 hover:shadow-red-600/30",
  },
  {
    name: "Facebook",
    href: process.env.NEXT_PUBLIC_FACEBOOK_URL,
    icon: FaFacebookF,
    style:
      "hover:border-blue-500 hover:bg-blue-600 hover:shadow-blue-600/30",
  },
  {
    name: "Instagram",
    href: process.env.NEXT_PUBLIC_INSTAGRAM_URL,
    icon: FaInstagram,
    style:
      "hover:border-pink-500 hover:bg-pink-600 hover:shadow-pink-600/30",
  },
];

// ==========================================
// FOOTER COMPONENT
// ==========================================

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const activeSocialLinks = socialLinks.filter(
    (social) => social.href?.startsWith("https://"),
  );

  return (
    <footer className="relative isolate overflow-hidden border-t border-red-500/20 bg-[#080808] text-white">

      {/* BACKGROUND DECORATION */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -left-48 top-0 h-96 w-96 rounded-full bg-red-600/10 blur-[140px]" />

        <div className="absolute -right-48 bottom-0 h-96 w-96 rounded-full bg-orange-600/10 blur-[140px]" />

        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-500/5 blur-[160px]" />

        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] bg-[size:30px_30px]" />
      </div>

      {/* TOP GRADIENT LINE */}

      <div className="h-[3px] w-full bg-gradient-to-r from-transparent via-red-600 to-transparent" />

      {/* ===================================== */}
      {/* TOP CTA SECTION */}
      {/* ===================================== */}

      <section className="mx-auto max-w-[1500px] px-5 pt-12 sm:px-8 lg:px-16 lg:pt-20">

        <div className="relative overflow-hidden rounded-[2rem] border border-red-500/20 bg-gradient-to-br from-red-950/60 via-[#151010] to-orange-950/30 p-8 sm:p-12 lg:p-16">

          <div
            aria-hidden="true"
            className="absolute -right-12 -top-12 h-64 w-64 rounded-full bg-red-600/20 blur-[100px]"
          />

          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-orange-500/10 blur-[80px]"
          />

          <div className="relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">

            <div className="max-w-3xl">

              {/* BADGE */}

              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-orange-400">

                <Flame size={15} />

                Entertainment With Mirchi

              </div>

              <h2 className="text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">

                Life Is Serious.

                <span className="mt-2 block bg-gradient-to-r from-red-500 via-orange-400 to-yellow-400 bg-clip-text text-transparent">

                  Comedy Mein Mirchi Hai!

                </span>

              </h2>

              <p className="mt-5 max-w-2xl text-sm leading-7 text-neutral-400 sm:text-base">

                From everyday struggles to unexpected punchlines,
                discover a world where relatable stories meet
                fearless humour, desi comedy and social satire.

              </p>

            </div>

            {/* CTA BUTTONS */}

            <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row lg:flex-col">

              <Link
                href="/videos"
                className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold text-white shadow-lg shadow-red-600/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-red-600/40"
              >

                <Video size={20} />

                Watch Comedy

                <ArrowUpRight
                  size={18}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />

              </Link>

              <Link
                href="/booking"
                className="inline-flex items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-8 py-4 font-bold text-white transition-all duration-300 hover:border-orange-500/50 hover:bg-orange-500/10"
              >

                <Ticket size={20} />

                Book a Show

              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* ===================================== */}
      {/* MAIN FOOTER CONTENT */}
      {/* ===================================== */}

      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-12 px-5 py-16 sm:grid-cols-2 sm:px-8 lg:px-16 xl:grid-cols-[1.4fr_0.8fr_1.2fr_1fr]">

        {/* ===================================== */}
        {/* BRAND INFORMATION */}
        {/* ===================================== */}

        <div>

          <Link
            href="/"
            aria-label="Mic Mein Mirchi Home"
            className="group inline-flex items-center gap-4"
          >

            {/* LOGO WITHOUT IMAGE */}

            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-[1.6rem] border border-orange-400/30 bg-gradient-to-br from-red-600 via-red-700 to-orange-600 shadow-xl shadow-red-600/20 transition-transform duration-500 group-hover:rotate-6">

              <Mic2
                size={38}
                strokeWidth={2.2}
                className="text-white"
              />

              <div className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#080808] bg-yellow-400">

                <Flame
                  size={17}
                  className="fill-red-600 text-red-600"
                />

              </div>

            </div>

            {/* BRAND NAME */}

            <div>

              <h2 className="text-2xl font-black leading-none tracking-tight sm:text-3xl">

                Mic Mein

              </h2>

              <span className="mt-1 block bg-gradient-to-r from-red-500 to-orange-400 bg-clip-text text-4xl font-black italic text-transparent">

                Mirchi

              </span>

              <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.25em] text-yellow-400">

                Stand-Up Comedy

              </p>

            </div>

          </Link>

          <p className="mt-7 text-sm leading-8 text-neutral-400">

            Mic Mein Mirchi is an independent comedy and
            entertainment platform celebrating stand-up comedy,
            observational humour, relatable Indian stories,
            witty punchlines and meaningful social satire.

          </p>

          {/* TAGLINE */}

          <div className="mt-6 rounded-2xl border border-orange-500/15 bg-orange-500/5 p-5">

            <div className="flex items-start gap-3">

              <Sparkles
                size={21}
                className="mt-1 shrink-0 text-yellow-400"
              />

              <div>

                <p className="text-sm font-bold leading-6 text-orange-400">

                  {brand.tagline}

                </p>

                <p className="mt-2 text-xs leading-6 text-neutral-500">

                  Turning everyday life into laughter,
                  one punchline at a time.

                </p>

              </div>

            </div>

          </div>

          {/* CREATOR */}

          <div className="mt-7">

            <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">

              Created By

            </p>

            <h3 className="mt-2 text-lg font-bold text-white">

              {brand.creator}

            </h3>

            <p className="mt-1 text-sm text-neutral-400">

              Creator | Storyteller | Comedy

            </p>

          </div>

          {/* SOCIAL MEDIA */}

          {activeSocialLinks.length > 0 && (

            <div className="mt-8">

              <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-neutral-400">

                Follow The Mirchi

              </h3>

              <div className="flex flex-wrap items-center gap-3">

                {activeSocialLinks.map((social) => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow Mic Mein Mirchi on ${social.name}`}
                      title={social.name}
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${social.style}`}
                    >

                      <Icon size={20} />

                    </a>
                  );
                })}

              </div>

            </div>

          )}

        </div>

        {/* ===================================== */}
        {/* QUICK LINKS */}
        {/* ===================================== */}

        <nav aria-label="Footer quick links">

          <h3 className="text-2xl font-black">

            Quick Links

          </h3>

          <div className="mb-8 mt-3 h-1 w-12 rounded-full bg-gradient-to-r from-red-600 to-orange-400" />

          <ul className="space-y-5">

            {quickLinks.map((link) => (

              <li key={link.href}>

                <Link
                  href={link.href}
                  className="group flex items-center gap-3 text-sm font-medium text-neutral-400 transition-colors duration-300 hover:text-orange-400"
                >

                  <ChevronRight
                    size={15}
                    className="text-red-500 transition-transform duration-300 group-hover:translate-x-1"
                  />

                  {link.title}

                </Link>

              </li>

            ))}

          </ul>

        </nav>

        {/* ===================================== */}
        {/* EXPLORE */}
        {/* ===================================== */}

        <nav aria-label="Explore comedy content">

          <h3 className="text-2xl font-black">

            Explore

          </h3>

          <div className="mb-8 mt-3 h-1 w-12 rounded-full bg-gradient-to-r from-red-600 to-orange-400" />

          <div className="space-y-4">

            {exploreItems.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-red-500/30 hover:bg-red-500/5"
                >

                  {/* ICON */}

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-red-500/15 bg-gradient-to-br from-red-500/20 to-orange-500/10">

                    <Icon
                      size={23}
                      className="text-orange-400 transition-transform duration-300 group-hover:scale-110"
                    />

                  </div>

                  {/* CONTENT */}

                  <div className="min-w-0 flex-1">

                    <h4 className="text-sm font-bold text-white transition-colors group-hover:text-orange-400">

                      {item.title}

                    </h4>

                    <p className="mt-1 text-xs leading-5 text-neutral-500">

                      {item.description}

                    </p>

                  </div>

                  <ArrowUpRight
                    size={15}
                    className="shrink-0 text-neutral-600 transition-colors group-hover:text-orange-400"
                  />

                </Link>
              );
            })}

          </div>

        </nav>

        {/* ===================================== */}
        {/* DISCOVER MORE */}
        {/* ===================================== */}

        <div>

          <h3 className="text-2xl font-black">

            Discover More

          </h3>

          <div className="mb-8 mt-3 h-1 w-12 rounded-full bg-gradient-to-r from-red-600 to-orange-400" />

          <nav aria-label="Discover more">

            <ul className="space-y-5">

              {discoverLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.href}>

                    <Link
                      href={item.href}
                      className="group flex items-center gap-3 text-sm text-neutral-400 transition-colors duration-300 hover:text-orange-400"
                    >

                      <Icon
                        size={18}
                        className="shrink-0 text-orange-500 transition-transform group-hover:scale-110"
                      />

                      {item.title}

                    </Link>

                  </li>
                );
              })}

            </ul>

          </nav>

          {/* CONTACT WIDGET */}

          <div className="mt-8 rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-5">

            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10">

              <MessageCircle
                size={24}
                className="text-orange-400"
              />

            </div>

            <h4 className="font-bold text-white">

              Let&apos;s Connect!

            </h4>

            <p className="mt-2 text-xs leading-6 text-neutral-400">

              For collaborations, comedy events,
              creative projects and general enquiries.

            </p>

            <Link
              href="/contact"
              className="group mt-4 inline-flex items-center gap-2 text-sm font-bold text-orange-400 transition-colors hover:text-yellow-400"
            >

              Get in Touch

              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />

            </Link>

          </div>

        </div>

      </div>

      {/* ===================================== */}
      {/* BRAND VALUES */}
      {/* ===================================== */}

      <section className="border-y border-white/5 bg-white/[0.02]">

        <div className="mx-auto grid max-w-[1500px] grid-cols-2 gap-6 px-5 py-8 sm:px-8 lg:grid-cols-4 lg:px-16">

          {[
            {
              icon: Laugh,
              title: "Unlimited Laughter",
              text: "Comedy with personality",
            },
            {
              icon: Flame,
              title: "Pure Desi Mirchi",
              text: "Original Indian humour",
            },
            {
              icon: Mic2,
              title: "Creative Expression",
              text: "Stories worth sharing",
            },
            {
              icon: Heart,
              title: "Made for Everyone",
              text: "Connecting through comedy",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex flex-col items-center gap-3 text-center sm:flex-row sm:text-left"
              >

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-orange-500/10 bg-orange-500/10">

                  <Icon
                    size={23}
                    className="text-orange-400"
                  />

                </div>

                <div>

                  <h4 className="text-sm font-bold text-white">

                    {item.title}

                  </h4>

                  <p className="mt-1 text-xs text-neutral-500">

                    {item.text}

                  </p>

                </div>

              </div>
            );
          })}

        </div>

      </section>

      {/* ===================================== */}
      {/* COPYRIGHT AND LEGAL LINKS */}
      {/* ===================================== */}

      <div className="mx-auto max-w-[1500px] px-5 py-8 sm:px-8 lg:px-16">

        <div className="flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">

          {/* COPYRIGHT */}

          <div>

            <p className="text-sm leading-6 text-neutral-500">

              © {currentYear}{" "}

              <Link
                href="/"
                className="font-bold text-orange-400 hover:text-yellow-400"
              >

                {brand.name}

              </Link>

              . All Rights Reserved.

            </p>

            <p className="mt-2 flex flex-wrap items-center justify-center gap-2 text-xs text-neutral-600 lg:justify-start">

              Created with

              <Heart
                size={12}
                className="fill-red-500 text-red-500"
              />

              laughter, creativity and a little mirchi in India.

            </p>

          </div>

          {/* LEGAL LINKS */}

          <nav
            aria-label="Legal navigation"
            className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3"
          >

            <Link
              href="/privacy-policy"
              className="flex items-center gap-2 text-xs text-neutral-500 transition-colors hover:text-orange-400"
            >

              <ShieldCheck size={15} />

              Privacy Policy

            </Link>

            <span
              aria-hidden="true"
              className="hidden h-1 w-1 rounded-full bg-neutral-600 sm:block"
            />

            <Link
              href="/terms-and-conditions"
              className="text-xs text-neutral-500 transition-colors hover:text-orange-400"
            >

              Terms & Conditions

            </Link>

            <span
              aria-hidden="true"
              className="hidden h-1 w-1 rounded-full bg-neutral-600 sm:block"
            />

            <Link
              href="/contact"
              className="text-xs text-neutral-500 transition-colors hover:text-orange-400"
            >

              Contact

            </Link>

          </nav>

          {/* BOTTOM BRAND */}

          <div className="flex items-center gap-2">

            <Flame
              size={18}
              className="text-red-500"
            />

            <span className="text-sm font-black italic text-orange-400">

              Keep Laughing!

            </span>

          </div>

        </div>

      </div>

      {/* BOTTOM GRADIENT LINE */}

      <div className="h-1 w-full bg-gradient-to-r from-red-700 via-orange-500 to-yellow-500" />

    </footer>
  );
}
