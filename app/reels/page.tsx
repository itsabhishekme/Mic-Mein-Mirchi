
"use client";

import { useEffect, useMemo, useState } from "react";

import {
  ArrowDown,
  ArrowUpRight,
  Clapperboard,
  Clock3,
  Film,
  Flame,
  Mic2,
  Play,
  Search,
  Smile,
  Sparkles,
  Video,
  X,
} from "lucide-react";

import { AnimatePresence, motion } from "motion/react";


// ==================================================
// TYPES
// ==================================================

type Reel = {
  id: number;
  title: string;
  description: string;
  category: string;
  duration: string;
  emoji: string;
  gradient: string;
  video: string;
  featured?: boolean;
};


// ==================================================
// CATEGORIES
// ==================================================

const categories = [
  "All Reels",
  "Desi Comedy",
  "Family",
  "Office",
  "Relationships",
  "Daily Life",
  "Social Satire",
];


// ==================================================
// REELS DATA
// ==================================================

const reels: Reel[] = [
  {
    id: 1,
    title: "ऑफिस मीटिंग का असली सच",
    description:
      "काम कम, मीटिंग ज़्यादा और समझ किसी को कुछ नहीं आता!",
    category: "Office",
    duration: "0:60",
    emoji: "💼",
    gradient: "from-red-950 via-neutral-900 to-black",
    video: "/videos/reels/office-meeting.mp4",
    featured: true,
  },
  {
    id: 2,
    title: "भारतीय रिश्तेदार",
    description:
      "रिश्तेदारों के सवाल और हमारी ज़िंदगी की परेशानियाँ।",
    category: "Family",
    duration: "0:45",
    emoji: "😂",
    gradient: "from-orange-950 via-neutral-900 to-black",
    video: "/videos/reels/indian-relatives.mp4",
  },
  {
    id: 3,
    title: "ऑनलाइन शॉपिंग का धोखा",
    description:
      "बचत करने गए थे, पूरा बजट खर्च करके वापस आए!",
    category: "Daily Life",
    duration: "0:30",
    emoji: "🛒",
    gradient: "from-yellow-950 via-neutral-900 to-black",
    video: "/videos/reels/online-shopping.mp4",
  },
  {
    id: 4,
    title: "देसी प्यार की कहानी",
    description:
      "जब प्यार में रोमांस से ज़्यादा कॉमेडी होने लगे।",
    category: "Relationships",
    duration: "1:00",
    emoji: "💝",
    gradient: "from-pink-950 via-neutral-900 to-black",
    video: "/videos/reels/desi-love.mp4",
  },
  {
    id: 5,
    title: "मम्मी का लॉजिक",
    description:
      "भारतीय मम्मियों के लॉजिक का कोई मुकाबला नहीं है!",
    category: "Family",
    duration: "0:40",
    emoji: "🤣",
    gradient: "from-purple-950 via-neutral-900 to-black",
    video: "/videos/reels/mummy-logic.mp4",
  },
  {
    id: 6,
    title: "Salary आने की खुशी",
    description:
      "Salary आई, EMI मुस्कुराई और बैंक बैलेंस गायब!",
    category: "Office",
    duration: "0:35",
    emoji: "💸",
    gradient: "from-emerald-950 via-neutral-900 to-black",
    video: "/videos/reels/salary-day.mp4",
  },
  {
    id: 7,
    title: "देसी जुगाड़",
    description:
      "जहाँ टेक्नोलॉजी खत्म होती है, वहाँ देसी जुगाड़ शुरू होता है।",
    category: "Desi Comedy",
    duration: "0:50",
    emoji: "🛠️",
    gradient: "from-blue-950 via-neutral-900 to-black",
    video: "/videos/reels/desi-jugaad.mp4",
  },
  {
    id: 8,
    title: "लोग क्या कहेंगे?",
    description:
      "भारतीय समाज का सबसे पुराना और सबसे लोकप्रिय सवाल!",
    category: "Social Satire",
    duration: "1:00",
    emoji: "🤔",
    gradient: "from-rose-950 via-neutral-900 to-black",
    video: "/videos/reels/log-kya-kahenge.mp4",
  },
  {
    id: 9,
    title: "Monday Morning",
    description:
      "रविवार की खुशी और सोमवार की सच्चाई।",
    category: "Office",
    duration: "0:45",
    emoji: "😴",
    gradient: "from-indigo-950 via-neutral-900 to-black",
    video: "/videos/reels/monday-morning.mp4",
  },
  {
    id: 10,
    title: "देसी शादी का ड्रामा",
    description:
      "शादी किसी की भी हो, एंटरटेनमेंट पूरे परिवार का होता है!",
    category: "Desi Comedy",
    duration: "1:00",
    emoji: "🎉",
    gradient: "from-amber-950 via-neutral-900 to-black",
    video: "/videos/reels/desi-wedding.mp4",
  },
  {
    id: 11,
    title: "Mobile Battery 1%",
    description:
      "जब मोबाइल की बैटरी और हमारी उम्मीद दोनों खत्म हो जाएँ।",
    category: "Daily Life",
    duration: "0:30",
    emoji: "📱",
    gradient: "from-cyan-950 via-neutral-900 to-black",
    video: "/videos/reels/mobile-battery.mp4",
  },
  {
    id: 12,
    title: "Free Advice वाले लोग",
    description:
      "दुनिया में सलाह देने वालों की कोई कमी नहीं है!",
    category: "Social Satire",
    duration: "0:55",
    emoji: "😎",
    gradient: "from-violet-950 via-neutral-900 to-black",
    video: "/videos/reels/free-advice.mp4",
  },
];


// ==================================================
// ANIMATION VARIANTS
// ==================================================

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
  },
};


// ==================================================
// MAIN PAGE
// ==================================================

export default function ReelsPage() {
  const [activeCategory, setActiveCategory] =
    useState("All Reels");

  const [searchQuery, setSearchQuery] =
    useState("");

  const [visibleCount, setVisibleCount] =
    useState(8);

  const [selectedReel, setSelectedReel] =
    useState<Reel | null>(null);

  const [videoError, setVideoError] =
    useState(false);


  // ==================================================
  // FEATURED REEL
  // ==================================================

  const featuredReel =
    reels.find((reel) => reel.featured) ?? reels[0];


  // ==================================================
  // FILTER REELS
  // ==================================================

  const filteredReels = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return reels.filter((reel) => {
      const categoryMatch =
        activeCategory === "All Reels" ||
        reel.category === activeCategory;

      const searchMatch =
        reel.title.toLowerCase().includes(query) ||
        reel.description.toLowerCase().includes(query) ||
        reel.category.toLowerCase().includes(query);

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, searchQuery]);


  // ==================================================
  // VIDEO MODAL FUNCTIONS
  // ==================================================

  const openReel = (reel: Reel) => {
    setVideoError(false);
    setSelectedReel(reel);
  };

  const closeReel = () => {
    setSelectedReel(null);
    setVideoError(false);
  };


  // ==================================================
  // MODAL KEYBOARD AND SCROLL
  // ==================================================

  useEffect(() => {
    if (!selectedReel) return;

    const previousOverflow =
      document.body.style.overflow;

    const previousFocus =
      document.activeElement as HTMLElement | null;

    document.body.style.overflow = "hidden";

    const closeButton =
      document.getElementById("close-reel-modal");

    closeButton?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedReel(null);
        setVideoError(false);
      }

      if (event.key === "Tab") {
        const dialog =
          document.getElementById("reel-dialog");

        const elements =
          dialog?.querySelectorAll<HTMLElement>(
            'button:not([disabled]), video[controls], [tabindex="0"]'
          );

        if (!elements?.length) return;

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (
          event.shiftKey &&
          document.activeElement === first
        ) {
          event.preventDefault();
          last.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      previousFocus?.focus();
    };
  }, [selectedReel]);


  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">


      {/* =============================================
          HERO SECTION
      ============================================= */}

      <section className="relative isolate flex min-h-[620px] items-center overflow-hidden">

        {/* BACKGROUND */}

        <div className="absolute inset-0 -z-10 bg-[#080808]" />

        <div className="absolute -left-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-red-700/20 blur-[160px]" />

        <div className="absolute -right-32 bottom-0 -z-10 h-[450px] w-[450px] rounded-full bg-orange-600/15 blur-[150px]" />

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

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-red-500/30 bg-red-500/10 px-5 py-3">

              <Flame className="h-5 w-5 text-orange-500" />

              <span className="text-xs font-black uppercase tracking-[0.25em] text-orange-400">
                Mic Mein Mirchi
              </span>

            </div>

            <h1 className="text-6xl font-black leading-[0.95] tracking-tight sm:text-7xl xl:text-9xl">

              REELS

              <span className="block bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
                & SHORTS
              </span>

            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-neutral-400">

              छोटी वीडियो, बड़ी हँसी और भरपूर मिर्ची!
              Explore hilarious comedy moments, relatable
              desi stories and unforgettable punchlines.

            </p>

            <div className="mt-5 text-lg font-bold text-orange-400">

              Sach Bhi, Satire Bhi, Mirchi Bhi!

            </div>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="#all-reels"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold text-white transition hover:scale-105"
              >
                <Play className="h-5 w-5 fill-current" />

                Explore Reels

                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />

              </a>

              <button
                type="button"
                onClick={() => openReel(featuredReel)}
                className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-8 py-4 font-bold transition hover:border-orange-500 hover:bg-orange-500/10"
              >

                <Clapperboard className="h-5 w-5 text-orange-400" />

                Featured Reel

              </button>

            </div>

          </motion.div>


          {/* HERO ARTWORK */}

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto flex aspect-square w-full max-w-[480px] items-center justify-center"
          >

            <div className="absolute inset-12 rounded-full border border-orange-500/20" />

            <div className="absolute inset-20 rounded-full border border-red-500/30" />

            <div className="absolute inset-28 rounded-full bg-orange-600/20 blur-[70px]" />

            <div className="absolute inset-8 animate-pulse rounded-full border border-dashed border-orange-500/20" />

            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative flex h-44 w-44 items-center justify-center rounded-[3rem] border border-orange-500/30 bg-gradient-to-br from-red-600/30 to-black shadow-[0_0_100px_rgba(249,115,22,0.2)] sm:h-64 sm:w-64"
            >

              <Mic2
                className="h-24 w-24 text-orange-400 sm:h-36 sm:w-36"
                strokeWidth={1.3}
              />

              <span
                aria-hidden="true"
                className="absolute -right-8 -top-8 rotate-12 text-7xl"
              >
                🌶️
              </span>

            </motion.div>

            <div className="absolute bottom-8 left-0 rounded-2xl border border-white/10 bg-neutral-950/90 p-5 shadow-2xl">

              <div className="flex items-center gap-3">

                <Film className="h-7 w-7 text-red-500" />

                <div>
                  <p className="text-2xl font-black">
                    {reels.length}
                  </p>

                  <p className="text-xs text-neutral-400">
                    Comedy Reels
                  </p>
                </div>

              </div>

            </div>

            <div className="absolute right-0 top-8 rounded-2xl border border-white/10 bg-neutral-950/90 p-5">

              <div className="flex items-center gap-3">

                <Smile className="h-7 w-7 text-yellow-400" />

                <div>
                  <p className="font-black">
                    Pure Comedy
                  </p>

                  <p className="text-xs text-neutral-400">
                    Desi Entertainment
                  </p>
                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </section>


      {/* =============================================
          FEATURE STRIP
      ============================================= */}

      <section className="border-y border-white/10 bg-white/[0.025]">

        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-6 py-8 lg:grid-cols-4">

          {[
            {
              icon: Mic2,
              title: "Stand-Up",
              subtitle: "Original Comedy",
            },
            {
              icon: Video,
              title: "Short Reels",
              subtitle: "Quick Entertainment",
            },
            {
              icon: Flame,
              title: "Desi Humour",
              subtitle: "Extra Mirchi",
            },
            {
              icon: Smile,
              title: "Punchlines",
              subtitle: "Unlimited Laughter",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-center gap-3 rounded-2xl p-3 sm:gap-4"
              >

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10">

                  <Icon className="h-6 w-6 text-orange-500" />

                </div>

                <div>

                  <h3 className="font-bold">
                    {item.title}
                  </h3>

                  <p className="text-xs text-neutral-500">
                    {item.subtitle}
                  </p>

                </div>

              </div>
            );
          })}

        </div>

      </section>


      {/* =============================================
          FEATURED REEL
      ============================================= */}

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-12">

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-[2.5rem] border border-orange-500/20 bg-gradient-to-br from-red-950/40 via-neutral-900 to-black"
        >

          <div className="grid items-center lg:grid-cols-2">


            {/* FEATURED PREVIEW */}

            <button
              type="button"
              onClick={() => openReel(featuredReel)}
              aria-label={`Play ${featuredReel.title}`}
              className="group relative flex min-h-[380px] items-center justify-center overflow-hidden bg-gradient-to-br from-red-950 via-orange-950/40 to-black"
            >

              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.2),transparent_65%)]" />

              <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-xs font-black uppercase tracking-wider">

                <Flame className="h-4 w-4" />

                Featured

              </div>

              <span
                aria-hidden="true"
                className="text-[130px] opacity-30 transition duration-500 group-hover:scale-110"
              >
                {featuredReel.emoji}
              </span>

              <div className="absolute flex h-24 w-24 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-xl transition duration-300 group-hover:scale-110 group-hover:bg-red-600">

                <Play className="ml-1 h-10 w-10 fill-white" />

              </div>

              <div className="absolute bottom-6 right-6 rounded-lg bg-black/70 px-3 py-2 text-sm font-bold">

                {featuredReel.duration}

              </div>

            </button>


            {/* FEATURED CONTENT */}

            <div className="p-8 sm:p-12">

              <div className="mb-5 flex items-center gap-2 text-sm font-black uppercase tracking-[0.2em] text-orange-400">

                <Sparkles className="h-5 w-5" />

                Spotlight Reel

              </div>

              <h2 className="text-4xl font-black leading-tight sm:text-5xl">

                {featuredReel.title}

              </h2>

              <p className="mt-6 text-lg leading-relaxed text-neutral-400">

                {featuredReel.description}

              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">

                <span className="rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-sm font-semibold text-orange-400">

                  {featuredReel.category}

                </span>

                <span className="flex items-center gap-2 text-sm text-neutral-400">

                  <Clock3 className="h-4 w-4" />

                  {featuredReel.duration}

                </span>

              </div>

              <button
                type="button"
                onClick={() => openReel(featuredReel)}
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold transition hover:scale-105"
              >

                <Play className="h-5 w-5 fill-current" />

                Watch Now

              </button>

            </div>

          </div>

        </motion.div>

      </section>


      {/* =============================================
          ALL REELS SECTION
      ============================================= */}

      <section
        id="all-reels"
        className="mx-auto max-w-7xl scroll-mt-28 px-6 pb-24 lg:px-12"
      >

        {/* SECTION HEADING */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >

          <div className="mb-4 flex items-center gap-3">

            <span className="h-[2px] w-12 bg-orange-500" />

            <span className="text-sm font-black uppercase tracking-[0.25em] text-orange-400">

              Comedy Collection

            </span>

          </div>

          <h2 className="text-5xl font-black tracking-tight sm:text-7xl">

            Explore

            <span className="ml-3 bg-gradient-to-r from-red-500 to-orange-400 bg-clip-text text-transparent">

              Reels.

            </span>

          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-400">

            From office drama to desi family stories,
            discover comedy that makes everyday life
            a little more entertaining.

          </p>

        </motion.div>


        {/* SEARCH BAR */}

        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          <div className="relative w-full max-w-lg">

            <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-500" />

            <input
              type="search"
              aria-label="Search comedy reels"
              placeholder="Search comedy reels..."
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setVisibleCount(8);
              }}
              className="w-full rounded-2xl border border-white/10 bg-white/[0.04] py-4 pl-14 pr-12 text-white outline-none transition placeholder:text-neutral-600 focus:border-orange-500"
            />

            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setSearchQuery("");
                  setVisibleCount(8);
                }}
                className="absolute right-5 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white"
              >

                <X className="h-5 w-5" />

              </button>
            )}

          </div>

          <p
            aria-live="polite"
            className="text-sm text-neutral-500"
          >

            Showing{" "}

            <span className="font-bold text-orange-400">
              {Math.min(
                visibleCount,
                filteredReels.length
              )}
            </span>

            {" "}of {filteredReels.length} reels

          </p>

        </div>


        {/* CATEGORY FILTERS */}

        <div className="mb-12 flex flex-wrap gap-3">

          {categories.map((category) => (
            <button
              type="button"
              key={category}
              aria-pressed={activeCategory === category}
              onClick={() => {
                setActiveCategory(category);
                setVisibleCount(8);
              }}
              className={`rounded-full border px-5 py-3 text-sm font-bold transition duration-300 ${
                activeCategory === category
                  ? "border-orange-500 bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-lg shadow-red-500/10"
                  : "border-white/10 bg-white/[0.03] text-neutral-400 hover:border-orange-500/50 hover:text-white"
              }`}
            >

              {category}

            </button>
          ))}

        </div>


        {/* REELS GRID */}

        <motion.div
          layout
          className="grid grid-cols-1 gap-6 min-[420px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >

          <AnimatePresence mode="popLayout">

            {filteredReels
              .slice(0, visibleCount)
              .map((reel, index) => (

                <motion.article
                  layout
                  key={reel.id}
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index * 0.04, 0.2),
                  }}
                  className="group overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-950 transition duration-500 hover:-translate-y-2 hover:border-orange-500/40 hover:shadow-2xl hover:shadow-orange-500/5"
                >


                  {/* REEL THUMBNAIL */}

                  <button
                    type="button"
                    onClick={() => openReel(reel)}
                    aria-label={`Play ${reel.title}`}
                    className={`relative flex aspect-[9/16] w-full items-center justify-center overflow-hidden bg-gradient-to-b ${reel.gradient}`}
                  >

                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06),transparent_65%)]" />

                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />

                    <div className="absolute inset-0 flex items-center justify-center">

                      <div className="h-36 w-36 rounded-full border border-orange-500/10" />

                      <div className="absolute h-48 w-48 rounded-full border border-orange-500/10" />

                    </div>

                    <span
                      aria-hidden="true"
                      className="relative text-7xl transition duration-700 group-hover:scale-125 sm:text-8xl"
                    >

                      {reel.emoji}

                    </span>

                    <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/50 px-3 py-2 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md">

                      {reel.category}

                    </span>

                    <div className="absolute flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-black/30 backdrop-blur-sm transition duration-300 group-hover:scale-110 group-hover:bg-red-600">

                      <Play className="ml-1 h-6 w-6 fill-white" />

                    </div>

                    <span className="absolute bottom-4 right-4 rounded-lg bg-black/70 px-3 py-1.5 text-xs font-bold">

                      {reel.duration}

                    </span>

                    <span className="absolute bottom-5 left-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-orange-400">

                      <Mic2 className="h-4 w-4" />

                      MMM

                    </span>

                  </button>


                  {/* REEL DETAILS */}

                  <div className="p-5">

                    <h3 className="text-lg font-black leading-snug transition group-hover:text-orange-400 sm:text-xl">

                      {reel.title}

                    </h3>

                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-500">

                      {reel.description}

                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-5">

                      <span className="text-xs font-semibold text-orange-400">

                        Comedy Short

                      </span>

                      <button
                        type="button"
                        aria-label={`Watch ${reel.title}`}
                        onClick={() => openReel(reel)}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-orange-500 hover:bg-orange-500 hover:text-black"
                      >

                        <ArrowUpRight className="h-5 w-5" />

                      </button>

                    </div>

                  </div>

                </motion.article>

              ))}

          </AnimatePresence>

        </motion.div>


        {/* EMPTY STATE */}

        {filteredReels.length === 0 && (

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.025] px-6 py-20 text-center">

            <Search className="mx-auto mb-6 h-16 w-16 text-neutral-600" />

            <h3 className="text-3xl font-black">

              No Reels Found

            </h3>

            <p className="mt-4 text-neutral-500">

              Try searching for another comedy topic or category.

            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All Reels");
                setVisibleCount(8);
              }}
              className="mt-8 rounded-full bg-orange-500 px-7 py-3 font-bold text-black transition hover:bg-orange-400"
            >

              Reset Filters

            </button>

          </div>

        )}


        {/* LOAD MORE BUTTON */}

        {visibleCount < filteredReels.length && (

          <div className="mt-14 text-center">

            <button
              type="button"
              onClick={() =>
                setVisibleCount((previous) => previous + 4)
              }
              className="group inline-flex items-center gap-3 rounded-full border border-orange-500/40 bg-orange-500/5 px-9 py-4 font-bold text-orange-400 transition hover:bg-orange-500 hover:text-black"
            >

              Load More Reels

              <ArrowDown className="h-5 w-5 transition group-hover:translate-y-1" />

            </button>

          </div>

        )}

      </section>


      {/* =============================================
          PUNCHLINE SECTION
      ============================================= */}

      <section className="relative overflow-hidden border-y border-white/10 bg-gradient-to-br from-red-950/40 via-neutral-950 to-orange-950/30 px-6 py-24">

        <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-red-600/20 blur-[120px]" />

        <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-orange-600/20 blur-[120px]" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-4xl text-center"
        >

          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-[1.75rem] border border-orange-500/30 bg-orange-500/10">

            <Flame className="h-10 w-10 text-orange-500" />

          </div>

          <p className="mb-6 text-sm font-black uppercase tracking-[0.3em] text-orange-400">

            Mic Mein Mirchi

          </p>

          <blockquote className="text-3xl font-black leading-relaxed sm:text-5xl">

            “ज़िंदगी ने दिए Problems,

            <span className="block bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">

              हमने बना दिए Punchlines!”

            </span>

          </blockquote>

          <p className="mt-8 text-lg text-neutral-400">

            Because every ordinary moment deserves
            an extraordinary punchline.

          </p>

          <a
            href="#all-reels"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold transition hover:scale-105"
          >

            <Play className="h-5 w-5 fill-current" />

            Keep Watching

          </a>

        </motion.div>

      </section>


      {/* =============================================
          VIDEO PLAYER MODAL
      ============================================= */}

      <AnimatePresence>

        {selectedReel && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeReel}
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/95 p-4 backdrop-blur-xl"
          >

            <motion.div
              id="reel-dialog"
              role="dialog"
              aria-modal="true"
              aria-labelledby="reel-dialog-title"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(event) => event.stopPropagation()}
              className="relative my-auto w-full max-w-[420px] overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-950 shadow-2xl"
            >

              <button
                id="close-reel-modal"
                type="button"
                aria-label="Close video player"
                onClick={closeReel}
                className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition hover:bg-red-600"
              >

                <X className="h-6 w-6" />

              </button>


              {/* VIDEO */}

              <div className="relative mx-auto flex aspect-[9/16] max-h-[65vh] w-full items-center justify-center bg-black">

                {!videoError ? (

                  <video
                    key={selectedReel.id}
                    src={selectedReel.video}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    aria-label={selectedReel.title}
                    onError={() => setVideoError(true)}
                    className="h-full max-h-[65vh] w-full object-contain"
                  >

                    Your browser does not support video playback.

                  </video>

                ) : (

                  <div className="px-8 text-center">

                    <Film className="mx-auto mb-6 h-16 w-16 text-orange-500" />

                    <h3 className="text-2xl font-black">

                      Video Unavailable

                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-neutral-400">

                      This comedy reel has not been
                      uploaded yet. Check back after
                      the video is added.

                    </p>

                  </div>

                )}

              </div>


              {/* MODAL INFORMATION */}

              <div className="border-t border-white/10 p-6">

                <div className="mb-3 flex items-center gap-3">

                  <span className="rounded-full bg-orange-500/10 px-3 py-1.5 text-xs font-bold text-orange-400">

                    {selectedReel.category}

                  </span>

                  <span className="flex items-center gap-2 text-xs text-neutral-500">

                    <Clock3 className="h-4 w-4" />

                    {selectedReel.duration}

                  </span>

                </div>

                <h2
                  id="reel-dialog-title"
                  className="text-2xl font-black"
                >

                  {selectedReel.title}

                </h2>

                <p className="mt-3 text-sm leading-relaxed text-neutral-400">

                  {selectedReel.description}

                </p>

              </div>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </main>
  );
}
