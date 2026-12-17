import { Mic2, Flame } from "lucide-react";

export default function Loading() {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-label="Loading Mic Mein Mirchi"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#080808] text-white"
    >
      {/* BACKGROUND EFFECTS */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* RED GLOW */}

        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-red-600/20 blur-[140px] motion-safe:animate-pulse" />

        {/* ORANGE GLOW */}

        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-orange-500/20 blur-[140px] motion-safe:animate-pulse" />

        {/* CENTER GLOW */}

        <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/10 blur-[120px]" />

        {/* GRID BACKGROUND */}

        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `
              linear-gradient(#ffffff 1px, transparent 1px),
              linear-gradient(90deg, #ffffff 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
          }}
        />

        {/* FLOATING PARTICLES */}

        {Array.from({ length: 20 }).map((_, index) => (
          <span
            key={index}
            className="absolute h-1 w-1 rounded-full bg-orange-400/60 motion-safe:animate-pulse"
            style={{
              left: `${(index * 37 + 11) % 100}%`,
              top: `${(index * 19 + 7) % 100}%`,
              animationDelay: `${index * 0.2}s`,
              animationDuration: `${2 + (index % 3)}s`,
            }}
          />
        ))}
      </div>

      {/* MAIN LOADING CONTENT */}

      <div className="relative z-10 flex w-full max-w-xl flex-col items-center px-6 text-center">

        {/* ANIMATED LOGO */}

        <div
          aria-hidden="true"
          className="relative mb-12 flex h-40 w-40 items-center justify-center sm:h-48 sm:w-48"
        >
          {/* OUTER RING */}

          <div className="absolute inset-0 rounded-full border border-red-500/20" />

          {/* ROTATING RING */}

          <div className="absolute inset-0 rounded-full border-4 border-transparent border-r-orange-500 border-t-red-500 motion-safe:animate-spin" />

          {/* INNER ROTATING RING */}

          <div
            className="absolute inset-3 rounded-full border-2 border-transparent border-b-yellow-400 border-l-orange-500 motion-safe:animate-spin"
            style={{
              animationDuration: "3s",
              animationDirection: "reverse",
            }}
          />

          {/* PULSING RING */}

          <div className="absolute inset-6 rounded-full border border-orange-500/30 motion-safe:animate-pulse" />

          {/* MICROPHONE CONTAINER */}

          <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-white/10 bg-gradient-to-br from-red-600 via-red-700 to-orange-600 shadow-[0_0_60px_rgba(239,68,68,0.45)] sm:h-28 sm:w-28">

            <Mic2
              className="h-12 w-12 text-white motion-safe:animate-pulse sm:h-14 sm:w-14"
              strokeWidth={1.8}
            />

            {/* FIRE ICON */}

            <div className="absolute -right-3 -top-3 flex h-10 w-10 items-center justify-center rounded-full border border-orange-400/40 bg-[#181008] shadow-[0_0_25px_rgba(249,115,22,0.6)]">

              <Flame className="h-6 w-6 text-orange-400 motion-safe:animate-bounce" />

            </div>
          </div>
        </div>

        {/* BRAND LABEL */}

        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/5 px-5 py-2">

          <span className="h-2 w-2 rounded-full bg-orange-500 motion-safe:animate-pulse" />

          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-orange-400 sm:text-xs">
            Stand-Up Comedy
          </span>

        </div>

        {/* WEBSITE TITLE */}

        <h1 className="text-4xl font-black uppercase leading-none tracking-tight sm:text-6xl md:text-7xl">

          <span className="block text-white">
            Mic Mein
          </span>

          <span className="mt-2 block bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 bg-clip-text italic text-transparent">
            Mirchi
          </span>

        </h1>

        {/* TAGLINE */}

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400 sm:text-sm">
          Sach Bhi, Satire Bhi, Mirchi Bhi!
        </p>

        {/* DECORATIVE DIVIDER */}

        <div
          aria-hidden="true"
          className="mt-8 flex items-center gap-3"
        >
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-red-500" />

          <Flame className="h-5 w-5 text-orange-500" />

          <div className="h-px w-16 bg-gradient-to-l from-transparent to-red-500" />
        </div>

        {/* LOADING PROGRESS */}

        <div className="mt-10 w-full max-w-xs">

          <div className="mb-3 flex items-center justify-between">

            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
              Preparing the stage
            </span>

            <span className="text-xs font-bold text-orange-400">
              Loading...
            </span>

          </div>

          {/* INDETERMINATE PROGRESS BAR */}

          <div
            aria-hidden="true"
            className="relative h-1.5 w-full overflow-hidden rounded-full bg-white/10"
          >
            <div
              className="absolute h-full w-1/3 rounded-full bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 shadow-[0_0_15px_rgba(249,115,22,0.8)] motion-safe:animate-[mirchi-loading_1.6s_ease-in-out_infinite]"
            />
          </div>

        </div>

        {/* ANIMATED LOADING DOTS */}

        <div
          aria-hidden="true"
          className="mt-7 flex items-center gap-2"
        >
          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              className="h-2 w-2 rounded-full bg-orange-500 motion-safe:animate-bounce"
              style={{
                animationDelay: `${dot * 0.15}s`,
              }}
            />
          ))}
        </div>

        {/* LOADING MESSAGE */}

        <p className="mt-6 text-sm font-medium text-neutral-500">
          Good things take time. Great punchlines too!
        </p>

      </div>

      {/* FOOTER BRANDING */}

      <div className="absolute bottom-8 left-0 w-full px-4 text-center">

        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-600">
          Mic Mein Mirchi
        </p>

        <p className="mt-2 text-xs text-neutral-700">
          Created by Abhishek Shrivastava
        </p>

      </div>

      {/* CUSTOM ANIMATION */}

      <style>{`
        @keyframes mirchi-loading {
          0% {
            left: -35%;
          }

          100% {
            left: 100%;
          }
        }
      `}</style>

    </main>
  );
}