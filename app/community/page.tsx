
"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { motion } from "motion/react";

import {
  Mic2,
  Flame,
  Users,
  Laugh,
  Sparkles,
  MessageCircle,
  MessageSquare,
  Trophy,
  Star,
  Heart,
  Lightbulb,
  ShieldCheck,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Send,
  Zap,
  Target,
  Clock,
  CalendarDays,
  Smile,
  Quote,
  BarChart3,
  CircleHelp,
} from "lucide-react";

/* ========================================
   COMMUNITY DATA
======================================== */

const benefits = [
  {
    icon: Laugh,
    title: "Unlimited Laughter",
    description:
      "Discover hilarious observations, relatable stories and everyday moments transformed into comedy.",
    color: "from-red-500/20 to-orange-500/5",
    iconColor: "text-red-400",
  },
  {
    icon: Users,
    title: "Comedy Community",
    description:
      "Celebrate humour with people who appreciate creativity, positivity and the art of storytelling.",
    color: "from-orange-500/20 to-yellow-500/5",
    iconColor: "text-orange-400",
  },
  {
    icon: Lightbulb,
    title: "Express Your Creativity",
    description:
      "Turn your funniest experiences and original ideas into unforgettable punchlines.",
    color: "from-yellow-500/20 to-orange-500/5",
    iconColor: "text-yellow-400",
  },
  {
    icon: Trophy,
    title: "Comedy Challenges",
    description:
      "Explore entertaining challenges designed to test your wit, imagination and comic timing.",
    color: "from-purple-500/20 to-red-500/5",
    iconColor: "text-purple-400",
  },
  {
    icon: Heart,
    title: "Positive Entertainment",
    description:
      "Enjoy a welcoming environment where laughter brings people together without putting others down.",
    color: "from-pink-500/20 to-red-500/5",
    iconColor: "text-pink-400",
  },
  {
    icon: Mic2,
    title: "Discover Your Comic Voice",
    description:
      "Develop your storytelling skills and discover the humour hidden in ordinary life.",
    color: "from-blue-500/20 to-purple-500/5",
    iconColor: "text-blue-400",
  },
];

/* ========================================
   COMEDY TOPICS
======================================== */

const comedyTopics = [
  {
    emoji: "🏠",
    title: "Desi Family Drama",
    description:
      "Indian parents, relatives and unforgettable family conversations.",
    tag: "Family Comedy",
  },
  {
    emoji: "💼",
    title: "Corporate Circus",
    description:
      "Office meetings, deadlines, managers and workplace madness.",
    tag: "Office Comedy",
  },
  {
    emoji: "😂",
    title: "Everyday Madness",
    description:
      "Ordinary situations with extraordinary comic possibilities.",
    tag: "Observational",
  },
  {
    emoji: "📱",
    title: "Digital Duniya",
    description:
      "Online shopping, smartphones and our technology-driven lives.",
    tag: "Digital Comedy",
  },
  {
    emoji: "🎓",
    title: "School & College Diaries",
    description:
      "Classroom memories, exams, friendships and student life.",
    tag: "Relatable Comedy",
  },
  {
    emoji: "🌶️",
    title: "Desi Satire",
    description:
      "A humorous perspective on everyday culture and society.",
    tag: "Social Satire",
  },
];

/* ========================================
   COMEDY CHALLENGES
======================================== */

const challenges = [
  {
    icon: Zap,
    title: "The One-Line Challenge",
    description:
      "Describe an awkward everyday situation using just one hilarious punchline.",
    difficulty: "Beginner",
    duration: "5 Minutes",
    category: "Punchline",
  },
  {
    icon: Clock,
    title: "60-Second Comedy",
    description:
      "Create a complete comedy story that delivers its biggest laugh within one minute.",
    difficulty: "Intermediate",
    duration: "15 Minutes",
    category: "Storytelling",
  },
  {
    icon: Target,
    title: "The Desi Observation",
    description:
      "Find something funny in an ordinary Indian household and turn it into an original joke.",
    difficulty: "Creative",
    duration: "10 Minutes",
    category: "Observation",
  },
];

/* ========================================
   COMMUNITY GUIDELINES
======================================== */

const guidelines = [
  "Respect every member and their creative expression.",
  "Keep humour entertaining, inclusive and constructive.",
  "Share original jokes and give credit where appropriate.",
  "Avoid bullying, harassment and discriminatory language.",
  "Never share private or personal information.",
  "Celebrate creativity without insulting other people.",
];

/* ========================================
   FAQ DATA
======================================== */

const faqs = [
  {
    question: "What is the Mic Mein Mirchi community?",
    answer:
      "Mic Mein Mirchi is a comedy-focused space celebrating stand-up comedy, relatable humour, storytelling, original punchlines and creative entertainment.",
  },
  {
    question: "Is the community free?",
    answer:
      "Yes. You can explore the comedy topics, participate in the local comedy poll and use the creative challenges available on this page without paying.",
  },
  {
    question: "Do I need to be a professional comedian?",
    answer:
      "Not at all. Anyone who enjoys comedy, storytelling or creative expression can try the activities and challenges.",
  },
  {
    question: "Can I write my own punchlines?",
    answer:
      "Absolutely. The punchline form allows you to write and preview your original comedy ideas directly on this page.",
  },
  {
    question: "Will my punchline be publicly published?",
    answer:
      "Not currently. Your punchline is kept in the current page session for preview. Public publishing would require a future backend and moderation system.",
  },
  {
    question: "What kind of humour is encouraged?",
    answer:
      "We encourage original, relatable, thoughtful and entertaining humour that respects people and celebrates everyday life.",
  },
];

/* ========================================
   POLL OPTIONS
======================================== */

const pollOptions = [
  {
    id: "family",
    label: "Desi Family Comedy",
    emoji: "🏠",
  },
  {
    id: "office",
    label: "Office & Corporate Comedy",
    emoji: "💼",
  },
  {
    id: "everyday",
    label: "Everyday Life Comedy",
    emoji: "😂",
  },
  {
    id: "satire",
    label: "Desi Social Satire",
    emoji: "🌶️",
  },
];

/* ========================================
   MAIN COMMUNITY PAGE
======================================== */

export default function CommunityPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(
    0
  );

  const [selectedPoll, setSelectedPoll] = useState("");

  const [voted, setVoted] = useState(false);

  const [punchline, setPunchline] = useState("");

  const [category, setCategory] = useState("");

  const [submittedPunchline, setSubmittedPunchline] =
    useState("");

  const [submittedCategory, setSubmittedCategory] =
    useState("");

  const [submitted, setSubmitted] = useState(false);

  /* ======================================
     HANDLE POLL
  ====================================== */

  const handleVote = () => {
    if (!selectedPoll) return;

    setVoted(true);
  };

  /* ======================================
     HANDLE PUNCHLINE
  ====================================== */

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!category || !punchline.trim()) return;

    setSubmittedPunchline(punchline.trim());

    setSubmittedCategory(category);

    setSubmitted(true);

    setPunchline("");

    setCategory("");
  };

  return (
    <main
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-[#080808]
        text-white
        selection:bg-red-600
        selection:text-white
      "
    >
      {/* ==================================
          HERO SECTION
      ================================== */}

      <section
        className="
          relative
          isolate
          flex
          min-h-[720px]
          items-center
          justify-center
          overflow-hidden
          px-6
          py-28
          lg:py-36
        "
      >
        {/* Background Glow */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute
            inset-0
            -z-10
          "
        >
          <div
            className="
              absolute
              left-1/2
              top-0
              h-[550px]
              w-[850px]
              -translate-x-1/2
              rounded-full
              bg-red-600/15
              blur-[150px]
            "
          />

          <div
            className="
              absolute
              bottom-0
              right-0
              h-80
              w-80
              rounded-full
              bg-orange-600/10
              blur-[120px]
            "
          />

          <div
            className="
              absolute
              inset-0
              bg-[linear-gradient(to_right,#ffffff06_1px,transparent_1px),linear-gradient(to_bottom,#ffffff06_1px,transparent_1px)]
              bg-[size:60px_60px]
            "
          />
        </div>

        {/* Hero Content */}

        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="
            relative
            mx-auto
            max-w-5xl
            text-center
          "
        >
          <div
            className="
              mx-auto
              mb-8
              inline-flex
              items-center
              gap-3
              rounded-full
              border
              border-orange-500/25
              bg-orange-500/10
              px-5
              py-2.5
              text-sm
              font-semibold
              text-orange-300
            "
          >
            <Flame className="h-4 w-4" />

            THE COMEDY COMMUNITY

            <Sparkles className="h-4 w-4" />
          </div>

          {/* Main Icon */}

          <div
            className="
              relative
              mx-auto
              mb-10
              flex
              h-28
              w-28
              items-center
              justify-center
              rounded-[2rem]
              border
              border-red-500/30
              bg-gradient-to-br
              from-red-600/20
              to-orange-500/10
              shadow-[0_0_70px_rgba(239,68,68,0.2)]
            "
          >
            <Mic2
              className="
                h-14
                w-14
                -rotate-12
                text-orange-400
              "
            />

            <Flame
              className="
                absolute
                -right-3
                -top-3
                h-9
                w-9
                text-red-500
              "
            />
          </div>

          <h1
            className="
              text-5xl
              font-black
              leading-[1.08]
              tracking-tight
              sm:text-7xl
              lg:text-8xl
            "
          >
            Laughter Brings

            <span
              className="
                mt-2
                block
                bg-gradient-to-r
                from-red-500
                via-orange-500
                to-yellow-400
                bg-clip-text
                text-transparent
              "
            >
              Us Together.
            </span>
          </h1>

          <p
            className="
              mx-auto
              mt-7
              max-w-3xl
              text-base
              leading-relaxed
              text-neutral-400
              sm:text-xl
            "
          >
            Welcome to the Mic Mein Mirchi community —
            a space where ordinary life becomes
            extraordinary comedy, stories become
            punchlines and laughter connects us all.
          </p>

          <p
            className="
              mt-5
              text-lg
              font-bold
              text-orange-400
              sm:text-2xl
            "
          >
            Sach Bhi, Satire Bhi, Mirchi Bhi!
          </p>

          {/* Hero Buttons */}

          <div
            className="
              mt-10
              flex
              flex-col
              items-center
              justify-center
              gap-4
              sm:flex-row
            "
          >
            <a
              href="#participate"
              className="
                group
                inline-flex
                w-full
                items-center
                justify-center
                gap-3
                rounded-2xl
                bg-gradient-to-r
                from-red-600
                to-orange-500
                px-8
                py-4
                font-bold
                shadow-[0_10px_40px_rgba(239,68,68,0.25)]
                transition
                hover:-translate-y-1
                sm:w-auto
              "
            >
              <Users className="h-5 w-5" />

              Participate Now

              <ArrowRight
                className="
                  h-5
                  w-5
                  transition-transform
                  group-hover:translate-x-1
                "
              />
            </a>

            <a
              href="#challenges"
              className="
                inline-flex
                w-full
                items-center
                justify-center
                gap-3
                rounded-2xl
                border
                border-white/15
                bg-white/5
                px-8
                py-4
                font-bold
                transition
                hover:border-orange-500/50
                hover:bg-orange-500/10
                sm:w-auto
              "
            >
              <Trophy className="h-5 w-5 text-yellow-400" />

              Comedy Challenges
            </a>
          </div>
        </motion.div>
      </section>

      {/* ==================================
          COMMUNITY HIGHLIGHTS
      ================================== */}

      <section className="border-y border-white/10 bg-[#101010]">
        <div
          className="
            mx-auto
            grid
            max-w-7xl
            grid-cols-2
            gap-8
            px-6
            py-12
            lg:grid-cols-4
          "
        >
          {[
            {
              icon: Laugh,
              value: "Unlimited",
              label: "Laughter",
            },
            {
              icon: Flame,
              value: "100%",
              label: "Desi Spirit",
            },
            {
              icon: Lightbulb,
              value: "Original",
              label: "Comedy Ideas",
            },
            {
              icon: Heart,
              value: "One",
              label: "Comedy Community",
            },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="text-center"
              >
                <Icon
                  className="
                    mx-auto
                    mb-4
                    h-8
                    w-8
                    text-orange-400
                  "
                />

                <h3
                  className="
                    text-2xl
                    font-black
                    text-white
                    sm:text-3xl
                  "
                >
                  {item.value}
                </h3>

                <p className="mt-2 text-sm text-neutral-500">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==================================
          ABOUT COMMUNITY
      ================================== */}

      <section className="px-6 py-24 lg:py-32">
        <div
          className="
            mx-auto
            grid
            max-w-7xl
            items-center
            gap-16
            lg:grid-cols-2
          "
        >
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span
              className="
                text-sm
                font-bold
                uppercase
                tracking-[0.3em]
                text-orange-400
              "
            >
              Our Comedy Family
            </span>

            <h2
              className="
                mt-5
                text-4xl
                font-black
                leading-tight
                sm:text-5xl
                lg:text-6xl
              "
            >
              More Than Just

              <span className="block text-orange-500">
                A Punchline.
              </span>
            </h2>

            <p className="mt-6 leading-relaxed text-neutral-400">
              Mic Mein Mirchi is built around a simple
              idea — comedy can make everyday life a
              little brighter.
            </p>

            <p className="mt-5 leading-relaxed text-neutral-400">
              From family conversations and office
              struggles to awkward moments and desi
              traditions, there is humour everywhere
              if we look closely enough.
            </p>

            <p className="mt-5 leading-relaxed text-neutral-400">
              Our community celebrates original
              storytelling, creative expression and
              respectful humour that connects people
              through shared experiences.
            </p>

            <Link
              href="/about"
              className="
                mt-8
                inline-flex
                items-center
                gap-3
                font-bold
                text-orange-400
                transition
                hover:text-yellow-400
              "
            >
              Discover Our Story

              <ArrowUpRight className="h-5 w-5" />
            </Link>
          </motion.div>

          {/* Quote Card */}

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="
              relative
              flex
              min-h-[420px]
              flex-col
              items-center
              justify-center
              overflow-hidden
              rounded-[3rem]
              border
              border-red-500/20
              bg-gradient-to-br
              from-[#20100d]
              via-[#120b09]
              to-black
              p-10
              text-center
              sm:p-16
            "
          >
            <div
              aria-hidden="true"
              className="
                absolute
                h-72
                w-72
                rounded-full
                bg-orange-500/10
                blur-[100px]
              "
            />

            <Quote
              className="
                relative
                mb-8
                h-16
                w-16
                text-orange-500
              "
            />

            <blockquote
              className="
                relative
                text-2xl
                font-black
                leading-relaxed
                sm:text-4xl
              "
            >
              Zindagi Ne Diye Problems,

              <span className="block text-orange-400">
                Humne Bana Diye Punchlines!
              </span>
            </blockquote>

            <div className="relative mt-8 flex items-center gap-3">
              <Flame className="h-5 w-5 text-red-500" />

              <span className="font-semibold text-neutral-400">
                Mic Mein Mirchi
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ==================================
          COMMUNITY BENEFITS
      ================================== */}

      <section
        className="
          border-y
          border-white/5
          bg-[#0d0d0d]
          px-6
          py-24
          lg:py-32
        "
      >
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span
              className="
                text-sm
                font-bold
                uppercase
                tracking-[0.3em]
                text-orange-400
              "
            >
              Why Be Here?
            </span>

            <h2 className="mt-5 text-4xl font-black sm:text-6xl">
              A Community Built

              <span className="block text-orange-500">
                Around Laughter.
              </span>
            </h2>

            <p className="mt-6 leading-relaxed text-neutral-400">
              Explore, create, laugh and discover
              the extraordinary comedy hidden
              in everyday life.
            </p>
          </div>

          <div
            className="
              grid
              gap-6
              md:grid-cols-2
              lg:grid-cols-3
            "
          >
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <motion.article
                  key={benefit.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.45,
                    delay: index * 0.07,
                  }}
                  className="
                    group
                    rounded-[2rem]
                    border
                    border-white/10
                    bg-white/[0.025]
                    p-8
                    transition-all
                    duration-300
                    hover:-translate-y-2
                    hover:border-orange-500/30
                  "
                >
                  <div
                    className={`
                      mb-7
                      flex
                      h-16
                      w-16
                      items-center
                      justify-center
                      rounded-2xl
                      bg-gradient-to-br
                      ${benefit.color}
                    `}
                  >
                    <Icon
                      className={`
                        h-8
                        w-8
                        ${benefit.iconColor}
                      `}
                    />
                  </div>

                  <h3 className="text-xl font-bold">
                    {benefit.title}
                  </h3>

                  <p className="mt-4 leading-relaxed text-neutral-400">
                    {benefit.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================
          COMEDY DISCUSSION TOPICS
      ================================== */}

      <section className="px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <div className="flex items-center gap-3 text-orange-400">
              <MessageCircle className="h-5 w-5" />

              <span className="text-sm font-bold uppercase tracking-widest">
                Comedy Topics
              </span>
            </div>

            <h2 className="mt-5 text-4xl font-black sm:text-6xl">
              Every Story Has

              <span className="block text-orange-500">
                A Funny Side.
              </span>
            </h2>

            <p className="mt-5 max-w-2xl text-neutral-400">
              Discover relatable comedy categories
              inspired by real-life experiences
              and everyday desi culture.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {comedyTopics.map((topic) => (
              <article
                key={topic.title}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-[2rem]
                  border
                  border-white/10
                  bg-[#111111]
                  p-8
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-orange-500/30
                "
              >
                <div
                  className="
                    absolute
                    -right-8
                    -top-8
                    h-32
                    w-32
                    rounded-full
                    bg-orange-500/5
                    blur-2xl
                  "
                />

                <span
                  aria-hidden="true"
                  className="relative text-5xl"
                >
                  {topic.emoji}
                </span>

                <h3 className="mt-6 text-2xl font-bold">
                  {topic.title}
                </h3>

                <p className="mt-3 leading-relaxed text-neutral-400">
                  {topic.description}
                </p>

                <span
                  className="
                    mt-6
                    inline-flex
                    rounded-full
                    border
                    border-orange-500/15
                    bg-orange-500/10
                    px-4
                    py-2
                    text-xs
                    font-semibold
                    text-orange-400
                  "
                >
                  {topic.tag}
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================
          INTERACTIVE COMEDY POLL
      ================================== */}

      <section className="bg-[#0e0e0e] px-6 py-24">
        <div
          className="
            mx-auto
            grid
            max-w-7xl
            items-center
            gap-12
            lg:grid-cols-2
          "
        >
          <div>
            <div
              className="
                mb-6
                inline-flex
                items-center
                gap-3
                rounded-full
                bg-orange-500/10
                px-5
                py-2
                text-sm
                font-semibold
                text-orange-400
              "
            >
              <BarChart3 className="h-4 w-4" />

              Community Poll
            </div>

            <h2 className="text-4xl font-black leading-tight sm:text-6xl">
              What&apos;s Your

              <span className="block text-orange-500">
                Comedy Flavour?
              </span>
            </h2>

            <p className="mt-6 max-w-xl leading-relaxed text-neutral-400">
              Everyone has a favourite type of comedy.
              Pick yours and celebrate the humour
              that makes you laugh the most.
            </p>

            <div className="mt-8 flex items-center gap-3 text-neutral-500">
              <Smile className="h-6 w-6 text-yellow-400" />

              Every laugh has its own flavour.
            </div>
          </div>

          {/* Poll Card */}

          <div
            className="
              rounded-[2.5rem]
              border
              border-white/10
              bg-[#161616]
              p-6
              sm:p-10
            "
          >
            <h3 className="mb-7 text-2xl font-bold">
              Which comedy makes you laugh the most?
            </h3>

            <fieldset
              disabled={voted}
              className="space-y-4"
            >
              <legend className="sr-only">
                Choose your favourite comedy category
              </legend>

              {pollOptions.map((option) => (
                <label
                  key={option.id}
                  className={`
                    flex
                    cursor-pointer
                    items-center
                    gap-4
                    rounded-2xl
                    border
                    p-5
                    transition-all
                    ${
                      selectedPoll === option.id
                        ? "border-orange-500 bg-orange-500/10"
                        : "border-white/10 bg-white/[0.025] hover:border-orange-500/40"
                    }
                  `}
                >
                  <input
                    type="radio"
                    name="comedy-poll"
                    value={option.id}
                    checked={selectedPoll === option.id}
                    onChange={() =>
                      setSelectedPoll(option.id)
                    }
                    className="h-4 w-4 accent-orange-500"
                  />

                  <span
                    aria-hidden="true"
                    className="text-2xl"
                  >
                    {option.emoji}
                  </span>

                  <span className="flex-1 text-sm font-semibold sm:text-base">
                    {option.label}
                  </span>

                  {selectedPoll === option.id && (
                    <CheckCircle2 className="h-5 w-5 text-orange-400" />
                  )}
                </label>
              ))}
            </fieldset>

            {!voted ? (
              <button
                type="button"
                disabled={!selectedPoll}
                onClick={handleVote}
                className="
                  mt-7
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-3
                  rounded-2xl
                  bg-gradient-to-r
                  from-red-600
                  to-orange-500
                  px-6
                  py-4
                  font-bold
                  transition
                  hover:brightness-110
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
              >
                <BarChart3 className="h-5 w-5" />

                Confirm My Choice
              </button>
            ) : (
              <div
                role="status"
                className="
                  mt-7
                  rounded-2xl
                  border
                  border-green-500/20
                  bg-green-500/10
                  p-5
                "
              >
                <div className="flex items-center gap-3 text-green-400">
                  <CheckCircle2 className="h-6 w-6" />

                  <p className="font-bold">
                    Your choice is confirmed!
                  </p>
                </div>

                <p className="mt-3 text-sm text-neutral-400">
                  Your selection is available for
                  this page session.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setVoted(false);
                    setSelectedPoll("");
                  }}
                  className="mt-4 text-sm font-semibold text-orange-400 hover:underline"
                >
                  Change my choice
                </button>
              </div>
            )}

            <p className="mt-5 text-center text-xs text-neutral-500">
              Interactive local poll. No account required.
            </p>
          </div>
        </div>
      </section>

      {/* ==================================
          COMEDY CHALLENGES
      ================================== */}

      <section
        id="challenges"
        className="scroll-mt-24 px-6 py-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <Trophy className="mx-auto mb-5 h-12 w-12 text-yellow-400" />

            <span className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">
              Creative Challenges
            </span>

            <h2 className="mt-5 text-4xl font-black sm:text-6xl">
              Unleash Your

              <span className="block text-orange-500">
                Inner Comedian.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-neutral-400">
              Challenge your imagination, discover
              original humour and practise
              the art of comedy.
            </p>
          </div>

          <div className="grid gap-7 lg:grid-cols-3">
            {challenges.map((challenge, index) => {
              const Icon = challenge.icon;

              return (
                <motion.article
                  key={challenge.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="
                    group
                    flex
                    flex-col
                    rounded-[2rem]
                    border
                    border-white/10
                    bg-gradient-to-br
                    from-[#171717]
                    to-[#0d0d0d]
                    p-8
                    transition
                    hover:border-orange-500/30
                  "
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-500/10">
                      <Icon className="h-8 w-8 text-orange-400" />
                    </div>

                    <span className="rounded-full bg-white/5 px-4 py-2 text-xs font-semibold text-yellow-400">
                      {challenge.difficulty}
                    </span>
                  </div>

                  <h3 className="mt-7 text-2xl font-bold">
                    {challenge.title}
                  </h3>

                  <p className="mt-4 flex-1 leading-relaxed text-neutral-400">
                    {challenge.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-4 border-t border-white/10 pt-6 text-xs text-neutral-400">
                    <span className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-orange-400" />

                      {challenge.duration}
                    </span>

                    <span className="flex items-center gap-2">
                      <Star className="h-4 w-4 text-yellow-400" />

                      {challenge.category}
                    </span>
                  </div>

                  <a
                    href="#participate"
                    onClick={() => {
                      setCategory(challenge.category);
                      setSubmitted(false);
                    }}
                    className="
                      mt-7
                      flex
                      items-center
                      justify-between
                      rounded-xl
                      border
                      border-white/10
                      px-5
                      py-4
                      font-semibold
                      transition
                      hover:border-orange-500/40
                      hover:bg-orange-500/10
                    "
                  >
                    Try Challenge

                    <ArrowRight className="h-5 w-5 text-orange-400 transition-transform group-hover:translate-x-1" />
                  </a>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================
          PUNCHLINE SUBMISSION
      ================================== */}

      <section
        id="participate"
        className="
          scroll-mt-24
          border-y
          border-white/5
          bg-[#0e0e0e]
          px-6
          py-24
          lg:py-32
        "
      >
        <div
          className="
            mx-auto
            grid
            max-w-7xl
            items-center
            gap-14
            lg:grid-cols-2
          "
        >
          <div>
            <div className="mb-7 inline-flex items-center gap-3 rounded-full bg-red-500/10 px-5 py-2.5 text-sm font-semibold text-red-400">
              <Mic2 className="h-5 w-5" />

              Your Mic. Your Moment.
            </div>

            <h2 className="text-4xl font-black leading-tight sm:text-6xl">
              Got A

              <span className="block bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">
                Killer Punchline?
              </span>
            </h2>

            <p className="mt-6 leading-relaxed text-neutral-400">
              Turn your funniest observations,
              everyday experiences and awkward
              moments into original comedy.
            </p>

            <div className="mt-8 space-y-5">
              {[
                "Write something original.",
                "Keep your comedy respectful.",
                "Find humour in everyday situations.",
                "Let your creativity do the talking.",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-orange-400" />

                  <span className="text-neutral-300">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Punchline Form */}

          <div className="rounded-[2.5rem] border border-white/10 bg-[#171717] p-6 sm:p-10">
            <div className="mb-8 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-500/10">
                <MessageSquare className="h-7 w-7 text-orange-400" />
              </div>

              <div>
                <h3 className="text-2xl font-black">
                  Your Punchline
                </h3>

                <p className="mt-1 text-sm text-neutral-500">
                  Create something worth laughing at.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Category */}

              <div>
                <label
                  htmlFor="category"
                  className="mb-3 block text-sm font-semibold text-neutral-300"
                >
                  Comedy Category
                </label>

                <select
                  id="category"
                  required
                  value={category}
                  onChange={(event) =>
                    setCategory(event.target.value)
                  }
                  className="
                    w-full
                    rounded-xl
                    border
                    border-white/10
                    bg-[#101010]
                    px-5
                    py-4
                    text-white
                    outline-none
                    focus:border-orange-500
                  "
                >
                  <option value="">
                    Select comedy category
                  </option>

                  <option value="Family Comedy">
                    Family Comedy
                  </option>

                  <option value="Office Comedy">
                    Office Comedy
                  </option>

                  <option value="Observational Comedy">
                    Observational Comedy
                  </option>

                  <option value="Social Satire">
                    Social Satire
                  </option>

                  <option value="Digital Comedy">
                    Digital Comedy
                  </option>

                  <option value="Punchline">
                    One-Line Punchline
                  </option>

                  <option value="Storytelling">
                    Comedy Storytelling
                  </option>

                  <option value="Observation">
                    Desi Observation
                  </option>

                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>

              {/* Punchline */}

              <div>
                <label
                  htmlFor="punchline"
                  className="mb-3 block text-sm font-semibold text-neutral-300"
                >
                  Your Original Punchline
                </label>

                <textarea
                  id="punchline"
                  required
                  rows={6}
                  maxLength={500}
                  value={punchline}
                  onChange={(event) =>
                    setPunchline(event.target.value)
                  }
                  placeholder="Every great joke begins with an observation..."
                  className="
                    w-full
                    resize-y
                    rounded-xl
                    border
                    border-white/10
                    bg-[#101010]
                    px-5
                    py-4
                    text-white
                    outline-none
                    placeholder:text-neutral-600
                    focus:border-orange-500
                  "
                />

                <div className="mt-2 flex justify-between text-xs text-neutral-500">
                  <span>Original comedy only.</span>

                  <span>{punchline.length}/500</span>
                </div>
              </div>

              {/* Submit Button */}

              <button
                type="submit"
                disabled={
                  !category || !punchline.trim()
                }
                className="
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-3
                  rounded-xl
                  bg-gradient-to-r
                  from-red-600
                  to-orange-500
                  px-6
                  py-4
                  font-bold
                  transition
                  hover:brightness-110
                  disabled:cursor-not-allowed
                  disabled:opacity-40
                "
              >
                <Send className="h-5 w-5" />

                Preview My Punchline
              </button>

              <p className="text-center text-xs leading-relaxed text-neutral-500">
                Your punchline stays on this page.
                No personal information is required.
              </p>
            </form>

            {/* Submission Preview */}

            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                className="
                  mt-7
                  rounded-2xl
                  border
                  border-green-500/20
                  bg-green-500/5
                  p-6
                "
              >
                <div className="flex items-center gap-3 text-green-400">
                  <CheckCircle2 className="h-6 w-6" />

                  <h4 className="font-bold">
                    Your Punchline Is Ready!
                  </h4>
                </div>

                <span className="mt-4 inline-block rounded-full bg-orange-500/10 px-3 py-1.5 text-xs text-orange-400">
                  {submittedCategory}
                </span>

                <blockquote className="mt-5 whitespace-pre-wrap break-words text-lg font-semibold leading-relaxed text-neutral-200">
                  “{submittedPunchline}”
                </blockquote>

                <p className="mt-4 text-xs text-neutral-500">
                  Local preview only. This has not
                  been publicly published or sent
                  to a server.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setSubmittedPunchline("");
                    setSubmittedCategory("");
                  }}
                  className="mt-5 text-sm font-semibold text-orange-400 hover:underline"
                >
                  Create Another Punchline
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* ==================================
          COMMUNITY GUIDELINES
      ================================== */}

      <section className="px-6 py-24 lg:py-32">
        <div
          className="
            mx-auto
            grid
            max-w-7xl
            gap-12
            rounded-[3rem]
            border
            border-white/10
            bg-gradient-to-br
            from-[#181818]
            to-[#0e0e0e]
            p-8
            md:p-14
            lg:grid-cols-2
          "
        >
          <div>
            <div className="mb-7 flex h-20 w-20 items-center justify-center rounded-3xl border border-green-500/20 bg-green-500/10">
              <ShieldCheck className="h-10 w-10 text-green-400" />
            </div>

            <h2 className="text-4xl font-black leading-tight sm:text-5xl">
              Laugh Together.

              <span className="block text-orange-500">
                Respect Always.
              </span>
            </h2>

            <p className="mt-6 leading-relaxed text-neutral-400">
              Great comedy brings people together.
              Our community encourages creativity,
              kindness, originality and a positive
              environment for everyone.
            </p>
          </div>

          <div className="space-y-4">
            {guidelines.map((guideline) => (
              <div
                key={guideline}
                className="
                  flex
                  items-start
                  gap-4
                  rounded-2xl
                  border
                  border-white/5
                  bg-white/[0.025]
                  p-5
                "
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-green-400" />

                <p className="text-sm leading-relaxed text-neutral-300">
                  {guideline}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================
          FAQ SECTION
      ================================== */}

      <section className="bg-[#0d0d0d] px-6 py-24 lg:py-32">
        <div className="mx-auto max-w-4xl">
          <div className="mb-14 text-center">
            <CircleHelp className="mx-auto mb-5 h-12 w-12 text-orange-400" />

            <span className="text-sm font-bold uppercase tracking-[0.3em] text-orange-400">
              Need To Know
            </span>

            <h2 className="mt-5 text-4xl font-black sm:text-5xl">
              Frequently Asked

              <span className="block text-orange-500">
                Questions.
              </span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;

              return (
                <article
                  key={faq.question}
                  className={`
                    overflow-hidden
                    rounded-2xl
                    border
                    transition-colors
                    ${
                      isOpen
                        ? "border-orange-500/30 bg-orange-500/5"
                        : "border-white/10 bg-[#151515]"
                    }
                  `}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                      onClick={() =>
                        setActiveFaq(
                          isOpen ? null : index
                        )
                      }
                      className="flex w-full items-center justify-between gap-5 p-6 text-left"
                    >
                      <span className="font-semibold sm:text-lg">
                        {faq.question}
                      </span>

                      <ChevronDown
                        className={`
                          h-5
                          w-5
                          shrink-0
                          text-orange-400
                          transition-transform
                          duration-300
                          ${isOpen ? "rotate-180" : ""}
                        `}
                      />
                    </button>
                  </h3>

                  <div
                    id={`faq-answer-${index}`}
                    hidden={!isOpen}
                  >
                    <p className="px-6 pb-6 leading-relaxed text-neutral-400">
                      {faq.answer}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================================
          FINAL CTA
      ================================== */}

      <section className="relative isolate overflow-hidden px-6 py-24 lg:py-36">
        <div
          aria-hidden="true"
          className="
            absolute
            left-1/2
            top-1/2
            -z-10
            h-[500px]
            w-[800px]
            -translate-x-1/2
            -translate-y-1/2
            rounded-full
            bg-red-600/10
            blur-[150px]
          "
        />

        <div className="mx-auto max-w-5xl text-center">
          <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-[2rem] border border-orange-500/20 bg-orange-500/10">
            <Flame className="h-12 w-12 text-orange-500" />
          </div>

          <h2 className="text-5xl font-black leading-tight sm:text-7xl">
            Life Is Serious.

            <span className="block bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
              We Are Not!
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-relaxed text-neutral-400">
            Celebrate the funny side of life.
            Explore original stand-up comedy,
            relatable stories and a world full
            of laughter.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/videos"
              className="
                inline-flex
                items-center
                justify-center
                gap-3
                rounded-2xl
                bg-gradient-to-r
                from-red-600
                to-orange-500
                px-8
                py-4
                font-bold
                transition
                hover:-translate-y-1
              "
            >
              <Mic2 className="h-5 w-5" />

              Explore Comedy

              <ArrowRight className="h-5 w-5" />
            </Link>

            <Link
              href="/shows"
              className="
                inline-flex
                items-center
                justify-center
                gap-3
                rounded-2xl
                border
                border-white/15
                bg-white/5
                px-8
                py-4
                font-bold
                transition
                hover:border-orange-500/40
              "
            >
              <CalendarDays className="h-5 w-5 text-orange-400" />

              Upcoming Shows
            </Link>
          </div>

          <div className="mt-14 flex items-center justify-center gap-3">
            <Flame className="h-5 w-5 text-red-500" />

            <span className="text-sm font-bold uppercase tracking-[0.2em] text-orange-400">
              Mic Mein Mirchi
            </span>

            <Flame className="h-5 w-5 text-red-500" />
          </div>

          <p className="mt-3 text-sm font-medium text-neutral-500">
            Sach Bhi, Satire Bhi, Mirchi Bhi!
          </p>
        </div>
      </section>
    </main>
  );
}
