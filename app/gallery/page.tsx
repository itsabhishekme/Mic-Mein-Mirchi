
"use client";

import Image from "next/image";

import {
  useEffect,
  useMemo,
  useState,
  useCallback,
} from "react";

import {
  ArrowDown,
  ArrowUpRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Flame,
  ImageIcon,
  Images,
  Mic2,
  Search,
  Smile,
  Sparkles,
  Users,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";


// ==================================================
// TYPES
// ==================================================

type GalleryImage = {
  id: number;
  title: string;
  description: string;
  category: string;
  image: string;
  emoji: string;
  gradient: string;
  featured?: boolean;
};


// ==================================================
// GALLERY CATEGORIES
// ==================================================

const categories = [
  "All Photos",
  "Stand-Up Comedy",
  "Solo Comedy",
  "Duet Comedy",
  "Comedy Club",
  "Behind the Scenes",
  "Special Moments",
  "Creative Posters",
];


// ==================================================
// GALLERY DATA
// ==================================================

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    title: "Mic Mein Mirchi — The Stage",
    description:
      "Where everyday stories become extraordinary punchlines.",
    category: "Stand-Up Comedy",
    image: "/images/gallery/comedy-stage.webp",
    emoji: "🎙️",
    gradient: "from-red-950 via-neutral-900 to-black",
    featured: true,
  },
  {
    id: 2,
    title: "Desi Comedy Night",
    description:
      "An evening dedicated to desi humour and relatable stories.",
    category: "Solo Comedy",
    image: "/images/gallery/desi-comedy.webp",
    emoji: "😂",
    gradient: "from-orange-950 via-neutral-900 to-black",
  },
  {
    id: 3,
    title: "Double Mic, Double Mirchi",
    description:
      "Two comedians, two perspectives and twice the laughter.",
    category: "Duet Comedy",
    image: "/images/gallery/duet-comedy.webp",
    emoji: "🎤",
    gradient: "from-purple-950 via-neutral-900 to-black",
  },
  {
    id: 4,
    title: "The Comedy Club",
    description:
      "The warm lights, the microphone and the magic of comedy.",
    category: "Comedy Club",
    image: "/images/gallery/comedy-club.webp",
    emoji: "🎭",
    gradient: "from-amber-950 via-neutral-900 to-black",
  },
  {
    id: 5,
    title: "Before the Punchline",
    description:
      "A glimpse into the creative process before the performance.",
    category: "Behind the Scenes",
    image: "/images/gallery/behind-the-scenes.webp",
    emoji: "🎬",
    gradient: "from-blue-950 via-neutral-900 to-black",
  },
  {
    id: 6,
    title: "Laughter Without Limits",
    description:
      "Celebrating the little moments that make life entertaining.",
    category: "Special Moments",
    image: "/images/gallery/laughter-moments.webp",
    emoji: "🤣",
    gradient: "from-yellow-950 via-neutral-900 to-black",
  },
  {
    id: 7,
    title: "Sach Bhi, Satire Bhi, Mirchi Bhi",
    description:
      "The official creative identity of Mic Mein Mirchi.",
    category: "Creative Posters",
    image: "/images/gallery/official-poster.webp",
    emoji: "🌶️",
    gradient: "from-red-950 via-orange-950 to-black",
  },
  {
    id: 8,
    title: "The Spotlight",
    description:
      "One microphone, one stage and countless stories.",
    category: "Stand-Up Comedy",
    image: "/images/gallery/spotlight.webp",
    emoji: "💡",
    gradient: "from-rose-950 via-neutral-900 to-black",
  },
  {
    id: 9,
    title: "Comedy Conversations",
    description:
      "Everyday conversations transformed into comedy.",
    category: "Duet Comedy",
    image: "/images/gallery/comedy-conversations.webp",
    emoji: "😄",
    gradient: "from-pink-950 via-neutral-900 to-black",
  },
  {
    id: 10,
    title: "The Midnight Comedy Club",
    description:
      "A cinematic collection inspired by classic comedy clubs.",
    category: "Comedy Club",
    image: "/images/gallery/midnight-comedy.webp",
    emoji: "🌙",
    gradient: "from-indigo-950 via-neutral-900 to-black",
  },
  {
    id: 11,
    title: "Writing the Next Punchline",
    description:
      "Behind every joke is an idea waiting to be discovered.",
    category: "Behind the Scenes",
    image: "/images/gallery/writing-punchlines.webp",
    emoji: "📝",
    gradient: "from-emerald-950 via-neutral-900 to-black",
  },
  {
    id: 12,
    title: "Mic Mein Mirchi Originals",
    description:
      "A creative celebration of original desi entertainment.",
    category: "Creative Posters",
    image: "/images/gallery/comedy-originals.webp",
    emoji: "🔥",
    gradient: "from-orange-950 via-red-950 to-black",
  },
  {
    id: 13,
    title: "The Art of Observation",
    description:
      "Finding humour in the ordinary details of everyday life.",
    category: "Solo Comedy",
    image: "/images/gallery/solo-performance.webp",
    emoji: "🎙️",
    gradient: "from-cyan-950 via-neutral-900 to-black",
  },
  {
    id: 14,
    title: "When the Audience Laughs",
    description:
      "Celebrating the connection between comedy and its audience.",
    category: "Special Moments",
    image: "/images/gallery/audience-laughter.webp",
    emoji: "👏",
    gradient: "from-violet-950 via-neutral-900 to-black",
  },
  {
    id: 15,
    title: "The Mirchi Experience",
    description:
      "A visual journey through the world of Mic Mein Mirchi.",
    category: "Creative Posters",
    image: "/images/gallery/mirchi-experience.webp",
    emoji: "🌶️",
    gradient: "from-red-950 via-neutral-900 to-black",
  },
  {
    id: 16,
    title: "The Final Punchline",
    description:
      "Every performance ends with another reason to laugh.",
    category: "Stand-Up Comedy",
    image: "/images/gallery/final-punchline.webp",
    emoji: "✨",
    gradient: "from-amber-950 via-neutral-900 to-black",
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
// GALLERY IMAGE COMPONENT
// ==================================================

function GalleryPhoto({
  photo,
  priority = false,
  zoomed = false,
  lightbox = false,
}: {
  photo: GalleryImage;
  priority?: boolean;
  zoomed?: boolean;
  lightbox?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-gradient-to-br ${photo.gradient}`}
    >
      {!failed ? (
        <Image
          src={photo.image}
          alt={photo.title}
          fill
          priority={priority}
          sizes={
            lightbox
              ? "100vw"
              : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          }
          onError={() => setFailed(true)}
          className={`transition-transform duration-700 ${
            lightbox ? "object-contain" : "object-cover"
          } ${
            zoomed
              ? "scale-150"
              : lightbox
                ? "scale-100"
                : "scale-100 group-hover:scale-110"
          }`}
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-6">

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(249,115,22,0.12),transparent_70%)]" />

          <div className="absolute h-40 w-40 rounded-full border border-orange-500/15" />

          <div className="absolute h-56 w-56 rounded-full border border-orange-500/10" />

          <span
            aria-hidden="true"
            className="relative text-7xl sm:text-8xl"
          >
            {photo.emoji}
          </span>

          <span className="relative text-[10px] font-black uppercase tracking-[0.3em] text-orange-400">
            Mic Mein Mirchi
          </span>

          <span className="relative text-xs text-neutral-400">
            Photo coming soon
          </span>

        </div>
      )}
    </div>
  );
}


// ==================================================
// MAIN GALLERY PAGE
// ==================================================

export default function GalleryPage() {
  const reducedMotion = useReducedMotion();

  const [activeCategory, setActiveCategory] =
    useState("All Photos");

  const [searchQuery, setSearchQuery] =
    useState("");

  const [visibleCount, setVisibleCount] =
    useState(9);

  const [selectedImageId, setSelectedImageId] =
    useState<number | null>(null);

  const [zoomed, setZoomed] =
    useState(false);


  // ==================================================
  // FEATURED IMAGE
  // ==================================================

  const featuredImage =
    galleryImages.find((image) => image.featured) ??
    galleryImages[0];


  // ==================================================
  // FILTER GALLERY
  // ==================================================

  const filteredImages = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return galleryImages.filter((image) => {
      const categoryMatch =
        activeCategory === "All Photos" ||
        image.category === activeCategory;

      const searchMatch =
        image.title.toLowerCase().includes(query) ||
        image.description.toLowerCase().includes(query) ||
        image.category.toLowerCase().includes(query);

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, searchQuery]);


  // ==================================================
  // LIGHTBOX COLLECTION
  // ==================================================

  const lightboxImages = useMemo(() => {
    if (selectedImageId === null) {
      return filteredImages;
    }

    const containsSelectedImage = filteredImages.some(
      (image) => image.id === selectedImageId
    );

    return containsSelectedImage
      ? filteredImages
      : galleryImages;
  }, [filteredImages, selectedImageId]);


  const selectedIndex = lightboxImages.findIndex(
    (image) => image.id === selectedImageId
  );


  const selectedImage =
    selectedIndex >= 0
      ? lightboxImages[selectedIndex]
      : null;


  // ==================================================
  // LIGHTBOX FUNCTIONS
  // ==================================================

  const openLightbox = (id: number) => {
    setZoomed(false);
    setSelectedImageId(id);
  };


  const closeLightbox = useCallback(() => {
    setSelectedImageId(null);
    setZoomed(false);
  }, []);


  const navigateImage = useCallback(
    (direction: number) => {
      if (lightboxImages.length === 0) return;

      const nextIndex =
        (
          selectedIndex +
          direction +
          lightboxImages.length
        ) % lightboxImages.length;

      setSelectedImageId(
        lightboxImages[nextIndex].id
      );

      setZoomed(false);
    },
    [lightboxImages, selectedIndex]
  );


  // ==================================================
  // MODAL KEYBOARD ACCESSIBILITY
  // ==================================================

  const isLightboxOpen = selectedImageId !== null;

  useEffect(() => {
    if (!isLightboxOpen) return;

    const previousOverflow =
      document.body.style.overflow;

    const previousFocus =
      document.activeElement as HTMLElement | null;

    document.body.style.overflow = "hidden";

    document
      .getElementById("gallery-close-button")
      ?.focus();

    return () => {
      document.body.style.overflow =
        previousOverflow;

      previousFocus?.focus();
    };
  }, [isLightboxOpen]);


  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        navigateImage(-1);
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        navigateImage(1);
      }

      if (event.key === "Tab") {
        const dialog =
          document.getElementById("gallery-lightbox");

        const buttons =
          dialog?.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [tabindex="0"]'
          );

        if (!buttons?.length) return;

        const first = buttons[0];
        const last = buttons[buttons.length - 1];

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

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [
    isLightboxOpen,
    closeLightbox,
    navigateImage,
  ]);


  // ==================================================
  // PAGE
  // ==================================================

  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">


      {/* =============================================
          HERO SECTION
      ============================================= */}

      <section className="relative isolate overflow-hidden">

        <div className="absolute inset-0 -z-10 bg-[#080808]" />

        <div className="absolute -left-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-red-700/20 blur-[160px]" />

        <div className="absolute -right-40 bottom-0 -z-10 h-[500px] w-[500px] rounded-full bg-orange-600/15 blur-[160px]" />

        <div
          className="absolute inset-0 -z-10 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
            backgroundSize: "45px 45px",
          }}
        />

        <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-16 px-6 py-24 lg:grid-cols-2 lg:px-12">


          {/* HERO CONTENT */}

          <motion.div
            initial={
              reducedMotion ? false : "hidden"
            }
            animate="visible"
            variants={fadeUp}
            transition={{ duration: 0.7 }}
          >

            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-3">

              <Camera className="h-5 w-5 text-orange-500" />

              <span className="text-xs font-black uppercase tracking-[0.25em] text-orange-400">
                Mic Mein Mirchi
              </span>

            </div>

            <h1 className="text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl xl:text-8xl">

              BEYOND

              <span className="mt-2 block bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
                THE MIC.
              </span>

            </h1>

            <p className="mt-8 max-w-xl text-lg leading-relaxed text-neutral-400">

              Every stage has a story. Every photograph
              captures a moment. Explore the creative
              world, comedy performances and memories
              behind Mic Mein Mirchi.

            </p>

            <p className="mt-5 text-xl font-bold text-orange-400">

              हर तस्वीर में एक कहानी,
              हर कहानी में थोड़ी मिर्ची!

            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="#gallery-collection"
                className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold transition hover:scale-105"
              >

                <Images className="h-5 w-5" />

                Explore Gallery

                <ArrowDown className="h-5 w-5 transition group-hover:translate-y-1" />

              </a>

              <button
                type="button"
                onClick={() =>
                  openLightbox(featuredImage.id)
                }
                className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-8 py-4 font-bold transition hover:border-orange-500 hover:bg-orange-500/10"
              >

                <Sparkles className="h-5 w-5 text-orange-400" />

                Featured Photo

              </button>

            </div>

          </motion.div>


          {/* HERO FEATURED IMAGE */}

          <motion.div
            initial={
              reducedMotion
                ? false
                : { opacity: 0, scale: 0.9 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >

            <div className="absolute -inset-5 rounded-[3rem] bg-gradient-to-br from-orange-500/20 to-red-600/10 blur-3xl" />

            <button
              type="button"
              onClick={() =>
                openLightbox(featuredImage.id)
              }
              aria-label={`View ${featuredImage.title}`}
              className="group relative block aspect-[4/5] max-h-[530px] w-full overflow-hidden rounded-[2.5rem] border border-orange-500/20 shadow-2xl"
            >

              <GalleryPhoto
                key={featuredImage.id}
                photo={featuredImage}
                priority
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />

              <div className="absolute left-6 top-6 flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-xs font-black uppercase tracking-widest">

                <Flame className="h-4 w-4" />

                Spotlight

              </div>

              <div className="absolute bottom-0 left-0 right-0 p-8 text-left">

                <p className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-orange-400">

                  Featured Collection

                </p>

                <h2 className="text-3xl font-black sm:text-4xl">

                  {featuredImage.title}

                </h2>

                <p className="mt-3 text-sm text-neutral-300">

                  {featuredImage.description}

                </p>

              </div>

              <div className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/40 backdrop-blur-md transition group-hover:bg-orange-600">

                <ZoomIn className="h-6 w-6" />

              </div>

            </button>

          </motion.div>

        </div>

      </section>


      {/* =============================================
          GALLERY HIGHLIGHTS
      ============================================= */}

      <section className="border-y border-white/10 bg-white/[0.025]">

        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-6 py-8 lg:grid-cols-4">

          {[
            {
              icon: Camera,
              title: `${galleryImages.length} Photos`,
              description: "Creative Collection",
            },
            {
              icon: Mic2,
              title: "Stand-Up",
              description: "Stage Moments",
            },
            {
              icon: Users,
              title: "Duet Comedy",
              description: "Double Entertainment",
            },
            {
              icon: Clapperboard,
              title: "Behind the Scenes",
              description: "Creative Journey",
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

                  <h3 className="text-sm font-black sm:text-base">

                    {item.title}

                  </h3>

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
          GALLERY COLLECTION
      ============================================= */}

      <section
        id="gallery-collection"
        className="mx-auto max-w-7xl scroll-mt-28 px-6 py-24 lg:px-12"
      >


        {/* SECTION HEADING */}

        <motion.div
          initial={
            reducedMotion ? false : "hidden"
          }
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >

          <div className="mb-5 flex items-center gap-3">

            <span className="h-[2px] w-12 bg-orange-500" />

            <span className="text-sm font-black uppercase tracking-[0.25em] text-orange-400">

              Visual Collection

            </span>

          </div>

          <h2 className="text-5xl font-black tracking-tight sm:text-7xl">

            Comedy

            <span className="ml-3 bg-gradient-to-r from-red-500 to-orange-400 bg-clip-text text-transparent">

              Gallery.

            </span>

          </h2>

          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-400">

            Explore the stage, the creativity, the
            personalities and the memorable moments
            behind every punchline.

          </p>

        </motion.div>


        {/* SEARCH AND RESULT COUNT */}

        <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

          <div className="relative w-full max-w-lg">

            <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-500" />

            <input
              type="text"
              aria-label="Search gallery photos"
              placeholder="Search gallery photos..."
              value={searchQuery}
              onChange={(event) => {
                setSearchQuery(event.target.value);
                setVisibleCount(9);
              }}
              className="w-full rounded-2xl border border-white/10 bg-white/[0.04] py-4 pl-14 pr-12 text-white outline-none transition placeholder:text-neutral-600 focus:border-orange-500"
            />

            {searchQuery && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => {
                  setSearchQuery("");
                  setVisibleCount(9);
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
                filteredImages.length
              )}

            </span>

            {" "}of {filteredImages.length} photos

          </p>

        </div>


        {/* CATEGORY FILTERS */}

        <div className="mb-12 flex flex-wrap gap-3">

          {categories.map((category) => (
            <button
              type="button"
              key={category}
              aria-pressed={
                activeCategory === category
              }
              onClick={() => {
                setActiveCategory(category);
                setVisibleCount(9);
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


        {/* GALLERY GRID */}

        <motion.div
          layout={!reducedMotion}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >

          <AnimatePresence>

            {filteredImages
              .slice(0, visibleCount)
              .map((photo, index) => (

                <motion.article
                  layout={!reducedMotion}
                  key={photo.id}
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, y: 25 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.35,
                    delay: reducedMotion
                      ? 0
                      : Math.min(index * 0.04, 0.2),
                  }}
                  className="group overflow-hidden rounded-[2rem] border border-white/10 bg-neutral-950 transition duration-500 hover:border-orange-500/40 hover:shadow-2xl hover:shadow-orange-500/5"
                >


                  {/* GALLERY PHOTO */}

                  <button
                    type="button"
                    onClick={() =>
                      openLightbox(photo.id)
                    }
                    aria-label={`View ${photo.title}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden"
                  >

                    <GalleryPhoto photo={photo} />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                    <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/50 px-4 py-2 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md">

                      {photo.category}

                    </div>

                    <div className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40 backdrop-blur-md transition group-hover:bg-orange-600">

                      <ZoomIn className="h-5 w-5" />

                    </div>

                    {photo.featured && (

                      <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-red-600 px-3 py-2 text-xs font-bold">

                        <Flame className="h-4 w-4" />

                        Featured

                      </div>

                    )}

                  </button>


                  {/* PHOTO INFORMATION */}

                  <div className="p-6">

                    <h3 className="text-xl font-black leading-snug transition group-hover:text-orange-400">

                      {photo.title}

                    </h3>

                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-500">

                      {photo.description}

                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-5">

                      <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-400">

                        <Camera className="h-4 w-4" />

                        MMM Gallery

                      </span>

                      <button
                        type="button"
                        aria-label={`Open ${photo.title}`}
                        onClick={() =>
                          openLightbox(photo.id)
                        }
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

        {filteredImages.length === 0 && (

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.025] px-6 py-20 text-center">

            <ImageIcon className="mx-auto mb-6 h-16 w-16 text-neutral-600" />

            <h3 className="text-3xl font-black">

              No Photos Found

            </h3>

            <p className="mt-4 text-neutral-500">

              Try searching for another photo or category.

            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All Photos");
                setVisibleCount(9);
              }}
              className="mt-8 rounded-full bg-orange-500 px-7 py-3 font-bold text-black transition hover:bg-orange-400"
            >

              Reset Filters

            </button>

          </div>

        )}


        {/* LOAD MORE */}

        {visibleCount < filteredImages.length && (

          <div className="mt-14 text-center">

            <button
              type="button"
              onClick={() =>
                setVisibleCount(
                  (previous) => previous + 6
                )
              }
              className="group inline-flex items-center gap-3 rounded-full border border-orange-500/40 bg-orange-500/5 px-9 py-4 font-bold text-orange-400 transition hover:bg-orange-500 hover:text-black"
            >

              Load More Photos

              <ArrowDown className="h-5 w-5 transition group-hover:translate-y-1" />

            </button>

          </div>

        )}

      </section>


      {/* =============================================
          GALLERY COLLECTIONS
      ============================================= */}

      <section className="border-y border-white/10 bg-neutral-950">

        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-12">

          <div className="mx-auto mb-14 max-w-3xl text-center">

            <p className="mb-5 text-sm font-black uppercase tracking-[0.25em] text-orange-400">

              Discover More

            </p>

            <h2 className="text-4xl font-black sm:text-6xl">

              Moments Behind

              <span className="block text-orange-500">

                The Laughter.

              </span>

            </h2>

            <p className="mt-6 leading-relaxed text-neutral-400">

              Different perspectives, creative moments
              and the journey behind the microphone.

            </p>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {[
              {
                icon: Mic2,
                title: "On The Stage",
                category: "Stand-Up Comedy",
                description:
                  "Spotlights, microphones and memorable performances.",
              },
              {
                icon: Users,
                title: "Comedy Together",
                category: "Duet Comedy",
                description:
                  "Two voices bringing different stories to the stage.",
              },
              {
                icon: Clapperboard,
                title: "Behind The Mic",
                category: "Behind the Scenes",
                description:
                  "Discover the ideas and creativity behind the comedy.",
              },
              {
                icon: Sparkles,
                title: "Creative Identity",
                category: "Creative Posters",
                description:
                  "Original artwork, posters and visual storytelling.",
              },
            ].map((collection) => {
              const Icon = collection.icon;

              return (
                <a
                  key={collection.title}
                  href="#gallery-collection"
                  onClick={() => {
                    setActiveCategory(
                      collection.category
                    );
                    setSearchQuery("");
                    setVisibleCount(9);
                  }}
                  className="group rounded-[2rem] border border-white/10 bg-white/[0.025] p-7 transition duration-300 hover:border-orange-500/40 hover:bg-orange-500/5"
                >

                  <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10">

                    <Icon className="h-8 w-8 text-orange-500" />

                  </div>

                  <h3 className="text-xl font-black">

                    {collection.title}

                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-neutral-500">

                    {collection.description}

                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-bold text-orange-400">

                    View Collection

                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1" />

                  </div>

                </a>
              );
            })}

          </div>

        </div>

      </section>


      {/* =============================================
          CLOSING MESSAGE
      ============================================= */}

      <section className="relative overflow-hidden bg-gradient-to-br from-red-950/40 via-neutral-950 to-orange-950/30 px-6 py-24">

        <div className="absolute -left-20 top-0 h-72 w-72 rounded-full bg-red-600/20 blur-[120px]" />

        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-orange-600/20 blur-[120px]" />

        <motion.div
          initial={
            reducedMotion ? false : "hidden"
          }
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="relative mx-auto max-w-4xl text-center"
        >

          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-[1.75rem] border border-orange-500/30 bg-orange-500/10">

            <Smile className="h-10 w-10 text-orange-500" />

          </div>

          <p className="mb-6 text-sm font-black uppercase tracking-[0.3em] text-orange-400">

            Mic Mein Mirchi

          </p>

          <blockquote className="text-3xl font-black leading-relaxed sm:text-5xl">

            “Every Picture Has a Story.

            <span className="block bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">

              Every Punchline Has a Memory.”

            </span>

          </blockquote>

          <p className="mt-8 text-lg text-neutral-400">

            Celebrating creativity, comedy and the
            extraordinary humour hidden in ordinary life.

          </p>

          <p className="mt-5 text-lg font-black text-orange-400">

            Sach Bhi, Satire Bhi, Mirchi Bhi!

          </p>

          <a
            href="#gallery-collection"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold transition hover:scale-105"
          >

            <Images className="h-5 w-5" />

            Explore More Moments

          </a>

        </motion.div>

      </section>


      {/* =============================================
          FULL-SCREEN IMAGE LIGHTBOX
      ============================================= */}

      <AnimatePresence>

        {selectedImage && (

          <motion.div
            id="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-lightbox-title"
            initial={{ opacity: reducedMotion ? 1 : 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.25,
            }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[999] flex flex-col overflow-y-auto bg-black/95 backdrop-blur-xl"
          >


            {/* LIGHTBOX HEADER */}

            <div
              onClick={(event) =>
                event.stopPropagation()
              }
              className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-black/70 px-5 py-4"
            >

              <div>

                <p className="text-xs font-black uppercase tracking-[0.2em] text-orange-400">

                  Mic Mein Mirchi Gallery

                </p>

                <p className="mt-2 text-sm text-neutral-400">

                  {selectedIndex + 1} /{" "}
                  {lightboxImages.length}

                </p>

              </div>

              <div className="flex items-center gap-3">

                <button
                  type="button"
                  aria-label={
                    zoomed
                      ? "Zoom out"
                      : "Zoom in"
                  }
                  aria-pressed={zoomed}
                  onClick={() =>
                    setZoomed((previous) => !previous)
                  }
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:bg-orange-600"
                >

                  {zoomed ? (
                    <ZoomOut className="h-5 w-5" />
                  ) : (
                    <ZoomIn className="h-5 w-5" />
                  )}

                </button>

                <button
                  id="gallery-close-button"
                  type="button"
                  aria-label="Close gallery"
                  onClick={closeLightbox}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 transition hover:bg-red-600"
                >

                  <X className="h-6 w-6" />

                </button>

              </div>

            </div>


            {/* IMAGE DISPLAY */}

            <div
              onClick={(event) =>
                event.stopPropagation()
              }
              className="relative flex min-h-[300px] flex-1 items-center justify-center px-4 py-5 sm:px-16"
            >

              <button
                type="button"
                aria-label="Previous image"
                disabled={lightboxImages.length <= 1}
                onClick={() => navigateImage(-1)}
                className="absolute left-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 transition hover:bg-orange-600 disabled:opacity-30 sm:left-5 sm:h-14 sm:w-14"
              >

                <ChevronLeft className="h-7 w-7" />

              </button>

              <div className="relative h-[52vh] min-h-[260px] w-full max-w-5xl overflow-hidden rounded-2xl sm:h-[60vh]">

                <AnimatePresence mode="wait">

                  <motion.div
                    key={selectedImage.id}
                    initial={{
                      opacity: reducedMotion ? 1 : 0,
                    }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: reducedMotion ? 0 : 0.2,
                    }}
                    className="absolute inset-0"
                  >

                    <GalleryPhoto
                      key={selectedImage.id}
                      photo={selectedImage}
                      zoomed={zoomed}
                      lightbox
                    />

                  </motion.div>

                </AnimatePresence>

              </div>

              <button
                type="button"
                aria-label="Next image"
                disabled={lightboxImages.length <= 1}
                onClick={() => navigateImage(1)}
                className="absolute right-2 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 transition hover:bg-orange-600 disabled:opacity-30 sm:right-5 sm:h-14 sm:w-14"
              >

                <ChevronRight className="h-7 w-7" />

              </button>

            </div>


            {/* IMAGE INFORMATION */}

            <div
              onClick={(event) =>
                event.stopPropagation()
              }
              className="shrink-0 border-t border-white/10 bg-black/70 px-6 py-6 text-center"
            >

              <span className="inline-block rounded-full bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-orange-400">

                {selectedImage.category}

              </span>

              <h2
                id="gallery-lightbox-title"
                className="mt-4 text-2xl font-black sm:text-3xl"
              >

                {selectedImage.title}

              </h2>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-neutral-400">

                {selectedImage.description}

              </p>


              {/* THUMBNAIL NAVIGATION */}

              <div className="mx-auto mt-6 flex max-w-2xl gap-3 overflow-x-auto pb-2">

                {lightboxImages.map((photo) => (

                  <button
                    type="button"
                    key={photo.id}
                    aria-label={`View ${photo.title}`}
                    aria-pressed={
                      selectedImageId === photo.id
                    }
                    onClick={() => {
                      setSelectedImageId(photo.id);
                      setZoomed(false);
                    }}
                    className={`relative h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                      selectedImageId === photo.id
                        ? "border-orange-500 opacity-100"
                        : "border-transparent opacity-50 hover:opacity-100"
                    }`}
                  >

                    <GalleryPhoto
                      key={photo.id}
                      photo={photo}
                    />

                  </button>

                ))}

              </div>

            </div>

          </motion.div>

        )}

      </AnimatePresence>

    </main>
  );
}
