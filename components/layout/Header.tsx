
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  Mic2,
  Flame,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
  Play,
  CalendarDays,
  Ticket,
  Home,
  UserRound,
  Video,
  Clapperboard,
  Images,
  Newspaper,
  Users,
  Mail,
  Sparkles,
} from "lucide-react";

import {
  FaYoutube,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa6";

import {
  motion,
  AnimatePresence,
} from "motion/react";

/* ========================================
   NAVIGATION
======================================== */

const navigation = [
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
    title: "Comedy",
    icon: Mic2,
    children: [
      {
        title: "Stand-Up Comedy",
        href: "/stand-up",
        description: "Desi humour and hilarious punchlines",
        icon: Mic2,
      },
      {
        title: "Comedy Videos",
        href: "/videos",
        description: "Watch comedy performances",
        icon: Video,
      },
      {
        title: "Reels & Shorts",
        href: "/reels",
        description: "Small videos, big laughter",
        icon: Play,
      },
      {
        title: "Comedy Specials",
        href: "/specials",
        description: "Exclusive comedy experiences",
        icon: Sparkles,
      },
      {
        title: "Behind the Scenes",
        href: "/behind-the-scenes",
        description: "Life beyond the microphone",
        icon: Clapperboard,
      },
    ],
  },
  {
    title: "Live Shows",
    href: "/shows",
    icon: CalendarDays,
  },
  {
    title: "Explore",
    icon: Sparkles,
    children: [
      {
        title: "Gallery",
        href: "/gallery",
        description: "Memorable comedy moments",
        icon: Images,
      },
      {
        title: "Comedy Blog",
        href: "/blog",
        description: "Stories, humour and observations",
        icon: Newspaper,
      },
      {
        title: "Community",
        href: "/community",
        description: "Join the Mirchi community",
        icon: Users,
      },
    ],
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

const socialLinks = [
  {
    name: "YouTube",
    href: process.env.NEXT_PUBLIC_YOUTUBE_URL,
    icon: FaYoutube,
    color: "hover:bg-red-600",
  },
  {
    name: "Facebook",
    href: process.env.NEXT_PUBLIC_FACEBOOK_URL,
    icon: FaFacebookF,
    color: "hover:bg-blue-600",
  },
  {
    name: "Instagram",
    href: process.env.NEXT_PUBLIC_INSTAGRAM_URL,
    icon: FaInstagram,
    color: "hover:bg-pink-600",
  },
];

/* ========================================
   HEADER COMPONENT
======================================== */

export default function Header() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);

  const [mobileMenu, setMobileMenu] =
    useState(false);

  const [activeDropdown, setActiveDropdown] =
    useState<string | null>(null);

  const [mobileDropdown, setMobileDropdown] =
    useState<string | null>(null);

  /* SCROLL EFFECT */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  /* LOCK BODY SCROLL */

  useEffect(() => {
    if (!mobileMenu) return;

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [mobileMenu]);

  /* ESCAPE AND RESIZE HANDLER */

  useEffect(() => {
    const handleKeyDown = (
      event: KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        setMobileMenu(false);
        setActiveDropdown(null);
        setMobileDropdown(null);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setMobileMenu(false);
        setMobileDropdown(null);
      }
    };

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );

      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, []);

  /* ACTIVE NAVIGATION */

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  };

  const closeMenus = () => {
    setMobileMenu(false);
    setActiveDropdown(null);
    setMobileDropdown(null);
  };

  return (
    <>
      <header
        className={`
          sticky top-0 z-50 w-full
          transition-all duration-500
          ${
            scrolled
              ? "bg-[#080808]/95 shadow-2xl backdrop-blur-xl"
              : "bg-[#080808]"
          }
        `}
      >
        {/* ==================================
            TOP ANNOUNCEMENT BAR
        ================================== */}

        <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-r from-red-950 via-black to-orange-950">

          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,70,0,0.12),transparent_70%)]" />

          <div className="relative mx-auto flex max-w-[1600px] items-center justify-between px-4 py-2.5 sm:px-6 lg:px-12">

            {/* TAGLINE */}

            <div className="flex items-center gap-2">

              <Flame
                size={16}
                className="shrink-0 text-orange-500"
              />

              <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-neutral-300 sm:text-xs">

                Sach Bhi,

                <span className="text-yellow-400">
                  {" "}Satire Bhi,
                </span>

                <span className="text-orange-500">
                  {" "}Mirchi Bhi!
                </span>

              </p>

            </div>

            {/* SOCIAL ICONS */}

            <div className="flex items-center gap-2">

              {socialLinks.map((social) => {
                const Icon = social.icon;

                if (!social.href) return null;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className={`
                      flex h-7 w-7 items-center
                      justify-center rounded-lg
                      border border-white/10
                      bg-white/5 text-white
                      transition-all duration-300
                      hover:-translate-y-0.5
                      ${social.color}
                    `}
                  >
                    <Icon size={12} />
                  </a>
                );
              })}

            </div>

          </div>

        </div>

        {/* ==================================
            MAIN NAVIGATION
        ================================== */}

        <div className="border-b border-white/10">

          <div className="mx-auto flex h-20 max-w-[1600px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-12 xl:h-24">

            {/* ==================================
                BRAND LOGO
            ================================== */}

            <Link
              href="/"
              onClick={closeMenus}
              aria-label="Mic Mein Mirchi Home"
              className="group flex shrink-0 items-center gap-3"
            >

              {/* LOGO ICON */}

              <div className="relative">

                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-red-600 to-yellow-500 opacity-40 blur-lg transition-opacity duration-500 group-hover:opacity-80" />

                <div className="relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-orange-500/50 bg-gradient-to-br from-red-600 via-orange-600 to-yellow-500 shadow-xl sm:h-14 sm:w-14">

                  <Mic2
                    size={29}
                    strokeWidth={2.5}
                    className="-rotate-12 text-white"
                  />

                  <Flame
                    size={17}
                    fill="currentColor"
                    className="absolute right-1 top-1 text-yellow-300"
                  />

                </div>

              </div>

              {/* LOGO TEXT */}

              <div className="leading-none">

                <div className="flex items-center gap-1.5">

                  <span className="text-lg font-black uppercase tracking-tight text-white sm:text-xl">

                    Mic Mein

                  </span>

                </div>

                <div className="mt-0.5 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-2xl font-black uppercase italic tracking-tight text-transparent sm:text-3xl">

                  Mirchi

                </div>

                <p className="mt-1 text-[7px] font-bold uppercase tracking-[0.3em] text-neutral-500 sm:text-[8px]">

                  Stand-Up Comedy

                </p>

              </div>

            </Link>

            {/* ==================================
                DESKTOP NAVIGATION
            ================================== */}

            <nav
              aria-label="Main navigation"
              className="hidden items-center gap-1 xl:flex"
            >

              {navigation.map((item) => {
                const Icon = item.icon;

                const active = item.href
                  ? isActive(item.href)
                  : item.children?.some((child) =>
                      isActive(child.href)
                    );

                return (
                  <div
                    key={item.title}
                    className="relative"
                    onMouseEnter={() =>
                      setActiveDropdown(
                        item.children
                          ? item.title
                          : null
                      )
                    }
                    onMouseLeave={() =>
                      setActiveDropdown(null)
                    }
                    onBlur={(event) => {
                      if (
                        !event.currentTarget.contains(
                          event.relatedTarget
                        )
                      ) {
                        setActiveDropdown(null);
                      }
                    }}
                  >

                    {item.children ? (

                      <button
                        type="button"
                        aria-expanded={
                          activeDropdown === item.title
                        }
                        onClick={() =>
                          setActiveDropdown(
                            activeDropdown === item.title
                              ? null
                              : item.title
                          )
                        }
                        className={`
                          group flex items-center
                          gap-2 whitespace-nowrap
                          rounded-xl px-3 py-3
                          text-sm font-semibold
                          transition-all duration-300
                          ${
                            active
                              ? "bg-orange-500/10 text-orange-400"
                              : "text-neutral-300 hover:bg-white/5 hover:text-white"
                          }
                        `}
                      >

                        <Icon size={16} />

                        {item.title}

                        <ChevronDown
                          size={14}
                          className={`
                            transition-transform
                            duration-300
                            ${
                              activeDropdown ===
                              item.title
                                ? "rotate-180 text-orange-400"
                                : ""
                            }
                          `}
                        />

                      </button>

                    ) : (

                      <Link
                        href={item.href ?? "/"}
                        aria-current={
                          active ? "page" : undefined
                        }
                        onClick={closeMenus}
                        className={`
                          relative flex items-center
                          gap-2 whitespace-nowrap
                          rounded-xl px-3 py-3
                          text-sm font-semibold
                          transition-all duration-300
                          ${
                            active
                              ? "bg-orange-500/10 text-orange-400"
                              : "text-neutral-300 hover:bg-white/5 hover:text-white"
                          }
                        `}
                      >

                        <Icon size={16} />

                        {item.title}

                        {active && (
                          <span className="absolute inset-x-3 -bottom-1 h-0.5 rounded-full bg-gradient-to-r from-red-500 to-yellow-400" />
                        )}

                      </Link>

                    )}

                    {/* DROPDOWN MENU */}

                    <AnimatePresence>

                      {item.children &&
                        activeDropdown === item.title && (

                        <motion.div
                          initial={{
                            opacity: 0,
                            y: 8,
                          }}
                          animate={{
                            opacity: 1,
                            y: 0,
                          }}
                          exit={{
                            opacity: 0,
                            y: 8,
                          }}
                          transition={{
                            duration: 0.18,
                          }}
                          className="absolute left-0 top-full w-[350px] pt-4"
                        >

                          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#111111] p-3 shadow-2xl">

                            <div className="mb-3 flex items-center gap-2 border-b border-white/10 px-3 pb-3 pt-2">

                              <Flame
                                size={17}
                                className="text-orange-500"
                              />

                              <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">

                                Explore {item.title}

                              </span>

                            </div>

                            <div className="space-y-1">

                              {item.children.map(
                                (child) => {
                                  const ChildIcon =
                                    child.icon;

                                  return (
                                    <Link
                                      key={child.href}
                                      href={child.href}
                                      onClick={closeMenus}
                                      aria-current={
                                        isActive(child.href)
                                          ? "page"
                                          : undefined
                                      }
                                      className={`
                                        group flex items-center
                                        gap-3 rounded-2xl p-3
                                        transition-all duration-300
                                        hover:bg-white/5
                                        ${
                                          isActive(
                                            child.href
                                          )
                                            ? "bg-orange-500/10"
                                            : ""
                                        }
                                      `}
                                    >

                                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-orange-500/20 bg-gradient-to-br from-red-500/15 to-yellow-500/10 text-orange-400 transition-colors group-hover:bg-orange-600 group-hover:text-white">

                                        <ChildIcon size={20} />

                                      </div>

                                      <div className="min-w-0 flex-1">

                                        <h3 className="text-sm font-bold text-white transition-colors group-hover:text-orange-400">

                                          {child.title}

                                        </h3>

                                        <p className="mt-1 text-[11px] leading-relaxed text-neutral-500">

                                          {child.description}

                                        </p>

                                      </div>

                                      <ArrowUpRight
                                        size={15}
                                        className="shrink-0 text-neutral-600 transition-colors group-hover:text-orange-400"
                                      />

                                    </Link>
                                  );
                                }
                              )}

                            </div>

                          </div>

                        </motion.div>

                      )}

                    </AnimatePresence>

                  </div>
                );
              })}

            </nav>

            {/* ==================================
                DESKTOP ACTION BUTTONS
            ================================== */}

            <div className="hidden shrink-0 items-center gap-3 xl:flex">

              <Link
                href="/videos"
                className="group flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-bold text-white transition-all duration-300 hover:border-red-500/50 hover:bg-red-500/10"
              >

                <Play
                  size={16}
                  fill="currentColor"
                  className="text-red-500"
                />

                Watch

              </Link>

              <Link
                href="/booking"
                className="group relative flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-red-600 to-orange-500 px-5 py-3 text-sm font-black text-white shadow-lg shadow-red-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-red-500/40"
              >

                <Ticket size={18} />

                Book a Show

                <ArrowUpRight
                  size={15}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />

              </Link>

            </div>

            {/* ==================================
                MOBILE MENU BUTTON
            ================================== */}

            <div className="flex items-center gap-3 xl:hidden">

              <Link
                href="/videos"
                onClick={closeMenus}
                aria-label="Watch comedy videos"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-red-500/20 bg-red-500/10 text-red-500 transition-colors hover:bg-red-600 hover:text-white"
              >

                <Play
                  size={19}
                  fill="currentColor"
                />

              </Link>

              <button
                type="button"
                onClick={() =>
                  setMobileMenu(!mobileMenu)
                }
                aria-label={
                  mobileMenu
                    ? "Close navigation"
                    : "Open navigation"
                }
                aria-expanded={mobileMenu}
                aria-controls="mobile-navigation"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition-colors hover:bg-orange-600"
              >

                {mobileMenu ? (
                  <X size={24} />
                ) : (
                  <Menu size={24} />
                )}

              </button>

            </div>

          </div>

        </div>

        {/* BOTTOM NEON LINE */}

        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-orange-500 to-transparent opacity-70" />

      </header>

      {/* ========================================
          MOBILE NAVIGATION
      ======================================== */}

      <AnimatePresence>

        {mobileMenu && (

          <div className="fixed inset-0 z-[60] xl:hidden">

            {/* BACKDROP */}

            <motion.button
              type="button"
              aria-label="Close mobile navigation"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenus}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* MOBILE SIDEBAR */}

            <motion.aside
              id="mobile-navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                type: "spring",
                stiffness: 280,
                damping: 30,
              }}
              className="absolute inset-y-0 right-0 flex w-full max-w-[420px] flex-col border-l border-white/10 bg-[#0b0b0b] shadow-2xl"
            >

              {/* MOBILE HEADER */}

              <div className="flex items-center justify-between border-b border-white/10 p-6">

                <Link
                  href="/"
                  onClick={closeMenus}
                  className="flex items-center gap-3"
                >

                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-red-600 to-orange-500">

                    <Mic2
                      size={27}
                      className="text-white"
                    />

                  </div>

                  <div>

                    <h2 className="text-lg font-black uppercase text-white">

                      Mic Mein

                      <span className="text-orange-500">
                        {" "}Mirchi
                      </span>

                    </h2>

                    <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-neutral-500">

                      Stand-Up Comedy

                    </p>

                  </div>

                </Link>

                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={closeMenus}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white hover:bg-red-600"
                >

                  <X size={21} />

                </button>

              </div>

              {/* MOBILE NAVIGATION ITEMS */}

              <nav
                aria-label="Mobile navigation"
                className="flex-1 space-y-2 overflow-y-auto p-5"
              >

                {navigation.map((item) => {
                  const Icon = item.icon;

                  const active = item.href
                    ? isActive(item.href)
                    : item.children?.some((child) =>
                        isActive(child.href)
                      );

                  return (
                    <div key={item.title}>

                      {item.children ? (

                        <>

                          <button
                            type="button"
                            aria-expanded={
                              mobileDropdown === item.title
                            }
                            onClick={() =>
                              setMobileDropdown(
                                mobileDropdown ===
                                item.title
                                  ? null
                                  : item.title
                              )
                            }
                            className={`
                              flex w-full items-center
                              gap-3 rounded-2xl border
                              p-4 text-left
                              transition-colors
                              ${
                                active
                                  ? "border-orange-500/30 bg-orange-500/10 text-orange-400"
                                  : "border-white/5 bg-white/[0.03] text-neutral-300"
                              }
                            `}
                          >

                            <Icon size={21} />

                            <span className="flex-1 font-bold">

                              {item.title}

                            </span>

                            <ChevronDown
                              size={18}
                              className={`
                                transition-transform
                                ${
                                  mobileDropdown ===
                                  item.title
                                    ? "rotate-180"
                                    : ""
                                }
                              `}
                            />

                          </button>

                          <AnimatePresence>

                            {mobileDropdown ===
                              item.title && (

                              <motion.div
                                initial={{
                                  height: 0,
                                  opacity: 0,
                                }}
                                animate={{
                                  height: "auto",
                                  opacity: 1,
                                }}
                                exit={{
                                  height: 0,
                                  opacity: 0,
                                }}
                                className="overflow-hidden"
                              >

                                <div className="ml-4 space-y-2 border-l border-orange-500/20 py-3 pl-4">

                                  {item.children.map(
                                    (child) => {
                                      const ChildIcon =
                                        child.icon;

                                      return (
                                        <Link
                                          key={child.href}
                                          href={child.href}
                                          onClick={closeMenus}
                                          className={`
                                            flex items-center
                                            gap-3 rounded-xl
                                            p-3 text-sm
                                            font-medium
                                            transition-colors
                                            ${
                                              isActive(
                                                child.href
                                              )
                                                ? "bg-orange-500/10 text-orange-400"
                                                : "text-neutral-400 hover:bg-white/5 hover:text-white"
                                            }
                                          `}
                                        >

                                          <ChildIcon
                                            size={18}
                                          />

                                          {child.title}

                                        </Link>
                                      );
                                    }
                                  )}

                                </div>

                              </motion.div>

                            )}

                          </AnimatePresence>

                        </>

                      ) : (

                        <Link
                          href={item.href ?? "/"}
                          onClick={closeMenus}
                          aria-current={
                            active ? "page" : undefined
                          }
                          className={`
                            flex items-center
                            gap-3 rounded-2xl border
                            p-4 font-bold
                            transition-colors
                            ${
                              active
                                ? "border-orange-500/30 bg-orange-500/10 text-orange-400"
                                : "border-white/5 bg-white/[0.03] text-neutral-300 hover:bg-white/5"
                            }
                          `}
                        >

                          <Icon size={21} />

                          {item.title}

                          <ArrowUpRight
                            size={16}
                            className="ml-auto opacity-40"
                          />

                        </Link>

                      )}

                    </div>
                  );
                })}

                {/* MOBILE CTA */}

                <div className="space-y-3 pt-5">

                  <Link
                    href="/booking"
                    onClick={closeMenus}
                    className="flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-red-600 to-orange-500 p-4 font-black text-white shadow-lg shadow-red-600/20"
                  >

                    <Ticket size={21} />

                    Book a Show

                    <ArrowUpRight size={17} />

                  </Link>

                  <Link
                    href="/videos"
                    onClick={closeMenus}
                    className="flex w-full items-center justify-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 font-bold text-white"
                  >

                    <Play
                      size={18}
                      fill="currentColor"
                      className="text-red-500"
                    />

                    Watch Comedy

                  </Link>

                </div>

              </nav>

              {/* MOBILE FOOTER */}

              <div className="border-t border-white/10 p-6">

                <p className="mb-4 text-center text-xs font-bold uppercase tracking-[0.25em] text-neutral-500">

                  Follow Mic Mein Mirchi

                </p>

                <div className="flex justify-center gap-3">

                  {socialLinks.map((social) => {
                    const Icon = social.icon;

                    if (!social.href) return null;

                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        className={`
                          flex h-12 w-12 items-center
                          justify-center rounded-xl
                          border border-white/10
                          bg-white/5 text-white
                          transition-colors
                          ${social.color}
                        `}
                      >

                        <Icon size={20} />

                      </a>
                    );
                  })}

                </div>

                <p className="mt-5 text-center text-xs text-neutral-500">

                  Sach Bhi, Satire Bhi, Mirchi Bhi!

                </p>

              </div>

            </motion.aside>

          </div>

        )}

      </AnimatePresence>

    </>
  );
}
