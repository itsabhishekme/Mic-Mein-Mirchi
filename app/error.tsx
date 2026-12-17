"use client";

import { useEffect } from "react";
import Link from "next/link";

import {
  AlertTriangle,
  ArrowLeft,
  RefreshCw,
  Home,
  Mic,
  Flame,
  MessageCircle,
  Headphones,
} from "lucide-react";

interface ErrorPageProps {
  error: Error & {
    digest?: string;
  };
  reset: () => void;
}

export default function ErrorPage({
  error,
  reset,
}: ErrorPageProps) {
  useEffect(() => {
    console.error("Mic Mein Mirchi Error:", error);
  }, [error]);

  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#080808] px-6 py-24 text-white">

      {/* BACKGROUND EFFECTS */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-0 top-0 h-[450px] w-[450px] rounded-full bg-red-600/10 blur-[150px]" />

        <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-orange-500/10 blur-[150px]" />

        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-500/5 blur-[150px]" />

        {/* GRID PATTERN */}

        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      {/* MAIN CONTAINER */}

      <div className="relative mx-auto w-full max-w-4xl text-center">

        {/* BRAND BADGE */}

        <div className="mb-10 inline-flex items-center gap-3 rounded-full border border-red-500/20 bg-red-500/10 px-6 py-3">

          <Mic className="h-5 w-5 text-red-500" />

          <span className="text-xs font-bold uppercase tracking-[0.3em] text-orange-400 sm:text-sm">
            Mic Mein Mirchi
          </span>

          <Flame className="h-5 w-5 text-orange-500" />

        </div>

        {/* ERROR ICON */}

        <div className="relative mx-auto mb-10 flex h-32 w-32 items-center justify-center sm:h-40 sm:w-40">

          <div className="absolute inset-0 animate-pulse rounded-full bg-red-500/20 blur-2xl motion-reduce:animate-none" />

          <div className="relative flex h-full w-full items-center justify-center rounded-[2.5rem] border border-red-500/30 bg-gradient-to-br from-red-500/20 to-orange-500/5 shadow-2xl">

            <AlertTriangle
              className="h-16 w-16 text-orange-500 sm:h-20 sm:w-20"
              strokeWidth={1.5}
            />

          </div>

        </div>

        {/* ERROR LABEL */}

        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2">

          <span className="relative flex h-2.5 w-2.5">

            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75 motion-reduce:animate-none" />

            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />

          </span>

          <span className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
            Unexpected Error
          </span>

        </div>

        {/* MAIN HEADING */}

        <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-7xl lg:text-8xl">

          Oops!

          <span className="mt-2 block bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
            Mic Gir Gaya!
          </span>

        </h1>

        {/* SUBHEADING */}

        <h2 className="mt-6 text-xl font-bold text-neutral-200 sm:text-3xl">
          Even Comedy Has Technical Glitches.
        </h2>

        {/* DESCRIPTION */}

        <p
          role="alert"
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg"
        >
          Something unexpected happened behind the scenes.
          Looks like our website missed its punchline.
          Try again or return to the homepage to continue
          enjoying the laughter, humour and mirchi.
        </p>

        {/* PUNCHLINE */}

        <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-orange-500/15 bg-gradient-to-br from-orange-500/10 to-transparent p-6 sm:p-8">

          <MessageCircle
            aria-hidden="true"
            className="mx-auto mb-4 h-8 w-8 text-orange-400"
          />

          <p className="text-lg font-semibold italic leading-relaxed text-orange-300 sm:text-xl">
            &quot;Comedy mein timing aur website mein
            coding — dono galat ho jaayein, toh
            error pakka hai!&quot;
          </p>

          <p className="mt-4 text-xs font-bold uppercase tracking-[0.25em] text-neutral-500">
            — Mic Mein Mirchi
          </p>

        </div>

        {/* ACTION BUTTONS */}

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">

          {/* RETRY BUTTON */}

          <button
            type="button"
            onClick={() => reset()}
            className="group inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold text-white shadow-xl shadow-red-500/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-red-500/40 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400 motion-reduce:transform-none sm:w-auto"
          >
            <RefreshCw className="h-5 w-5 transition-transform duration-500 group-hover:rotate-180 motion-reduce:transform-none" />

            Try Again
          </button>

          {/* HOME BUTTON */}

          <Link
            href="/"
            className="group inline-flex w-full items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-8 py-4 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400 motion-reduce:transform-none sm:w-auto"
          >
            <Home className="h-5 w-5 transition-colors group-hover:text-orange-400" />

            Back to Home
          </Link>

        </div>

        {/* SUPPORT SECTION */}

        <div className="mx-auto mt-12 max-w-xl border-t border-white/10 pt-8">

          <p className="mb-4 text-sm text-neutral-500">
            Still experiencing problems?
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-300 transition-colors hover:text-orange-400"
            >
              <Headphones className="h-4 w-4" />

              Contact Support
            </Link>

            <button
              type="button"
              onClick={() => {
                if (window.history.length > 1) {
                  window.history.back();
                } else {
                  window.location.assign("/");
                }
              }}
              className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-neutral-300 transition-colors hover:text-orange-400"
            >
              <ArrowLeft className="h-4 w-4" />

              Go Back
            </button>

          </div>

        </div>

        {/* ERROR REFERENCE */}

        {error.digest && (
          <div className="mt-10">

            <span className="inline-block max-w-full break-all rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 font-mono text-xs text-neutral-500">
              Error Reference: {error.digest}
            </span>

          </div>
        )}

        {/* DEVELOPMENT ERROR DETAILS */}

        {process.env.NODE_ENV === "development" && (
          <details className="mx-auto mt-8 max-w-2xl rounded-2xl border border-red-500/20 bg-red-500/5 p-5 text-left">

            <summary className="cursor-pointer text-sm font-semibold text-red-400">
              Developer Error Details
            </summary>

            <pre className="mt-4 max-h-64 overflow-auto whitespace-pre-wrap break-words text-xs leading-relaxed text-neutral-400">
              {error.message}
            </pre>

          </details>
        )}

        {/* BRAND TAGLINE */}

        <div className="mt-16">

          <div className="mb-4 flex items-center justify-center gap-3">

            <div className="h-px w-12 bg-gradient-to-r from-transparent to-orange-500" />

            <Flame className="h-6 w-6 text-orange-500" />

            <div className="h-px w-12 bg-gradient-to-l from-transparent to-orange-500" />

          </div>

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-neutral-500">
            Sach Bhi, Satire Bhi, Mirchi Bhi!
          </p>

          <p className="mt-4 text-xs text-neutral-600">
            © {new Date().getFullYear()} Mic Mein Mirchi.
            All Rights Reserved.
          </p>

        </div>

      </div>

    </main>
  );
}