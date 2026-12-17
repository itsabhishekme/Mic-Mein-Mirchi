
import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Copyright,
  ExternalLink,
  FileText,
  Gavel,
  Globe2,
  Info,
  LockKeyhole,
  Mail,
  MessageCircle,
  Mic,
  Scale,
  Shield,
  ShieldCheck,
  Ticket,
  TriangleAlert,
  Users,
} from "lucide-react";

/* =========================================================
   SEO METADATA
========================================================= */

export const metadata: Metadata = {
  title: "Terms and Conditions | Mic Mein Mirchi",

  description:
    "Read the official Terms and Conditions of Mic Mein Mirchi covering website usage, comedy content, intellectual property, community guidelines, bookings and responsibilities.",

  keywords: [
    "Mic Mein Mirchi",
    "Terms and Conditions",
    "Stand Up Comedy",
    "Hindi Comedy",
    "Indian Comedy",
    "Comedy Website Terms",
    "Comedy Show Booking",
    "Community Guidelines",
    "Copyright Policy",
    "Legal Information",
    "Abhishek Shrivastava",
  ],

  authors: [
    {
      name: "Abhishek Shrivastava",
    },
  ],

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    title: "Terms and Conditions | Mic Mein Mirchi",

    description:
      "Understand the terms governing your experience with Mic Mein Mirchi.",

    type: "website",

    siteName: "Mic Mein Mirchi",

    locale: "en_IN",
  },
};

/* =========================================================
   PAGE CONSTANTS
========================================================= */

const LAST_UPDATED = "December 17, 2026";

const EFFECTIVE_DATE = "December 17, 2026";

/* =========================================================
   TERMS AND CONDITIONS CONTENT
========================================================= */

const termsSections = [
  {
    id: "acceptance-of-terms",

    number: "01",

    title: "Acceptance of Terms",

    icon: FileText,

    description:
      "Understanding your agreement with Mic Mein Mirchi.",

    paragraphs: [
      "Welcome to Mic Mein Mirchi, an entertainment and stand-up comedy platform created by Abhishek Shrivastava.",

      "These Terms and Conditions govern your access to and use of this website, its content, features and available services.",

      "By using this website, you agree to these terms to the extent permitted by applicable law. If you do not agree, please discontinue using the website.",
    ],

    points: [
      "Read and understand these Terms and Conditions.",
      "Use the website responsibly and lawfully.",
      "Respect the rights of creators and community members.",
      "Review any additional terms applicable to specific services.",
    ],
  },

  {
    id: "about-platform",

    number: "02",

    title: "About Mic Mein Mirchi",

    icon: Mic,

    description:
      "Our purpose, creative identity and entertainment services.",

    paragraphs: [
      "Mic Mein Mirchi is a creative entertainment platform focused on stand-up comedy, observational humour, relatable storytelling, social satire and digital entertainment.",

      "Our objective is to transform everyday experiences into humorous and engaging stories while encouraging responsible creative expression.",
    ],

    points: [
      "Stand-up comedy performances.",
      "Hindi and desi comedy videos.",
      "Comedy reels and short-form entertainment.",
      "Observational humour and social satire.",
      "Behind-the-scenes creative content.",
      "Comedy show announcements and updates.",
    ],
  },

  {
    id: "eligibility",

    number: "03",

    title: "Eligibility and Website Access",

    icon: Users,

    description:
      "Requirements for accessing and participating in our platform.",

    paragraphs: [
      "Visitors may access publicly available content subject to these terms and any applicable age restrictions.",

      "Some comedy content may contain mature themes or language. Where appropriate, age restrictions or content notices may apply.",

      "Users who are minors should obtain permission from a parent or legal guardian before submitting personal information, making purchases or entering into booking arrangements.",
    ],

    points: [
      "Provide accurate information when required.",
      "Do not impersonate another person or organisation.",
      "Follow applicable age restrictions.",
      "Do not access restricted website features without authorisation.",
    ],
  },

  {
    id: "comedy-disclaimer",

    number: "04",

    title: "Comedy and Satire Disclaimer",

    icon: Mic,

    description:
      "Understanding the humorous and creative nature of our content.",

    paragraphs: [
      "Content published by Mic Mein Mirchi is primarily intended for entertainment, humour, artistic expression and storytelling.",

      "Comedy may include exaggeration, fictional situations, parody, sarcasm and humorous interpretations of everyday experiences.",

      "Unless expressly identified as factual reporting, comedic statements should not be treated as verified factual claims or professional advice.",

      "The platform does not intend to promote hatred, discrimination, harassment or unlawful conduct.",
    ],

    points: [
      "Comedy may include fictional characters and situations.",
      "Satire may use exaggeration for humorous effect.",
      "Personal opinions do not necessarily represent factual conclusions.",
      "Content should be interpreted within its entertainment context.",
    ],
  },

  {
    id: "intellectual-property",

    number: "05",

    title: "Intellectual Property Rights",

    icon: Copyright,

    description:
      "Protecting original creative work and brand identity.",

    paragraphs: [
      "Original content created and owned by Mic Mein Mirchi is protected by applicable intellectual property laws.",

      "The platform name, original logo designs, scripts, punchlines, graphics, photographs and other creative materials may be protected by copyright, trademark or other applicable rights.",

      "Third-party materials remain subject to the rights and licences of their respective owners.",
    ],

    points: [
      "Do not reproduce protected content without permission or another lawful basis.",
      "Do not commercially redistribute original comedy performances without authorisation.",
      "Do not falsely claim ownership of our creative materials.",
      "Do not remove ownership notices or creator credits unlawfully.",
      "Use official sharing features when sharing published content.",
    ],
  },

  {
    id: "permitted-use",

    number: "06",

    title: "Permitted Website Usage",

    icon: CheckCircle2,

    description:
      "How visitors may responsibly enjoy and share our content.",

    paragraphs: [
      "Visitors may browse, view and interact with publicly available website content for lawful purposes.",

      "Personal sharing through official links and authorised social media features is encouraged.",
    ],

    points: [
      "Watch publicly available comedy videos.",
      "Explore reels, shorts and entertainment content.",
      "Share official website and social media links.",
      "Submit genuine enquiries through available forms.",
      "Participate respectfully in community discussions.",
    ],
  },

  {
    id: "prohibited-activities",

    number: "07",

    title: "Prohibited Activities",

    icon: TriangleAlert,

    description:
      "Activities that are not permitted on our platform.",

    paragraphs: [
      "Users must not use Mic Mein Mirchi in a manner that interferes with website operations, violates applicable laws or infringes the rights of other people.",

      "We may restrict access to features where reasonably necessary to protect the platform and its users.",
    ],

    points: [
      "Posting abusive, threatening or discriminatory content.",
      "Attempting unauthorised access to website systems.",
      "Distributing malware, spam or malicious links.",
      "Impersonating creators or community members.",
      "Submitting fraudulent booking requests.",
      "Misusing personal information belonging to others.",
      "Interfering with website availability or security.",
    ],
  },

  {
    id: "community-guidelines",

    number: "08",

    title: "Community Guidelines",

    icon: MessageCircle,

    description:
      "Creating a welcoming and respectful comedy community.",

    paragraphs: [
      "Mic Mein Mirchi encourages laughter, healthy discussions and respectful differences of opinion.",

      "Where comments, feedback or community participation features are available, users are responsible for the content they submit.",

      "We may moderate or remove submissions that violate these terms, applicable law or published community guidelines.",
    ],

    points: [
      "Respect different opinions and perspectives.",
      "Avoid personal attacks and targeted harassment.",
      "Do not publish another person's private information without permission.",
      "Avoid spam and misleading promotional messages.",
      "Keep discussions relevant and constructive.",
    ],
  },

  {
    id: "user-submissions",

    number: "09",

    title: "User Submissions and Feedback",

    icon: BookOpen,

    description:
      "Terms governing suggestions, messages and submitted materials.",

    paragraphs: [
      "Visitors may submit suggestions, feedback, comedy topics or general enquiries through available communication channels.",

      "You retain ownership of any original material you submit. You are responsible for ensuring that you have the necessary rights and permissions to share that material.",

      "Submitting material allows us to review and respond to your submission. Any public or commercial use requiring additional permission will be subject to a separate agreement or other lawful basis.",
    ],

    points: [
      "Submit only material you are authorised to share.",
      "Avoid submitting confidential or sensitive information.",
      "Feedback does not guarantee publication or compensation.",
      "Do not submit content that infringes third-party rights.",
    ],
  },

  {
    id: "show-bookings",

    number: "10",

    title: "Comedy Shows and Bookings",

    icon: Ticket,

    description:
      "General terms for performances and booking enquiries.",

    paragraphs: [
      "Mic Mein Mirchi may provide information about upcoming performances, private events and comedy show booking opportunities.",

      "Submitting a booking enquiry does not automatically confirm a performance or reservation.",

      "A booking is confirmed only after the relevant parties agree to the event details and any applicable commercial terms.",
    ],

    points: [
      "Bookings are subject to availability and confirmation.",
      "Event dates, locations and requirements must be agreed upon.",
      "Fees and payment schedules will be communicated separately.",
      "Event organisers must provide accurate booking information.",
      "Venue requirements and performance arrangements must be confirmed.",
      "Applicable cancellation and refund conditions should be provided before payment.",
    ],
  },

  {
    id: "cancellation-and-refunds",

    number: "11",

    title: "Cancellation and Refunds",

    icon: CalendarDays,

    description:
      "Understanding event changes, cancellations and refund arrangements.",

    paragraphs: [
      "Comedy performances may be rescheduled or cancelled due to unforeseen circumstances, venue restrictions or other operational reasons.",

      "Where paid bookings or ticket purchases are offered, the applicable cancellation and refund policy will be communicated before the transaction is completed.",

      "Nothing in these terms is intended to limit consumer rights that cannot lawfully be excluded.",
    ],

    points: [
      "Review the applicable event-specific cancellation terms.",
      "Contact the relevant booking provider for assistance.",
      "Refund eligibility depends on the applicable agreement and law.",
      "Third-party ticket purchases may have separate conditions.",
    ],
  },

  {
    id: "third-party-services",

    number: "12",

    title: "Third-Party Links and Services",

    icon: ExternalLink,

    description:
      "External platforms, embedded media and social media links.",

    paragraphs: [
      "This website may contain links to external websites and services, including YouTube, Facebook, Instagram and other digital platforms.",

      "Third-party services operate under their own terms, privacy policies and community guidelines.",

      "Mic Mein Mirchi does not control the independent operations, policies or availability of third-party services.",
    ],

    points: [
      "Review third-party terms before using external services.",
      "Embedded videos may be subject to platform restrictions.",
      "External websites may process information independently.",
      "External links do not automatically imply endorsement.",
    ],
  },

  {
    id: "privacy-and-data",

    number: "13",

    title: "Privacy and Data Protection",

    icon: LockKeyhole,

    description:
      "Our approach to visitor information and privacy.",

    paragraphs: [
      "Respecting visitor privacy is an important part of operating Mic Mein Mirchi.",

      "Information collected through contact forms, booking enquiries, newsletters or other available features should be handled according to our Privacy Policy and applicable legal requirements.",

      "Please review our Privacy Policy for information about actual data collection, processing, retention and available privacy choices.",
    ],

    points: [
      "Provide only information necessary for your enquiry.",
      "Avoid submitting passwords or financial credentials through general contact forms.",
      "Review privacy notices before submitting information.",
      "Contact us regarding privacy-related concerns.",
    ],
  },

  {
    id: "website-availability",

    number: "14",

    title: "Website Availability",

    icon: Globe2,

    description:
      "Information regarding website performance and accessibility.",

    paragraphs: [
      "We aim to provide a functional and accessible website experience.",

      "However, uninterrupted access cannot be guaranteed. Maintenance, technical issues, hosting limitations or external service interruptions may affect website availability.",

      "Features and content may be updated, modified or discontinued as the platform develops.",
    ],

    points: [
      "Website maintenance may temporarily interrupt access.",
      "External media availability may change.",
      "Content and features may be updated periodically.",
      "Technical issues may be reported through the contact page.",
    ],
  },

  {
    id: "limitation-of-liability",

    number: "15",

    title: "Limitation of Liability",

    icon: Shield,

    description:
      "Understanding the limitations of website responsibilities.",

    paragraphs: [
      "Website content is provided primarily for entertainment and general informational purposes.",

      "To the extent permitted by applicable law, Mic Mein Mirchi is not responsible for losses arising solely from unauthorised use of the website, independent third-party services or reliance on comedic material as professional advice.",

      "Nothing in these terms excludes or limits liability where such exclusion or limitation is prohibited by law.",
    ],

    points: [
      "Comedy content is not professional advice.",
      "Third-party services operate independently.",
      "Users remain responsible for their own lawful activities.",
      "Mandatory legal rights remain unaffected.",
    ],
  },

  {
    id: "governing-law",

    number: "16",

    title: "Governing Law and Disputes",

    icon: Scale,

    description:
      "The legal framework applicable to these terms.",

    paragraphs: [
      "These Terms and Conditions are intended to be governed by the applicable laws of India, subject to mandatory legal protections that may apply to individual users.",

      "Where a disagreement arises, users are encouraged to contact Mic Mein Mirchi to seek a reasonable resolution.",

      "Unresolved disputes may be addressed through the appropriate courts or other legally available dispute resolution mechanisms.",
    ],

    points: [
      "Applicable laws of India.",
      "Good-faith communication and dispute resolution.",
      "Respect for mandatory consumer protections.",
      "Access to legally available remedies.",
    ],
  },

  {
    id: "changes-to-terms",

    number: "17",

    title: "Changes to These Terms",

    icon: Gavel,

    description:
      "Keeping our Terms and Conditions up to date.",

    paragraphs: [
      "Mic Mein Mirchi may revise these Terms and Conditions to reflect changes in website functionality, services, operational practices or legal requirements.",

      "The latest published version will include an updated revision date. Where required, material changes will be communicated through an appropriate notice.",

      "Any changes will apply subject to applicable law and existing contractual rights.",
    ],

    points: [
      "Review these terms periodically.",
      "Check the latest revision date.",
      "Review additional terms for specific services.",
      "Contact us if clarification is required.",
    ],
  },
];

/* =========================================================
   QUICK INFORMATION
========================================================= */

const quickInformation = [
  {
    icon: ShieldCheck,
    title: "Responsible Platform",
    description: "Respectful and lawful website usage.",
    color: "from-green-500/20 to-emerald-500/5",
    iconColor: "text-green-400",
  },

  {
    icon: Copyright,
    title: "Creative Ownership",
    description: "Respect for original creative work.",
    color: "from-orange-500/20 to-red-500/5",
    iconColor: "text-orange-400",
  },

  {
    icon: Users,
    title: "Community First",
    description: "A respectful entertainment community.",
    color: "from-purple-500/20 to-pink-500/5",
    iconColor: "text-purple-400",
  },

  {
    icon: LockKeyhole,
    title: "Privacy Matters",
    description: "Responsible handling of information.",
    color: "from-blue-500/20 to-cyan-500/5",
    iconColor: "text-blue-400",
  },
];

/* =========================================================
   MAIN PAGE COMPONENT
========================================================= */

export default function TermsAndConditionsPage() {
  return (
    <main
      className="
        relative min-h-screen overflow-hidden
        bg-[#080808] text-white selection:bg-red-600
        selection:text-white
      "
    >
      {/* ===================================================
          BACKGROUND DECORATION
      =================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="
            absolute -left-48 top-0 h-[500px] w-[500px]
            rounded-full bg-red-600/10 blur-[150px]
          "
        />

        <div
          className="
            absolute -right-48 top-40 h-[500px] w-[500px]
            rounded-full bg-orange-500/10 blur-[150px]
          "
        />

        <div
          className="
            absolute inset-0 opacity-[0.025]
            [background-image:linear-gradient(#ffffff_1px,transparent_1px),linear-gradient(90deg,#ffffff_1px,transparent_1px)]
            [background-size:50px_50px]
          "
        />
      </div>

      {/* ===================================================
          HERO SECTION
      =================================================== */}

      <section
        className="
          relative border-b border-white/10
          px-5 pb-20 pt-16 sm:px-8 lg:px-12 lg:pb-28
        "
      >
        <div className="mx-auto max-w-7xl">
          {/* BREADCRUMB */}

          <nav
            aria-label="Breadcrumb"
            className="
              mb-12 flex flex-wrap items-center
              gap-2 text-sm text-neutral-400
            "
          >
            <Link
              href="/"
              className="transition hover:text-orange-400"
            >
              Home
            </Link>

            <ChevronRight className="h-4 w-4" />

            <span
              aria-current="page"
              className="text-orange-400"
            >
              Terms and Conditions
            </span>
          </nav>

          <div className="mx-auto max-w-5xl text-center">
            {/* HERO ICON */}

            <div
              className="
                mx-auto mb-8 flex h-24 w-24
                items-center justify-center rounded-[2rem]
                border border-orange-500/30
                bg-gradient-to-br from-red-600/20
                to-orange-500/10
                shadow-[0_0_60px_rgba(249,115,22,0.15)]
              "
            >
              <Scale
                aria-hidden="true"
                className="h-12 w-12 text-orange-400"
              />
            </div>

            {/* BADGE */}

            <div
              className="
                mb-7 inline-flex items-center gap-2
                rounded-full border border-orange-500/20
                bg-orange-500/10 px-5 py-2
                text-xs font-bold uppercase
                tracking-[0.25em] text-orange-400
              "
            >
              <ShieldCheck className="h-4 w-4" />
              Legal Information
            </div>

            {/* TITLE */}

            <h1
              className="
                text-5xl font-black leading-[1.1]
                tracking-tight sm:text-6xl
                md:text-7xl lg:text-8xl
              "
            >
              Terms &amp;{" "}

              <span
                className="
                  bg-gradient-to-r from-red-500
                  via-orange-500 to-yellow-400
                  bg-clip-text text-transparent
                "
              >
                Conditions
              </span>
            </h1>

            {/* DESCRIPTION */}

            <p
              className="
                mx-auto mt-7 max-w-3xl text-base
                leading-relaxed text-neutral-400
                sm:text-lg md:text-xl
              "
            >
              Great comedy comes with great responsibility.
              Understand the guidelines, rights and
              responsibilities that shape your experience
              with Mic Mein Mirchi.
            </p>

            {/* DATES */}

            <div
              className="
                mt-10 flex flex-wrap items-center
                justify-center gap-4
              "
            >
              <div
                className="
                  flex items-center gap-3 rounded-2xl
                  border border-white/10 bg-white/[0.04]
                  px-5 py-4
                "
              >
                <CalendarDays
                  className="h-5 w-5 text-orange-400"
                />

                <div className="text-left">
                  <p className="text-xs text-neutral-500">
                    Last Updated
                  </p>

                  <p className="text-sm font-semibold">
                    {LAST_UPDATED}
                  </p>
                </div>
              </div>

              <div
                className="
                  flex items-center gap-3 rounded-2xl
                  border border-white/10 bg-white/[0.04]
                  px-5 py-4
                "
              >
                <ShieldCheck
                  className="h-5 w-5 text-green-400"
                />

                <div className="text-left">
                  <p className="text-xs text-neutral-500">
                    Effective Date
                  </p>

                  <p className="text-sm font-semibold">
                    {EFFECTIVE_DATE}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================
          QUICK INFORMATION CARDS
      =================================================== */}

      <section className="relative px-5 py-14 sm:px-8">
        <div
          className="
            mx-auto grid max-w-7xl grid-cols-1
            gap-5 sm:grid-cols-2 lg:grid-cols-4
          "
        >
          {quickInformation.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="
                  group rounded-[2rem] border
                  border-white/10 bg-white/[0.03]
                  p-6 transition duration-300
                  hover:-translate-y-1
                  hover:border-orange-500/30
                  hover:bg-white/[0.05]
                "
              >
                <div
                  className={`
                    mb-5 flex h-14 w-14 items-center
                    justify-center rounded-2xl
                    bg-gradient-to-br ${item.color}
                  `}
                >
                  <Icon
                    className={`h-7 w-7 ${item.iconColor}`}
                  />
                </div>

                <h2 className="mb-2 text-lg font-bold">
                  {item.title}
                </h2>

                <p
                  className="
                    text-sm leading-relaxed
                    text-neutral-400
                  "
                >
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================================================
          MAIN CONTENT
      =================================================== */}

      <section
        className="
          relative px-5 pb-24 sm:px-8 lg:px-12
        "
      >
        <div
          className="
            mx-auto grid max-w-7xl gap-8
            lg:grid-cols-[300px_minmax(0,1fr)]
          "
        >
          {/* =================================================
              SIDEBAR
          ================================================= */}

          <aside className="relative">
            <div
              className="
                space-y-6 lg:sticky lg:top-24
              "
            >
              {/* TABLE OF CONTENTS */}

              <nav
                aria-label="Table of contents"
                className="
                  rounded-[2rem] border border-white/10
                  bg-[#101010] p-6
                "
              >
                <div
                  className="
                    mb-6 flex items-center gap-3
                  "
                >
                  <div
                    className="
                      flex h-11 w-11 items-center
                      justify-center rounded-xl
                      bg-orange-500/10
                    "
                  >
                    <BookOpen
                      className="h-5 w-5 text-orange-400"
                    />
                  </div>

                  <div>
                    <h2 className="font-bold">
                      Contents
                    </h2>

                    <p className="text-xs text-neutral-500">
                      {termsSections.length} Sections
                    </p>
                  </div>
                </div>

                <div
                  className="
                    max-h-[550px] space-y-1
                    overflow-y-auto pr-1
                  "
                >
                  {termsSections.map((section) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="
                        group flex items-center gap-3
                        rounded-xl px-3 py-3 text-sm
                        text-neutral-400 transition
                        hover:bg-orange-500/10
                        hover:text-orange-400
                        focus-visible:outline-2
                        focus-visible:outline-orange-500
                      "
                    >
                      <span
                        className="
                          font-mono text-xs font-bold
                          text-orange-500
                        "
                      >
                        {section.number}
                      </span>

                      <span className="flex-1">
                        {section.title}
                      </span>

                      <ChevronRight
                        className="
                          h-3 w-3 shrink-0 opacity-0
                          transition group-hover:opacity-100
                        "
                      />
                    </a>
                  ))}
                </div>
              </nav>

              {/* HELP CARD */}

              <div
                className="
                  rounded-[2rem] border
                  border-orange-500/20
                  bg-gradient-to-br from-orange-500/10
                  to-red-500/5 p-6
                "
              >
                <Mail
                  className="mb-4 h-8 w-8 text-orange-400"
                />

                <h3 className="mb-2 text-xl font-bold">
                  Need Help?
                </h3>

                <p
                  className="
                    mb-5 text-sm leading-relaxed
                    text-neutral-400
                  "
                >
                  Have questions about our website terms?
                  Get in touch with Mic Mein Mirchi.
                </p>

                <Link
                  href="/contact"
                  className="
                    inline-flex items-center gap-2
                    font-semibold text-orange-400
                    transition hover:text-orange-300
                  "
                >
                  Contact Us

                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </aside>

          {/* =================================================
              TERMS CONTENT
          ================================================= */}

          <div className="min-w-0 space-y-7">
            {/* INTRODUCTION */}

            <div
              className="
                rounded-[2rem] border
                border-orange-500/20
                bg-gradient-to-br from-orange-500/[0.08]
                to-transparent p-6 sm:p-9
              "
            >
              <div className="flex items-start gap-4">
                <div
                  className="
                    flex h-12 w-12 shrink-0 items-center
                    justify-center rounded-xl
                    bg-orange-500/10
                  "
                >
                  <Info className="h-6 w-6 text-orange-400" />
                </div>

                <div>
                  <h2 className="mb-3 text-2xl font-black">
                    Welcome to Mic Mein Mirchi
                  </h2>

                  <p
                    className="
                      leading-relaxed text-neutral-300
                    "
                  >
                    Our platform is built around laughter,
                    creativity, entertainment and responsible
                    storytelling. These terms explain the
                    conditions under which you may access
                    our website and use its available
                    services.
                  </p>

                  <p
                    className="
                      mt-4 font-semibold text-orange-400
                    "
                  >
                    Sach Bhi, Satire Bhi, Mirchi Bhi!
                  </p>
                </div>
              </div>
            </div>

            {/* DYNAMIC TERMS SECTIONS */}

            {termsSections.map((section) => {
              const Icon = section.icon;

              return (
                <article
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  className="
                    group scroll-mt-28
                    rounded-[2rem] border border-white/10
                    bg-[#101010] p-6
                    transition-colors duration-300
                    hover:border-orange-500/20
                    sm:p-9 lg:p-10
                  "
                >
                  {/* SECTION HEADER */}

                  <div
                    className="
                      mb-7 flex flex-wrap items-start
                      gap-4 sm:flex-nowrap
                    "
                  >
                    <div
                      className="
                        flex h-16 w-16 shrink-0
                        items-center justify-center
                        rounded-2xl border
                        border-orange-500/20
                        bg-gradient-to-br
                        from-red-500/15 to-orange-500/5
                      "
                    >
                      <Icon
                        aria-hidden="true"
                        className="h-8 w-8 text-orange-400"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p
                        className="
                          mb-2 text-xs font-bold
                          uppercase tracking-[0.25em]
                          text-orange-500
                        "
                      >
                        Section {section.number}
                      </p>

                      <h2
                        id={`${section.id}-heading`}
                        className="
                          text-2xl font-black
                          tracking-tight sm:text-3xl
                        "
                      >
                        {section.title}
                      </h2>

                      <p
                        className="
                          mt-2 text-sm leading-relaxed
                          text-neutral-500
                        "
                      >
                        {section.description}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="
                        hidden font-mono text-5xl
                        font-black text-white/[0.06]
                        sm:block
                      "
                    >
                      {section.number}
                    </span>
                  </div>

                  {/* DIVIDER */}

                  <div
                    className="
                      mb-7 h-px bg-gradient-to-r
                      from-orange-500/30
                      via-white/10 to-transparent
                    "
                  />

                  {/* PARAGRAPHS */}

                  <div className="space-y-4">
                    {section.paragraphs.map(
                      (paragraph, index) => (
                        <p
                          key={index}
                          className="
                            text-[15px] leading-8
                            text-neutral-300 sm:text-base
                          "
                        >
                          {paragraph}
                        </p>
                      )
                    )}
                  </div>

                  {/* KEY POINTS */}

                  {section.points.length > 0 && (
                    <div
                      className="
                        mt-7 rounded-2xl border
                        border-white/[0.06]
                        bg-white/[0.02] p-5 sm:p-6
                      "
                    >
                      <h3
                        className="
                          mb-5 text-sm font-bold
                          uppercase tracking-wider
                          text-orange-400
                        "
                      >
                        Key Points
                      </h3>

                      <ul className="space-y-4">
                        {section.points.map(
                          (point, index) => (
                            <li
                              key={index}
                              className="
                                flex items-start gap-3
                                text-sm leading-relaxed
                                text-neutral-300
                              "
                            >
                              <CheckCircle2
                                aria-hidden="true"
                                className="
                                  mt-0.5 h-5 w-5
                                  shrink-0 text-orange-500
                                "
                              />

                              <span>{point}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  )}

                  {/* PRIVACY POLICY LINK */}

                  {section.id === "privacy-and-data" && (
                    <Link
                      href="/privacy-policy"
                      className="
                        mt-6 inline-flex items-center
                        gap-2 rounded-xl border
                        border-orange-500/20
                        bg-orange-500/10 px-5 py-3
                        text-sm font-bold text-orange-400
                        transition hover:bg-orange-500/20
                      "
                    >
                      Read Privacy Policy

                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}

                  {/* BOOKING LINK */}

                  {section.id === "show-bookings" && (
                    <Link
                      href="/booking"
                      className="
                        mt-6 inline-flex items-center
                        gap-2 rounded-xl border
                        border-orange-500/20
                        bg-orange-500/10 px-5 py-3
                        text-sm font-bold text-orange-400
                        transition hover:bg-orange-500/20
                      "
                    >
                      Book a Comedy Show

                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  )}
                </article>
              );
            })}

            {/* ===============================================
                CONTACT INFORMATION
            =============================================== */}

            <article
              id="contact-information"
              className="
                scroll-mt-28 rounded-[2rem]
                border border-orange-500/20
                bg-gradient-to-br from-orange-500/10
                via-[#101010] to-red-500/5
                p-7 sm:p-10
              "
            >
              <div
                className="
                  mb-7 flex h-16 w-16 items-center
                  justify-center rounded-2xl
                  bg-orange-500/15
                "
              >
                <Mail className="h-8 w-8 text-orange-400" />
              </div>

              <p
                className="
                  mb-3 text-xs font-bold uppercase
                  tracking-[0.25em] text-orange-400
                "
              >
                Get In Touch
              </p>

              <h2 className="mb-5 text-3xl font-black">
                Contact Information
              </h2>

              <p className="leading-8 text-neutral-300">
                If you have questions, concerns or
                requests regarding these Terms and
                Conditions, copyright matters, bookings
                or website usage, please contact us
                through our official contact page.
              </p>

              <div
                className="
                  mt-7 grid gap-4 sm:grid-cols-2
                "
              >
                <div
                  className="
                    rounded-2xl border border-white/10
                    bg-black/20 p-5
                  "
                >
                  <p
                    className="
                      mb-2 text-xs font-bold uppercase
                      tracking-wider text-neutral-500
                    "
                  >
                    Platform
                  </p>

                  <p className="font-bold">
                    Mic Mein Mirchi
                  </p>
                </div>

                <div
                  className="
                    rounded-2xl border border-white/10
                    bg-black/20 p-5
                  "
                >
                  <p
                    className="
                      mb-2 text-xs font-bold uppercase
                      tracking-wider text-neutral-500
                    "
                  >
                    Creator
                  </p>

                  <p className="font-bold">
                    Abhishek Shrivastava
                  </p>
                </div>

                <div
                  className="
                    rounded-2xl border border-white/10
                    bg-black/20 p-5
                  "
                >
                  <p
                    className="
                      mb-2 text-xs font-bold uppercase
                      tracking-wider text-neutral-500
                    "
                  >
                    Category
                  </p>

                  <p className="font-bold">
                    Comedy &amp; Entertainment
                  </p>
                </div>

                <div
                  className="
                    rounded-2xl border border-white/10
                    bg-black/20 p-5
                  "
                >
                  <p
                    className="
                      mb-2 text-xs font-bold uppercase
                      tracking-wider text-neutral-500
                    "
                  >
                    Operating Region
                  </p>

                  <p className="font-bold">India</p>
                </div>
              </div>

              <Link
                href="/contact"
                className="
                  mt-8 inline-flex items-center
                  justify-center gap-3 rounded-xl
                  bg-gradient-to-r from-red-600
                  to-orange-600 px-7 py-4
                  font-bold text-white
                  shadow-[0_10px_30px_rgba(234,88,12,0.2)]
                  transition duration-300
                  hover:-translate-y-1
                  hover:from-red-500
                  hover:to-orange-500
                "
              >
                Contact Mic Mein Mirchi

                <ArrowRight className="h-5 w-5" />
              </Link>
            </article>

            {/* ===============================================
                FINAL NOTICE
            =============================================== */}

            <div
              className="
                flex items-start gap-4 rounded-2xl
                border border-yellow-500/15
                bg-yellow-500/[0.04] p-6
              "
            >
              <TriangleAlert
                className="
                  mt-1 h-6 w-6 shrink-0
                  text-yellow-400
                "
              />

              <div>
                <h3
                  className="
                    mb-2 font-bold text-yellow-400
                  "
                >
                  Important Notice
                </h3>

                <p
                  className="
                    text-sm leading-relaxed
                    text-neutral-400
                  "
                >
                  Please review these Terms and
                  Conditions together with our Privacy
                  Policy and any additional terms
                  applicable to particular services,
                  events or bookings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================
          BOTTOM CALL TO ACTION
      =================================================== */}

      <section
        className="
          relative overflow-hidden border-t
          border-white/10 bg-[#0C0C0C]
          px-5 py-24 sm:px-8
        "
      >
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute left-1/2
            top-1/2 h-96 w-96
            -translate-x-1/2 -translate-y-1/2
            rounded-full bg-red-600/10 blur-[120px]
          "
        />

        <div
          className="
            relative mx-auto max-w-4xl text-center
          "
        >
          <div
            className="
              mx-auto mb-7 flex h-20 w-20
              items-center justify-center rounded-3xl
              border border-orange-500/20
              bg-orange-500/10
            "
          >
            <Mic className="h-10 w-10 text-orange-400" />
          </div>

          <p
            className="
              mb-5 text-xs font-bold uppercase
              tracking-[0.35em] text-orange-400
            "
          >
            The Mic Is On
          </p>

          <h2
            className="
              text-4xl font-black tracking-tight
              sm:text-5xl md:text-6xl
            "
          >
            Keep Laughing.{" "}

            <span
              className="
                bg-gradient-to-r from-red-500
                to-orange-400 bg-clip-text
                text-transparent
              "
            >
              Stay Responsible.
            </span>
          </h2>

          <p
            className="
              mx-auto mt-6 max-w-2xl
              leading-relaxed text-neutral-400
              sm:text-lg
            "
          >
            Thank you for being part of the Mic Mein
            Mirchi community. Together, we celebrate
            creativity, humour and the joy of laughter.
          </p>

          <div
            className="
              mt-9 flex flex-wrap items-center
              justify-center gap-4
            "
          >
            <Link
              href="/"
              className="
                inline-flex items-center justify-center
                gap-3 rounded-xl bg-gradient-to-r
                from-red-600 to-orange-600
                px-7 py-4 font-bold text-white
                transition duration-300
                hover:-translate-y-1
              "
            >
              <ArrowLeft className="h-5 w-5" />

              Back to Home
            </Link>

            <Link
              href="/privacy-policy"
              className="
                inline-flex items-center justify-center
                gap-3 rounded-xl border border-white/15
                bg-white/[0.04] px-7 py-4
                font-bold text-white transition
                hover:border-orange-500/40
                hover:bg-orange-500/10
              "
            >
              <ShieldCheck className="h-5 w-5" />

              Privacy Policy
            </Link>
          </div>

          <div className="mt-14">
            <p className="text-2xl font-black">
              <span className="text-white">Mic Mein </span>

              <span className="text-red-500">Mirchi</span>

              {" "}🌶️
            </p>

            <p
              className="
                mt-2 text-sm font-medium
                tracking-wider text-neutral-500
              "
            >
              Sach Bhi, Satire Bhi, Mirchi Bhi!
            </p>

            <p className="mt-5 text-xs text-neutral-600">
              Created by Abhishek Shrivastava
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
