
"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { AnimatePresence, motion } from "motion/react";

import {
  Menu,
  X,
  Home,
  UserRound,
  Mic2,
  PlayCircle,
  Clapperboard,
  CalendarDays,
  Sparkles,
  Images,
  Newspaper,
  Camera,
  Users,
  Mail,
  ArrowUpRight,
  ChevronRight,
  Flame,
  Ticket,
  Laugh,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa6";

/* ========================================
   NAVIGATION ITEMS
======================================== */

const navigationItems = [
  {
    title: "Home",
    href: "/",
    icon: Home,
  },
  {
    title: "About",
    href: "/about",
    icon: UserRound,
  },
  {
    title: "Stand-Up Comedy",
    href: "/stand-up",
    icon: Mic2,
  },
  {
    title: "Comedy Videos",
    href: "/videos",
    icon: PlayCircle,
  },
  {
    title: "Reels & Shorts",
    href: "/reels",
    icon: Clapperboard,
  },
  {
    title: "Upcoming Shows",
    href: "/shows",
    icon: CalendarDays,
  },
  {
    title: "Comedy Specials",
    href: "/specials",
    icon: Sparkles,
  },
  {
    title: "Gallery",
    href: "/gallery",
    icon: Images,
  },
  {
    title: "Comedy Blog",
    href: "/blog",
    icon: Newspaper,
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
    title: "Contact",
    href: "/contact",
    icon: Mail,
  },
];

/* ========================================
   SOCIAL MEDIA
======================================== */

const socialItems = [
  {
    title: "Facebook",
    href: process.env.NEXT_PUBLIC_FACEBOOK_URL,
    icon: FaFacebookF,
    color: "hover:bg-blue-600",
  },
  {
    title: "Instagram",
    href: process.env.NEXT_PUBLIC_INSTAGRAM_URL,
    icon: FaInstagram,
    color: "hover:bg-pink-600",
  },
  {
    title: "YouTube",
    href: process.env.NEXT_PUBLIC_YOUTUBE_URL,
    icon: FaYoutube,
    color: "hover:bg-red-600",
  },
];

/* ========================================
   MOBILE MENU COMPONENT
======================================== */

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const pathname = usePathname();

  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const drawerRef = useRef<HTMLElement>(null);

  /* ========================================
     MENU CONTROLS
  ======================================== */

  const openMenu = () => {
    setIsOpen(true);
  };

  const closeMenu = () => {
    setIsOpen(false);
    menuButtonRef.current?.focus();
  };

  /* ========================================
     BODY SCROLL LOCK
  ======================================== */

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  /* ========================================
     KEYBOARD ACCESSIBILITY
  ======================================== */

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }

      if (event.key === "Tab") {
        const focusableElements =
          drawerRef.current?.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex="0"]'
          );

        if (!focusableElements?.length) return;

        const firstElement = focusableElements[0];

        const lastElement =
          focusableElements[focusableElements.length - 1];

        if (
          event.shiftKey &&
          document.activeElement === firstElement
        ) {
          event.preventDefault();
          lastElement.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === lastElement
        ) {
          event.preventDefault();
          firstElement.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  /* ========================================
     CLOSE ON DESKTOP RESIZE
  ======================================== */

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(min-width: 1024px)"
    );

    const handleResize = () => {
      if (mediaQuery.matches) {
        setIsOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleResize
      );
    };
  }, []);

  /* ========================================
     ACTIVE ROUTE
  ======================================== */

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  };

  return (
    <div className="lg:hidden">

      {/* ========================================
          MOBILE MENU TRIGGER
      ======================================== */}

      <button
        ref={menuButtonRef}
        type="button"
        onClick={openMenu}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className="
          group relative flex h-12 w-12
          items-center justify-center
          rounded-2xl border border-white/10
          bg-white/5 text-white
          backdrop-blur-xl
          transition-all duration-300
          hover:border-red-500/50
          hover:bg-red-500/10
          hover:text-red-400
          focus-visible:outline-2
          focus-visible:outline-orange-500
        "
      >
        <Menu
          size={25}
          strokeWidth={2}
          className="transition-transform duration-300 group-hover:scale-110"
        />

        <span
          className="
            absolute -right-1 -top-1
            h-3 w-3 rounded-full
            bg-orange-500
            shadow-[0_0_12px_#f97316]
          "
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>

            {/* ========================================
                BACKGROUND OVERLAY
            ======================================== */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={closeMenu}
              aria-hidden="true"
              className="
                fixed inset-0 z-[100]
                bg-black/85 backdrop-blur-sm
              "
            />

            {/* ========================================
                MOBILE DRAWER
            ======================================== */}

            <motion.aside
              ref={drawerRef}
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
              }}
              className="
                fixed right-0 top-0 z-[110]
                flex h-dvh w-full max-w-[420px]
                flex-col overflow-hidden
                border-l border-white/10
                bg-[#080808] text-white
                shadow-2xl
              "
            >

              {/* BACKGROUND GLOW */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  -right-24 -top-24
                  h-72 w-72 rounded-full
                  bg-red-600/20 blur-[110px]
                "
              />

              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  -bottom-24 -left-24
                  h-64 w-64 rounded-full
                  bg-orange-600/15 blur-[100px]
                "
              />

              {/* ========================================
                  MENU HEADER
              ======================================== */}

              <div
                className="
                  relative flex shrink-0
                  items-center justify-between
                  gap-3 border-b border-white/10
                  px-5 py-6
                "
              >

                <Link
                  href="/"
                  onClick={closeMenu}
                  className="flex items-center gap-3"
                >

                  <div
                    className="
                      relative flex h-14 w-14
                      shrink-0 items-center justify-center
                      rounded-2xl
                      bg-gradient-to-br
                      from-red-600 to-orange-500
                      shadow-[0_0_25px_rgba(239,68,68,0.3)]
                    "
                  >
                    <Mic2 size={28} />

                    <Flame
                      size={15}
                      className="
                        absolute -right-1 -top-1
                        fill-yellow-400
                        text-yellow-400
                      "
                    />
                  </div>

                  <div>
                    <h2
                      className="
                        text-xl font-black
                        leading-tight tracking-tight
                      "
                    >
                      MIC MEIN
                    </h2>

                    <span
                      className="
                        bg-gradient-to-r
                        from-red-500 to-yellow-400
                        bg-clip-text text-2xl
                        font-black italic
                        leading-tight text-transparent
                      "
                    >
                      MIRCHI
                    </span>

                    <p
                      className="
                        mt-1 text-[9px]
                        font-bold uppercase
                        tracking-[0.18em]
                        text-neutral-500
                      "
                    >
                      Stand-Up Comedy
                    </p>
                  </div>

                </Link>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close navigation menu"
                  className="
                    flex h-11 w-11 shrink-0
                    items-center justify-center
                    rounded-xl border border-white/10
                    bg-white/5 text-neutral-300
                    transition-all duration-300
                    hover:rotate-90
                    hover:border-red-500/50
                    hover:bg-red-600/20
                    hover:text-white
                    focus-visible:outline-2
                    focus-visible:outline-orange-500
                  "
                >
                  <X size={24} />
                </button>

              </div>

              {/* ========================================
                  SCROLLABLE MENU CONTENT
              ======================================== */}

              <div
                className="
                  relative min-h-0 flex-1
                  overflow-y-auto overscroll-contain
                  px-5 py-6
                  [scrollbar-width:thin]
                  [scrollbar-color:#ef4444_transparent]
                "
              >

                {/* WELCOME CARD */}

                <div
                  className="
                    relative mb-7 overflow-hidden
                    rounded-3xl border border-orange-500/20
                    bg-gradient-to-br
                    from-red-950/60
                    via-orange-950/20
                    to-black p-5
                  "
                >

                  <Laugh
                    size={100}
                    strokeWidth={1}
                    aria-hidden="true"
                    className="
                      absolute -bottom-6 -right-5
                      rotate-12 text-orange-500/10
                    "
                  />

                  <div className="relative">

                    <div
                      className="
                        mb-3 inline-flex items-center
                        gap-2 rounded-full
                        border border-orange-500/20
                        bg-orange-500/10
                        px-3 py-1.5
                      "
                    >
                      <Flame
                        size={13}
                        className="text-orange-500"
                      />

                      <span
                        className="
                          text-[10px] font-bold
                          uppercase tracking-widest
                          text-orange-400
                        "
                      >
                        Comedy With Mirchi
                      </span>
                    </div>

                    <h3
                      className="
                        text-2xl font-black
                        leading-tight
                      "
                    >
                      Life Is Serious.
                      <br />

                      <span className="text-orange-400">
                        We Are Not!
                      </span>
                    </h3>

                    <p
                      className="
                        mt-3 text-sm leading-relaxed
                        text-neutral-400
                      "
                    >
                      Sach Bhi, Satire Bhi, Mirchi Bhi!
                    </p>

                  </div>

                </div>

                {/* NAVIGATION HEADING */}

                <div className="mb-4 flex items-center gap-3">

                  <span
                    className="
                      h-5 w-1 rounded-full
                      bg-gradient-to-b
                      from-red-500 to-orange-500
                    "
                  />

                  <h3
                    className="
                      text-xs font-bold uppercase
                      tracking-[0.25em]
                      text-neutral-500
                    "
                  >
                    Explore Menu
                  </h3>

                </div>

                {/* ========================================
                    NAVIGATION LINKS
                ======================================== */}

                <nav
                  aria-label="Mobile primary navigation"
                  className="space-y-2"
                >

                  {navigationItems.map((item, index) => {
                    const Icon = item.icon;

                    const active = isActive(item.href);

                    return (
                      <motion.div
                        key={item.href}
                        initial={{
                          opacity: 0,
                          x: 20,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                        }}
                        transition={{
                          duration: 0.25,
                          delay: index * 0.035,
                        }}
                      >

                        <Link
                          href={item.href}
                          onClick={closeMenu}
                          aria-current={
                            active ? "page" : undefined
                          }
                          className={`
                            group relative flex items-center
                            gap-4 rounded-2xl border
                            px-4 py-3
                            transition-all duration-300
                            focus-visible:outline-2
                            focus-visible:outline-orange-500
                            ${
                              active
                                ? `
                                  border-orange-500/30
                                  bg-gradient-to-r
                                  from-red-600/15
                                  to-orange-600/10
                                  text-orange-400
                                `
                                : `
                                  border-transparent
                                  text-neutral-300
                                  hover:border-white/10
                                  hover:bg-white/5
                                  hover:text-white
                                `
                            }
                          `}
                        >

                          {active && (
                            <span
                              className="
                                absolute left-0
                                h-8 w-1 rounded-r-full
                                bg-gradient-to-b
                                from-red-500 to-orange-500
                              "
                            />
                          )}

                          <div
                            className={`
                              flex h-10 w-10
                              shrink-0 items-center
                              justify-center rounded-xl
                              transition-all duration-300
                              ${
                                active
                                  ? `
                                    bg-gradient-to-br
                                    from-red-600
                                    to-orange-500
                                    text-white
                                    shadow-lg
                                  `
                                  : `
                                    bg-white/5
                                    text-neutral-400
                                    group-hover:bg-orange-500/10
                                    group-hover:text-orange-400
                                  `
                              }
                            `}
                          >

                            <Icon
                              size={19}
                              strokeWidth={1.8}
                            />

                          </div>

                          <span
                            className="
                              flex-1 text-sm
                              font-semibold
                            "
                          >
                            {item.title}
                          </span>

                          <ChevronRight
                            size={17}
                            className={`
                              shrink-0 transition-all
                              duration-300
                              group-hover:translate-x-1
                              ${
                                active
                                  ? "text-orange-400"
                                  : "text-neutral-600"
                              }
                            `}
                          />

                        </Link>

                      </motion.div>
                    );
                  })}

                </nav>

                {/* ========================================
                    SOCIAL MEDIA SECTION
                ======================================== */}

                <div
                  className="
                    mt-8 border-t
                    border-white/10 pt-6
                  "
                >

                  <h3
                    className="
                      mb-4 text-center text-xs
                      font-bold uppercase
                      tracking-[0.25em]
                      text-neutral-500
                    "
                  >
                    Follow The Laughter
                  </h3>

                  <div
                    className="
                      flex items-center
                      justify-center gap-4
                    "
                  >

                    {socialItems
                      .filter((item) => Boolean(item.href))
                      .map((item) => {
                        const Icon = item.icon;

                        return (
                          <a
                            key={item.title}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={item.title}
                            title={item.title}
                            className={`
                              flex h-12 w-12
                              items-center justify-center
                              rounded-2xl border
                              border-white/10
                              bg-white/5 text-white
                              transition-all duration-300
                              hover:-translate-y-1
                              hover:scale-105
                              hover:border-transparent
                              focus-visible:outline-2
                              focus-visible:outline-orange-500
                              ${item.color}
                            `}
                          >
                            <Icon size={19} />
                          </a>
                        );
                      })}

                  </div>

                </div>

              </div>

              {/* ========================================
                  FIXED BOTTOM CTA
              ======================================== */}

              <div
                className="
                  relative shrink-0
                  border-t border-white/10
                  bg-[#0c0c0c]/95
                  px-5 pb-6 pt-5
                  backdrop-blur-xl
                "
              >

                <Link
                  href="/booking"
                  onClick={closeMenu}
                  className="
                    group flex w-full
                    items-center justify-center
                    gap-3 rounded-2xl
                    bg-gradient-to-r
                    from-red-600 via-red-500
                    to-orange-500
                    px-5 py-4
                    text-sm font-black text-white
                    shadow-[0_0_25px_rgba(239,68,68,0.25)]
                    transition-all duration-300
                    hover:brightness-110
                    hover:shadow-[0_0_35px_rgba(239,68,68,0.4)]
                    focus-visible:outline-2
                    focus-visible:outline-white
                  "
                >

                  <Ticket size={20} />

                  Book a Comedy Show

                  <ArrowUpRight
                    size={18}
                    className="
                      transition-transform
                      duration-300
                      group-hover:-translate-y-1
                      group-hover:translate-x-1
                    "
                  />

                </Link>

                <div className="mt-5 text-center">

                  <p
                    className="
                      text-xs font-semibold
                      text-neutral-400
                    "
                  >
                    Mic Haath Mein, Mirchi Baat Mein!
                  </p>

                  <p
                    className="
                      mt-2 text-[10px]
                      tracking-wide text-neutral-600
                    "
                  >
                    © {new Date().getFullYear()} Mic Mein Mirchi
                  </p>

                </div>

              </div>

            </motion.aside>

          </>
        )}
      </AnimatePresence>

    </div>
  );
}
