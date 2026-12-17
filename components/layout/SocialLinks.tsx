import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaWhatsapp,
  FaTelegram,
  FaLinkedinIn,
  FaSpotify,
  FaThreads,
  FaXTwitter,
} from "react-icons/fa6";

import type { IconType } from "react-icons";

type SocialPlatform = {
  name: string;
  handle: string;
  href: string;
  icon: IconType;
  color: string;
  hover: string;
};

interface SocialLinksProps {
  variant?: "icons" | "cards" | "minimal";
  size?: "sm" | "md" | "lg";
  alignment?: "left" | "center" | "right";
  showTitle?: boolean;
  className?: string;
}

/* =========================================
   SOCIAL MEDIA PLATFORMS
========================================= */

const socialLinks: SocialPlatform[] = [
  {
    name: "YouTube",
    handle: "@MicMeinMirchi",
    href: process.env.NEXT_PUBLIC_YOUTUBE_URL || "",
    icon: FaYoutube,
    color: "text-red-500",
    hover:
      "hover:border-red-500 hover:bg-red-500/10 hover:shadow-[0_0_25px_#ff000040]",
  },
  {
    name: "Facebook",
    handle: "@MicMeinMirchi",
    href: process.env.NEXT_PUBLIC_FACEBOOK_URL || "",
    icon: FaFacebookF,
    color: "text-blue-500",
    hover:
      "hover:border-blue-500 hover:bg-blue-500/10 hover:shadow-[0_0_25px_#1877f240]",
  },
  {
    name: "Instagram",
    handle: "@MicMeinMirchi",
    href: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    icon: FaInstagram,
    color: "text-pink-500",
    hover:
      "hover:border-pink-500 hover:bg-pink-500/10 hover:shadow-[0_0_25px_#e1306c40]",
  },
  {
    name: "Threads",
    handle: "@MicMeinMirchi",
    href: process.env.NEXT_PUBLIC_THREADS_URL || "",
    icon: FaThreads,
    color: "text-white",
    hover:
      "hover:border-white hover:bg-white/10 hover:shadow-[0_0_25px_#ffffff30]",
  },
  {
    name: "X",
    handle: "@MicMeinMirchi",
    href: process.env.NEXT_PUBLIC_X_URL || "",
    icon: FaXTwitter,
    color: "text-white",
    hover:
      "hover:border-white hover:bg-white/10 hover:shadow-[0_0_25px_#ffffff30]",
  },
  {
    name: "WhatsApp",
    handle: "Join Community",
    href: process.env.NEXT_PUBLIC_WHATSAPP_URL || "",
    icon: FaWhatsapp,
    color: "text-green-500",
    hover:
      "hover:border-green-500 hover:bg-green-500/10 hover:shadow-[0_0_25px_#25d36640]",
  },
  {
    name: "Telegram",
    handle: "Join Channel",
    href: process.env.NEXT_PUBLIC_TELEGRAM_URL || "",
    icon: FaTelegram,
    color: "text-sky-400",
    hover:
      "hover:border-sky-400 hover:bg-sky-400/10 hover:shadow-[0_0_25px_#229ed940]",
  },
  {
    name: "LinkedIn",
    handle: "Connect With Us",
    href: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
    icon: FaLinkedinIn,
    color: "text-blue-400",
    hover:
      "hover:border-blue-400 hover:bg-blue-400/10 hover:shadow-[0_0_25px_#0a66c240]",
  },
  {
    name: "Spotify",
    handle: "Listen Now",
    href: process.env.NEXT_PUBLIC_SPOTIFY_URL || "",
    icon: FaSpotify,
    color: "text-green-400",
    hover:
      "hover:border-green-400 hover:bg-green-400/10 hover:shadow-[0_0_25px_#1db95440]",
  },
];

/* =========================================
   SIZE CONFIGURATION
========================================= */

const sizeClasses = {
  sm: "h-10 w-10 rounded-xl",
  md: "h-12 w-12 rounded-2xl",
  lg: "h-16 w-16 rounded-2xl",
};

const iconSizes = {
  sm: "text-lg",
  md: "text-xl",
  lg: "text-3xl",
};

const alignmentClasses = {
  left: "justify-start",
  center: "justify-center",
  right: "justify-end",
};

const titleAlignmentClasses = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

/* =========================================
   SOCIAL LINKS COMPONENT
========================================= */

export default function SocialLinks({
  variant = "icons",
  size = "md",
  alignment = "left",
  showTitle = false,
  className = "",
}: SocialLinksProps) {
  /* Display only configured social platforms */

  const activeLinks = socialLinks.filter(
    (social) => social.href.startsWith("https://")
  );

  if (activeLinks.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Mic Mein Mirchi social media"
      className={`w-full ${className}`}
    >
      {/* SECTION TITLE */}

      {showTitle && (
        <div
          className={`mb-8 ${titleAlignmentClasses[alignment]}`}
        >
          <span className="mb-3 inline-block rounded-full border border-red-500/20 bg-red-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-red-400">
            Stay Connected
          </span>

          <h3 className="text-2xl font-black text-white md:text-3xl">
            Follow The{" "}
            <span className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
              Mirchi
            </span>
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-neutral-400">
            More laughs. More punchlines. More Mirchi.
          </p>
        </div>
      )}

      {/* =====================================
          ICON VARIANT
      ===================================== */}

      {variant === "icons" && (
        <div
          className={`flex flex-wrap items-center gap-3 ${alignmentClasses[alignment]}`}
        >
          {activeLinks.map((social) => {
            const Icon = social.icon;

            return (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow Mic Mein Mirchi on ${social.name}`}
                className={`
                  group relative flex items-center justify-center
                  border border-white/10 bg-white/[0.05]
                  transition-all duration-300
                  hover:-translate-y-1
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-red-500
                  ${sizeClasses[size]}
                  ${social.hover}
                `}
              >
                <Icon
                  aria-hidden="true"
                  className={`
                    ${social.color}
                    ${iconSizes[size]}
                    transition-transform duration-300
                    group-hover:scale-110
                  `}
                />

                {/* TOOLTIP */}

                <span
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute -top-11 left-1/2
                    z-50 -translate-x-1/2 whitespace-nowrap
                    rounded-lg border border-white/10
                    bg-neutral-950 px-3 py-2
                    text-xs font-semibold text-white
                    opacity-0 shadow-xl
                    transition-all duration-300
                    group-hover:-translate-y-1
                    group-hover:opacity-100
                    group-focus-visible:opacity-100
                  "
                >
                  {social.name}
                </span>
              </a>
            );
          })}
        </div>
      )}

      {/* =====================================
          CARD VARIANT
      ===================================== */}

      {variant === "cards" && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {activeLinks.map((social) => {
            const Icon = social.icon;

            return (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit Mic Mein Mirchi on ${social.name}`}
                className={`
                  group relative flex items-center gap-4
                  overflow-hidden rounded-3xl
                  border border-white/10
                  bg-white/[0.04] p-5
                  transition-all duration-500
                  hover:-translate-y-1
                  focus-visible:outline-2
                  focus-visible:outline-red-500
                  ${social.hover}
                `}
              >
                {/* BACKGROUND GLOW */}

                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute -right-12 -top-12
                    h-32 w-32 rounded-full
                    bg-orange-500/10 blur-3xl
                    transition-opacity duration-500
                    group-hover:opacity-100
                  "
                />

                {/* SOCIAL ICON */}

                <div
                  className="
                    relative flex h-14 w-14 shrink-0
                    items-center justify-center
                    rounded-2xl border border-white/10
                    bg-white/[0.05]
                  "
                >
                  <Icon
                    aria-hidden="true"
                    className={`
                      text-2xl ${social.color}
                      transition-transform duration-300
                      group-hover:scale-110
                    `}
                  />
                </div>

                {/* PLATFORM INFORMATION */}

                <div className="relative min-w-0 flex-1">
                  <h4 className="text-lg font-bold text-white">
                    {social.name}
                  </h4>

                  <p className="mt-1 truncate text-sm text-neutral-400">
                    {social.handle}
                  </p>

                  <span className="mt-2 inline-block text-xs font-bold uppercase tracking-wider text-orange-400">
                    Connect Now
                  </span>
                </div>

                {/* ARROW */}

                <span
                  aria-hidden="true"
                  className="
                    text-xl text-neutral-500
                    transition-all duration-300
                    group-hover:-translate-y-1
                    group-hover:translate-x-1
                    group-hover:text-orange-400
                  "
                >
                  ↗
                </span>
              </a>
            );
          })}
        </div>
      )}

      {/* =====================================
          MINIMAL VARIANT
      ===================================== */}

      {variant === "minimal" && (
        <div
          className={`flex flex-wrap items-center gap-6 ${alignmentClasses[alignment]}`}
        >
          {activeLinks.map((social) => {
            const Icon = social.icon;

            return (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit our ${social.name} page`}
                title={social.name}
                className={`
                  ${social.color}
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:scale-125
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-red-500
                `}
              >
                <Icon
                  aria-hidden="true"
                  className={iconSizes[size]}
                />
              </a>
            );
          })}
        </div>
      )}
    </section>
  );
}