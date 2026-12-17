"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import {
  Mic2,
  Menu,
  X,
  Home,
  UserRound,
  ChevronDown,
  ChevronRight,
  Video,
  Clapperboard,
  CalendarDays,
  ImageIcon,
  BookOpen,
  Users,
  Mail,
  ArrowUpRight,
  Flame,
  Sparkles,
  Ticket,
  Camera,
  Laugh,
  Play,
  type LucideIcon,
} from "lucide-react";

import {
  FaYoutube,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa";

/* =========================================
   TYPES
========================================= */

type DropdownItem = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

type NavigationItem = {
  title: string;
  href?: string;
  icon: LucideIcon;
  children?: DropdownItem[];
};

/* =========================================
   NAVIGATION DATA
========================================= */

const navigation: NavigationItem[] = [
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
    icon: Laugh,
    children: [
      {
        title: "Stand-Up Comedy",
        description: "Real stories. Real laughter.",
        href: "/stand-up",
        icon: Mic2,
      },
      {
        title: "Comedy Videos",
        description: "Watch our comedy performances.",
        href: "/videos",
        icon: Video,
      },
      {
        title: "Reels & Shorts",
        description: "Small videos, big punchlines.",
        href: "/reels",
        icon: Play,
      },
      {
        title: "Comedy Specials",
        description: "Exclusive comedy experiences.",
        href: "/specials",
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
        description: "Moments beyond the microphone.",
        href: "/gallery",
        icon: ImageIcon,
      },
      {
        title: "Comedy Blog",
        description: "Stories, humour and perspectives.",
        href: "/blog",
        icon: BookOpen,
      },
      {
        title: "Behind The Scenes",
        description: "Discover what happens backstage.",
        href: "/behind-the-scenes",
        icon: Camera,
      },
      {
        title: "Community",
        description: "Connect with comedy lovers.",
        href: "/community",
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

/* =========================================
   SOCIAL MEDIA
========================================= */

const socialLinks = [
  {
    name: "YouTube",
    href: process.env.NEXT_PUBLIC_YOUTUBE_URL,
    icon: FaYoutube,
    hoverColor: "hover:text-red-500",
  },
  {
    name: "Facebook",
    href: process.env.NEXT_PUBLIC_FACEBOOK_URL,
    icon: FaFacebookF,
    hoverColor: "hover:text-blue-500",
  },
  {
    name: "Instagram",
    href: process.env.NEXT_PUBLIC_INSTAGRAM_URL,
    icon: FaInstagram,
    hoverColor: "hover:text-pink-500",
  },
].filter((social) => Boolean(social.href));

/* =========================================
   NAVBAR COMPONENT
========================================= */

export default function Navbar() {
  const pathname = usePathname();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const [activeDropdown, setActiveDropdown] =
    useState<string | null>(null);

  const [mobileDropdown, setMobileDropdown] =
    useState<string | null>(null);

  const navbarRef = useRef<HTMLElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);

  /* =========================================
     SCROLL DETECTION
  ========================================= */

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  /* =========================================
     OUTSIDE CLICK & ESCAPE
  ========================================= */

  useEffect(() => {
    const handleOutsideClick = (
      event: PointerEvent
    ) => {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(
          event.target as Node
        )
      ) {
        setActiveDropdown(null);
        setMobileDropdown(null);
        setMobileMenuOpen(false);
      }
    };

    const handleEscape = (
      event: KeyboardEvent
    ) => {
      if (event.key === "Escape") {
        setActiveDropdown(null);
        setMobileDropdown(null);

        if (mobileMenuOpen) {
          setMobileMenuOpen(false);
          mobileButtonRef.current?.focus();
        }
      }
    };

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [mobileMenuOpen]);

  /* =========================================
     SCREEN RESIZE
  ========================================= */

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(min-width: 1280px)"
    );

    const handleResize = (
      event: MediaQueryListEvent
    ) => {
      if (event.matches) {
        setMobileMenuOpen(false);
        setMobileDropdown(null);
      } else {
        setActiveDropdown(null);
      }
    };

    mediaQuery.addEventListener(
      "change",
      handleResize
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleResize
      );
    };
  }, []);

  /* =========================================
     ACTIVE ROUTE
  ========================================= */

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return (
      pathname === href ||
      pathname.startsWith(`${href}/`)
    );
  };

  const isParentActive = (
    item: NavigationItem
  ) => {
    return (
      item.children?.some((child) =>
        isActive(child.href)
      ) ?? false
    );
  };

  /* =========================================
     CLOSE ALL MENUS
  ========================================= */

  const closeMenus = () => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    setMobileDropdown(null);
  };

  /* =========================================
     RENDER
  ========================================= */

  return (
    <nav
      ref={navbarRef}
      aria-label="Main navigation"
      className={`sticky top-0 z-50 w-full border-b
        transition-all duration-500
        ${
          isScrolled
            ? "border-red-500/20 bg-black/95 shadow-2xl shadow-red-950/10 backdrop-blur-2xl"
            : "border-white/10 bg-neutral-950/90 backdrop-blur-xl"
        }
      `}
    >
      {/* TOP GRADIENT LINE */}

      <div
        className="h-[2px] w-full bg-gradient-to-r
        from-transparent via-red-500 to-transparent"
      />

      {/* MAIN NAVBAR */}

      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-10">

        <div
          className={`flex items-center justify-between
          gap-5 transition-all duration-500
          ${isScrolled ? "h-[76px]" : "h-[90px]"}
        `}
        >

          {/* =================================
              BRAND LOGO
          ================================= */}

          <Link
            href="/"
            onClick={closeMenus}
            aria-label="Mic Mein Mirchi home"
            className="group flex shrink-0 items-center gap-3"
          >

            {/* LOGO ICON */}

            <div
              className="relative flex h-12 w-12
              items-center justify-center rounded-2xl
              border border-red-400/30
              bg-gradient-to-br from-red-600
              via-red-500 to-orange-500
              shadow-lg shadow-red-500/25
              transition-all duration-500
              group-hover:rotate-6
              group-hover:scale-105
              sm:h-14 sm:w-14"
            >

              <Mic2
                size={28}
                strokeWidth={2.5}
                className="text-white"
                aria-hidden="true"
              />

              <Flame
                size={17}
                className="absolute -right-2 -top-2
                text-yellow-400 motion-safe:animate-pulse"
                fill="currentColor"
                aria-hidden="true"
              />

            </div>

            {/* BRAND NAME */}

            <div>

              <div className="flex items-center gap-1.5">

                <span
                  className="text-lg font-black
                  uppercase tracking-tight text-white
                  sm:text-xl"
                >
                  Mic Mein
                </span>

                <span
                  className="bg-gradient-to-r
                  from-red-500 via-orange-500
                  to-yellow-400 bg-clip-text
                  text-lg font-black uppercase
                  tracking-tight text-transparent
                  sm:text-xl"
                >
                  Mirchi
                </span>

              </div>

              <p
                className="mt-1 text-[8px]
                font-semibold uppercase
                tracking-[0.2em] text-neutral-400
                sm:text-[9px]"
              >
                Stand-Up Comedy & Entertainment
              </p>

            </div>

          </Link>

          {/* =================================
              DESKTOP NAVIGATION
          ================================= */}

          <div className="hidden items-center gap-1 xl:flex">

            {navigation.map((item) => {

              const Icon = item.icon;

              const hasDropdown =
                Boolean(item.children);

              const active = item.href
                ? isActive(item.href)
                : isParentActive(item);

              const dropdownOpen =
                activeDropdown === item.title;

              const dropdownId =
                `desktop-${item.title.toLowerCase().replace(/\s+/g, "-")}`;

              return (

                <div
                  key={item.title}
                  className="relative"
                >

                  {/* DROPDOWN BUTTON */}

                  {hasDropdown ? (

                    <button
                      type="button"
                      aria-expanded={dropdownOpen}
                      aria-controls={dropdownId}
                      onClick={() =>
                        setActiveDropdown(
                          dropdownOpen
                            ? null
                            : item.title
                        )
                      }
                      className={`group relative flex
                        items-center gap-2 rounded-xl
                        px-3 py-3 text-sm font-semibold
                        transition-all duration-300
                        ${
                          active || dropdownOpen
                            ? "bg-red-500/10 text-red-400"
                            : "text-neutral-300 hover:bg-white/5 hover:text-white"
                        }
                      `}
                    >

                      <Icon
                        size={16}
                        aria-hidden="true"
                        className={
                          active
                            ? "text-red-400"
                            : "text-neutral-500 group-hover:text-orange-400"
                        }
                      />

                      {item.title}

                      <ChevronDown
                        size={14}
                        aria-hidden="true"
                        className={`transition-transform
                          duration-300
                          ${
                            dropdownOpen
                              ? "rotate-180 text-orange-400"
                              : ""
                          }
                        `}
                      />

                    </button>

                  ) : (

                    /* NORMAL NAVIGATION LINK */

                    <Link
                      href={item.href ?? "/"}
                      onClick={closeMenus}
                      aria-current={
                        active ? "page" : undefined
                      }
                      className={`group relative flex
                        items-center gap-2 rounded-xl
                        px-3 py-3 text-sm font-semibold
                        transition-all duration-300
                        ${
                          active
                            ? "bg-red-500/10 text-red-400"
                            : "text-neutral-300 hover:bg-white/5 hover:text-white"
                        }
                      `}
                    >

                      <Icon
                        size={16}
                        aria-hidden="true"
                        className={
                          active
                            ? "text-red-400"
                            : "text-neutral-500 group-hover:text-orange-400"
                        }
                      />

                      {item.title}

                      {/* ACTIVE INDICATOR */}

                      {active && (
                        <span
                          className="absolute bottom-0
                          left-1/2 h-[2px] w-7
                          -translate-x-1/2 rounded-full
                          bg-gradient-to-r
                          from-red-500 to-orange-400"
                        />
                      )}

                    </Link>

                  )}

                  {/* =================================
                      DESKTOP DROPDOWN
                  ================================= */}

                  {hasDropdown && dropdownOpen && (

                    <div
                      id={dropdownId}
                      className="absolute left-0
                      top-full z-50 mt-3 w-[350px]
                      overflow-hidden rounded-3xl
                      border border-white/10
                      bg-neutral-950/95 p-3
                      shadow-2xl shadow-black/50
                      backdrop-blur-2xl"
                    >

                      {/* DROPDOWN HEADER */}

                      <div className="px-3 pb-3 pt-2">

                        <p
                          className="text-[10px]
                          font-bold uppercase
                          tracking-[0.25em]
                          text-orange-400"
                        >
                          Discover {item.title}
                        </p>

                      </div>

                      <div className="space-y-1">

                        {item.children?.map((child) => {

                          const ChildIcon = child.icon;

                          const childActive =
                            isActive(child.href);

                          return (

                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={closeMenus}
                              aria-current={
                                childActive
                                  ? "page"
                                  : undefined
                              }
                              className={`group flex
                                items-center gap-3
                                rounded-2xl p-3
                                transition-all duration-300
                                ${
                                  childActive
                                    ? "bg-red-500/10"
                                    : "hover:bg-white/5"
                                }
                              `}
                            >

                              {/* ITEM ICON */}

                              <div
                                className="flex h-12
                                w-12 shrink-0 items-center
                                justify-center rounded-xl
                                border border-red-500/10
                                bg-gradient-to-br
                                from-red-500/15
                                to-orange-500/10
                                text-orange-400
                                transition-all duration-300
                                group-hover:scale-105"
                              >

                                <ChildIcon
                                  size={22}
                                  aria-hidden="true"
                                />

                              </div>

                              {/* ITEM CONTENT */}

                              <div className="min-w-0 flex-1">

                                <h3
                                  className={`text-sm
                                    font-bold
                                    ${
                                      childActive
                                        ? "text-red-400"
                                        : "text-white"
                                    }
                                  `}
                                >
                                  {child.title}
                                </h3>

                                <p
                                  className="mt-1 text-xs
                                  leading-relaxed
                                  text-neutral-400"
                                >
                                  {child.description}
                                </p>

                              </div>

                              <ChevronRight
                                size={16}
                                aria-hidden="true"
                                className="shrink-0
                                text-neutral-600
                                transition-all duration-300
                                group-hover:translate-x-1
                                group-hover:text-orange-400"
                              />

                            </Link>

                          );

                        })}

                      </div>

                      {/* DROPDOWN FOOTER */}

                      <div
                        className="mt-3 flex items-center
                        gap-2 rounded-xl border
                        border-orange-500/10
                        bg-orange-500/5 p-3"
                      >

                        <Flame
                          size={16}
                          aria-hidden="true"
                          className="text-orange-400"
                        />

                        <p
                          className="text-xs font-medium
                          text-neutral-300"
                        >
                          Sach Bhi, Satire Bhi, Mirchi Bhi!
                        </p>

                      </div>

                    </div>

                  )}

                </div>

              );

            })}

          </div>

          {/* =================================
              DESKTOP RIGHT SECTION
          ================================= */}

          <div className="hidden shrink-0 items-center gap-4 xl:flex">

            {/* SOCIAL MEDIA ICONS */}

            <div className="hidden items-center gap-2 2xl:flex">

              {socialLinks.map((social) => {

                const SocialIcon = social.icon;

                return (

                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className={`flex h-9 w-9
                      items-center justify-center
                      rounded-xl border border-white/10
                      bg-white/5 text-neutral-400
                      transition-all duration-300
                      hover:-translate-y-1
                      hover:border-white/20
                      hover:bg-white/10
                      ${social.hoverColor}
                    `}
                  >

                    <SocialIcon size={16} />

                  </a>

                );

              })}

            </div>

            {/* BOOK A SHOW BUTTON */}

            <Link
              href="/booking"
              onClick={closeMenus}
              className="group relative flex
              items-center justify-center gap-2
              overflow-hidden rounded-xl
              bg-gradient-to-r from-red-600
              via-red-500 to-orange-500
              px-5 py-3.5 text-sm font-bold
              text-white shadow-lg shadow-red-500/20
              transition-all duration-300
              hover:-translate-y-0.5
              hover:shadow-xl hover:shadow-red-500/35"
            >

              <Ticket
                size={18}
                aria-hidden="true"
              />

              <span className="relative whitespace-nowrap">
                Book a Show
              </span>

              <ArrowUpRight
                size={16}
                aria-hidden="true"
                className="transition-transform
                duration-300
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5"
              />

            </Link>

          </div>

          {/* =================================
              MOBILE MENU BUTTON
          ================================= */}

          <button
            ref={mobileButtonRef}
            type="button"
            aria-label={
              mobileMenuOpen
                ? "Close navigation"
                : "Open navigation"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              setActiveDropdown(null);
              setMobileDropdown(null);
            }}
            className="flex h-12 w-12 shrink-0
            items-center justify-center
            rounded-2xl border border-white/10
            bg-white/5 text-white
            transition-all duration-300
            hover:border-orange-500/30
            hover:bg-orange-500/10
            xl:hidden"
          >

            {mobileMenuOpen ? (
              <X size={25} aria-hidden="true" />
            ) : (
              <Menu size={25} aria-hidden="true" />
            )}

          </button>

        </div>

      </div>

      {/* =====================================
          MOBILE NAVIGATION
      ===================================== */}

      {mobileMenuOpen && (

        <div
          id="mobile-navigation"
          className="max-h-[calc(100dvh-92px)]
          overflow-y-auto border-t border-white/10
          bg-neutral-950/95 backdrop-blur-2xl
          xl:hidden"
        >

          <div
            className="mx-auto max-w-3xl
            space-y-3 px-4 py-6 sm:px-8"
          >

            {/* MOBILE MENU HEADING */}

            <div
              className="mb-5 rounded-2xl
              border border-orange-500/10
              bg-gradient-to-br
              from-red-500/10 to-orange-500/5
              p-5"
            >

              <div className="flex items-center gap-2">

                <Flame
                  size={20}
                  fill="currentColor"
                  aria-hidden="true"
                  className="text-orange-400"
                />

                <h2 className="font-black text-white">
                  Welcome to Mic Mein Mirchi
                </h2>

              </div>

              <p
                className="mt-2 text-xs
                leading-relaxed text-neutral-400"
              >
                Real stories. Desi humour.
                Unlimited laughter.
              </p>

            </div>

            {/* MOBILE LINKS */}

            {navigation.map((item) => {

              const Icon = item.icon;

              const active = item.href
                ? isActive(item.href)
                : isParentActive(item);

              const expanded =
                mobileDropdown === item.title;

              const mobileDropdownId =
                `mobile-${item.title.toLowerCase().replace(/\s+/g, "-")}`;

              return (

                <div key={item.title}>

                  {item.children ? (

                    <>

                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={mobileDropdownId}
                        onClick={() =>
                          setMobileDropdown(
                            expanded
                              ? null
                              : item.title
                          )
                        }
                        className={`flex w-full
                          items-center gap-3
                          rounded-2xl border p-4
                          text-left transition-all
                          duration-300
                          ${
                            active || expanded
                              ? "border-red-500/20 bg-red-500/10"
                              : "border-white/5 bg-white/[0.03]"
                          }
                        `}
                      >

                        <div
                          className="flex h-10 w-10
                          items-center justify-center
                          rounded-xl bg-white/5
                          text-orange-400"
                        >

                          <Icon
                            size={20}
                            aria-hidden="true"
                          />

                        </div>

                        <span
                          className="flex-1 text-sm
                          font-bold text-white"
                        >
                          {item.title}
                        </span>

                        <ChevronDown
                          size={18}
                          aria-hidden="true"
                          className={`text-neutral-400
                            transition-transform
                            duration-300
                            ${expanded ? "rotate-180" : ""}
                          `}
                        />

                      </button>

                      {/* MOBILE SUBMENU */}

                      {expanded && (

                        <div
                          id={mobileDropdownId}
                          className="ml-5 mt-2 space-y-2
                          border-l border-red-500/20
                          py-2 pl-4"
                        >

                          {item.children.map((child) => {

                            const ChildIcon = child.icon;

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
                                className={`flex
                                  items-center gap-3
                                  rounded-xl p-3
                                  transition-all
                                  duration-300
                                  ${
                                    isActive(child.href)
                                      ? "bg-red-500/10 text-red-400"
                                      : "text-neutral-300 hover:bg-white/5"
                                  }
                                `}
                              >

                                <ChildIcon
                                  size={18}
                                  aria-hidden="true"
                                  className="shrink-0
                                  text-orange-400"
                                />

                                <div className="flex-1">

                                  <p className="text-sm font-semibold">
                                    {child.title}
                                  </p>

                                  <p
                                    className="mt-1
                                    text-xs text-neutral-500"
                                  >
                                    {child.description}
                                  </p>

                                </div>

                                <ChevronRight
                                  size={15}
                                  aria-hidden="true"
                                />

                              </Link>

                            );

                          })}

                        </div>

                      )}

                    </>

                  ) : (

                    <Link
                      href={item.href ?? "/"}
                      onClick={closeMenus}
                      aria-current={
                        active ? "page" : undefined
                      }
                      className={`flex items-center
                        gap-3 rounded-2xl border p-4
                        transition-all duration-300
                        ${
                          active
                            ? "border-red-500/20 bg-red-500/10"
                            : "border-white/5 bg-white/[0.03] hover:bg-white/5"
                        }
                      `}
                    >

                      <div
                        className={`flex h-10 w-10
                          items-center justify-center
                          rounded-xl
                          ${
                            active
                              ? "bg-red-500/15 text-red-400"
                              : "bg-white/5 text-orange-400"
                          }
                        `}
                      >

                        <Icon
                          size={20}
                          aria-hidden="true"
                        />

                      </div>

                      <span
                        className={`flex-1 text-sm
                          font-bold
                          ${
                            active
                              ? "text-red-400"
                              : "text-white"
                          }
                        `}
                      >
                        {item.title}
                      </span>

                      <ChevronRight
                        size={18}
                        aria-hidden="true"
                        className="text-neutral-500"
                      />

                    </Link>

                  )}

                </div>

              );

            })}

            {/* MOBILE BOOKING BUTTON */}

            <Link
              href="/booking"
              onClick={closeMenus}
              className="mt-6 flex w-full
              items-center justify-center gap-3
              rounded-2xl bg-gradient-to-r
              from-red-600 to-orange-500
              px-5 py-4 font-bold text-white
              shadow-lg shadow-red-500/20
              transition-all duration-300
              hover:brightness-110"
            >

              <Ticket
                size={20}
                aria-hidden="true"
              />

              Book a Show

              <ArrowUpRight
                size={18}
                aria-hidden="true"
              />

            </Link>

            {/* MOBILE SOCIAL MEDIA */}

            {socialLinks.length > 0 && (

              <div
                className="mt-8 border-t
                border-white/10 pt-6"
              >

                <p
                  className="mb-4 text-center
                  text-xs font-bold uppercase
                  tracking-[0.3em] text-neutral-400"
                >
                  Follow The Laughter
                </p>

                <div className="flex justify-center gap-4">

                  {socialLinks.map((social) => {

                    const SocialIcon = social.icon;

                    return (

                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.name}
                        className={`flex h-12 w-12
                          items-center justify-center
                          rounded-2xl border
                          border-white/10 bg-white/5
                          text-neutral-300
                          transition-all duration-300
                          hover:-translate-y-1
                          hover:bg-white/10
                          ${social.hoverColor}
                        `}
                      >

                        <SocialIcon size={20} />

                      </a>

                    );

                  })}

                </div>

              </div>

            )}

            {/* MOBILE FOOTER TAGLINE */}

            <div
              className="mt-6 flex items-center
              justify-center gap-2 pb-4"
            >

              <Flame
                size={16}
                aria-hidden="true"
                className="text-orange-400"
              />

              <p
                className="text-xs font-semibold
                text-neutral-400"
              >
                Sach Bhi, Satire Bhi, Mirchi Bhi!
              </p>

            </div>

          </div>

        </div>

      )}

    </nav>
  );
}