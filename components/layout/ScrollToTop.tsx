
"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Flame } from "lucide-react";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track scroll position and progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;

      const scrollHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const progress =
        scrollHeight > 0
          ? (scrollTop / scrollHeight) * 100
          : 0;

      setScrollProgress(
        Math.min(100, Math.max(0, progress))
      );

      setIsVisible(scrollTop > 300);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Scroll to the top
  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "instant" : "smooth",
    });
  };

  // Circular progress configuration
  const radius = 27;
  const circumference = 2 * Math.PI * radius;

  const strokeDashoffset =
    circumference -
    (scrollProgress / 100) * circumference;

  return (
    <div
      className={`
        fixed bottom-6 right-5 z-50
        transition-all duration-500
        motion-reduce:transition-none
        sm:bottom-8 sm:right-8
        ${
          isVisible
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-10 scale-75 opacity-0"
        }
      `}
      aria-hidden={!isVisible}
    >
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        tabIndex={isVisible ? 0 : -1}
        className="
          group relative flex h-14 w-14
          cursor-pointer items-center justify-center
          rounded-full border border-orange-500/40
          bg-neutral-950
          shadow-[0_0_25px_rgba(249,115,22,0.25)]
          transition-all duration-300
          hover:scale-110
          hover:border-yellow-400
          hover:shadow-[0_0_35px_rgba(239,68,68,0.6)]
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-yellow-400
          active:scale-95
          motion-reduce:transform-none
          motion-reduce:transition-none
          sm:h-16 sm:w-16
        "
      >
        {/* Circular Scroll Progress */}

        <svg
          viewBox="0 0 64 64"
          className="
            pointer-events-none absolute inset-0
            h-full w-full -rotate-90
          "
          aria-hidden="true"
        >
          {/* Background Circle */}

          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="2.5"
          />

          {/* Progress Gradient */}

          <defs>
            <linearGradient
              id="scroll-progress-gradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop
                offset="0%"
                stopColor="#ef4444"
              />

              <stop
                offset="50%"
                stopColor="#f97316"
              />

              <stop
                offset="100%"
                stopColor="#facc15"
              />
            </linearGradient>
          </defs>

          {/* Progress Circle */}

          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="url(#scroll-progress-gradient)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="
              transition-all duration-150
              motion-reduce:transition-none
            "
          />
        </svg>

        {/* Inner Gradient Background */}

        <span
          className="
            absolute inset-[7px] rounded-full
            bg-gradient-to-br
            from-red-600 via-orange-600 to-yellow-500
            opacity-90 transition-opacity
            duration-300 group-hover:opacity-100
          "
        />

        {/* Arrow Icon */}

        <ArrowUp
          size={25}
          strokeWidth={2.5}
          aria-hidden="true"
          className="
            relative z-10 text-white
            transition-transform duration-300
            group-hover:-translate-y-1
            motion-reduce:transform-none
          "
        />

        {/* Decorative Flame Icon */}

        <span
          className="
            absolute -right-1 -top-1
            flex h-5 w-5 items-center justify-center
            rounded-full border border-orange-400/40
            bg-neutral-950 shadow-lg
          "
          aria-hidden="true"
        >
          <Flame
            size={12}
            className="fill-orange-500 text-yellow-400"
          />
        </span>

        {/* Tooltip */}

        <span
          aria-hidden="true"
          className="
            pointer-events-none absolute right-full
            mr-4 hidden whitespace-nowrap
            rounded-xl border border-orange-500/30
            bg-neutral-950 px-4 py-2
            text-xs font-bold uppercase
            tracking-widest text-orange-400
            opacity-0 shadow-xl
            transition-all duration-300
            group-hover:opacity-100
            group-focus-visible:opacity-100
            sm:block
          "
        >
          Back to Top

          <span
            className="
              absolute -right-1.5 top-1/2
              h-3 w-3 -translate-y-1/2 rotate-45
              border-r border-t border-orange-500/30
              bg-neutral-950
            "
          />
        </span>
      </button>
    </div>
  );
}
