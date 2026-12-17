import type { Metadata } from "next";
import Link from "next/link";

import {
  ShieldCheck,
  LockKeyhole,
  Database,
  Eye,
  Cookie,
  Globe,
  Users,
  UserCheck,
  Mail,
  CalendarDays,
  ArrowRight,
  ArrowLeft,
  FileText,
  Fingerprint,
  RefreshCw,
  Server,
  ExternalLink,
  CircleCheck,
} from "lucide-react";

/* ==========================================
   SEO METADATA
========================================== */

export const metadata: Metadata = {
  title: "Privacy Policy | Mic Mein Mirchi",

  description:
    "Learn how Mic Mein Mirchi handles personal information, cookies, third-party services and your privacy rights.",

  keywords: [
    "Mic Mein Mirchi Privacy Policy",
    "Privacy Policy",
    "Data Protection",
    "Stand Up Comedy",
    "User Privacy",
    "Cookie Policy",
    "Abhishek Shrivastava",
  ],

  robots: {
    index: true,
    follow: true,
  },

  alternates: {
    canonical: "/privacy-policy",
  },

  openGraph: {
    title: "Privacy Policy | Mic Mein Mirchi",
    description:
      "Your privacy matters. Understand how Mic Mein Mirchi handles your information.",
    type: "website",
    siteName: "Mic Mein Mirchi",
  },
};

/* ==========================================
   POLICY CONFIGURATION
========================================== */

const lastUpdated = "December 17, 2026";

const sections = [
  {
    id: "introduction",
    title: "Introduction",
    icon: FileText,
  },
  {
    id: "information-collection",
    title: "Information We Collect",
    icon: Database,
  },
  {
    id: "information-usage",
    title: "How We Use Information",
    icon: Eye,
  },
  {
    id: "cookies",
    title: "Cookies and Tracking",
    icon: Cookie,
  },
  {
    id: "third-party-services",
    title: "Third-Party Services",
    icon: Globe,
  },
  {
    id: "data-sharing",
    title: "Information Sharing",
    icon: Users,
  },
  {
    id: "data-security",
    title: "Data Security",
    icon: LockKeyhole,
  },
  {
    id: "data-retention",
    title: "Data Retention",
    icon: Server,
  },
  {
    id: "privacy-rights",
    title: "Your Privacy Rights",
    icon: Fingerprint,
  },
  {
    id: "children-privacy",
    title: "Children's Privacy",
    icon: UserCheck,
  },
  {
    id: "policy-updates",
    title: "Policy Updates",
    icon: RefreshCw,
  },
  {
    id: "contact",
    title: "Contact Us",
    icon: Mail,
  },
];

/* ==========================================
   PRIVACY HIGHLIGHTS
========================================== */

const privacyHighlights = [
  {
    icon: ShieldCheck,
    title: "Privacy Matters",
    description:
      "We aim to handle personal information responsibly.",
  },
  {
    icon: LockKeyhole,
    title: "Data Protection",
    description:
      "Reasonable safeguards help protect personal information.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description:
      "Understand why and how information may be used.",
  },
  {
    icon: UserCheck,
    title: "Your Choices",
    description:
      "You may exercise applicable rights over your information.",
  },
];

/* ==========================================
   THIRD-PARTY SERVICES
========================================== */

const thirdPartyServices = [
  {
    name: "YouTube",
    description:
      "Comedy videos, stand-up performances and embedded video content.",
    href: "https://policies.google.com/privacy",
  },
  {
    name: "Facebook",
    description:
      "Social media content, community engagement and comedy reels.",
    href: "https://www.facebook.com/privacy/policy/",
  },
  {
    name: "Instagram",
    description:
      "Short-form comedy videos, reels and social media content.",
    href: "https://privacycenter.instagram.com/policy/",
  },
];

/* ==========================================
   REUSABLE POLICY SECTION
========================================== */

interface PolicySectionProps {
  id: string;
  number: string;
  title: string;
  icon: typeof ShieldCheck;
  children: React.ReactNode;
}

function PolicySection({
  id,
  number,
  title,
  icon: Icon,
  children,
}: PolicySectionProps) {
  return (
    <section
      id={id}
      className="group scroll-mt-32 rounded-3xl border
      border-white/10 bg-[#111111] p-6 transition-all
      duration-500 hover:border-orange-500/30
      sm:p-8 lg:p-10"
    >
      <div className="mb-6 flex items-start gap-4">

        <div
          className="flex h-14 w-14 shrink-0
          items-center justify-center rounded-2xl
          border border-orange-500/20
          bg-linear-to-br from-red-600/20
          to-orange-500/10 text-orange-400
          transition-transform duration-300
          group-hover:scale-105"
        >
          <Icon className="h-6 w-6" />
        </div>

        <div>
          <span
            className="text-xs font-bold uppercase
            tracking-[0.2em] text-orange-500"
          >
            Section {number}
          </span>

          <h2
            className="mt-1 text-2xl font-black
            tracking-tight text-white sm:text-3xl"
          >
            {title}
          </h2>
        </div>

      </div>

      <div
        className="space-y-5 text-sm leading-8
        text-neutral-400 sm:text-base"
      >
        {children}
      </div>
    </section>
  );
}

/* ==========================================
   REUSABLE POLICY LIST
========================================== */

function PolicyList({
  items,
}: {
  items: string[];
}) {
  return (
    <ul className="space-y-4">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-3"
        >
          <CircleCheck
            className="mt-1.5 h-5 w-5 shrink-0
            text-orange-500"
          />

          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ==========================================
   MAIN PRIVACY POLICY PAGE
========================================== */

export default function PrivacyPolicyPage() {
  return (
    <main
      className="min-h-screen overflow-hidden
      bg-[#080808] text-white"
    >

      {/* ===================================
          HERO SECTION
      =================================== */}

      <section
        className="relative isolate overflow-hidden
        border-b border-white/10"
      >

        {/* Background Effects */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute
          inset-0 -z-10 overflow-hidden"
        >
          <div
            className="absolute -left-40 top-0
            h-96 w-96 rounded-full
            bg-red-600/10 blur-[120px]"
          />

          <div
            className="absolute -right-40 top-10
            h-96 w-96 rounded-full
            bg-orange-500/10 blur-[120px]"
          />

          <div
            className="absolute inset-0
            bg-[radial-gradient(circle_at_center,#ffffff08_1px,transparent_1px)]
            bg-size-[28px_28px]"
          />

          <div
            className="absolute inset-0
            bg-linear-to-b from-transparent
            to-[#080808]"
          />
        </div>

        <div
          className="mx-auto max-w-7xl px-5
          py-20 sm:px-8 sm:py-24 lg:px-12
          lg:py-32"
        >

          {/* Breadcrumb */}

          <nav
            aria-label="Breadcrumb"
            className="mb-12 flex flex-wrap
            items-center gap-3 text-sm
            text-neutral-500"
          >
            <Link
              href="/"
              className="transition-colors
              hover:text-orange-400"
            >
              Home
            </Link>

            <span aria-hidden="true">/</span>

            <span
              aria-current="page"
              className="font-medium text-orange-400"
            >
              Privacy Policy
            </span>
          </nav>

          {/* Hero Content */}

          <div className="mx-auto max-w-4xl text-center">

            <div
              className="mx-auto mb-8 flex h-24 w-24
              items-center justify-center rounded-4xl
              border border-orange-500/30
              bg-linear-to-br from-red-600/20
              to-orange-500/10
              shadow-[0_0_60px_rgba(249,115,22,0.12)]"
            >
              <ShieldCheck
                className="h-12 w-12 text-orange-400"
              />
            </div>

            <div
              className="mb-6 inline-flex items-center
              gap-2 rounded-full border
              border-orange-500/20 bg-orange-500/10
              px-5 py-2"
            >
              <LockKeyhole
                className="h-4 w-4 text-orange-400"
              />

              <span
                className="text-xs font-bold uppercase
                tracking-[0.2em] text-orange-400"
              >
                Privacy & Transparency
              </span>
            </div>

            <h1
              className="text-5xl font-black
              tracking-tight sm:text-7xl lg:text-8xl"
            >
              Privacy{" "}

              <span
                className="bg-linear-to-r
                from-red-500 via-orange-500
                to-yellow-400 bg-clip-text
                text-transparent"
              >
                Policy
              </span>
            </h1>

            <p
              className="mx-auto mt-7 max-w-2xl
              text-base leading-8 text-neutral-400
              sm:text-lg"
            >
              At Mic Mein Mirchi, comedy brings us
              together, and privacy matters. Learn how
              personal information may be collected,
              used and protected when you interact
              with our website.
            </p>

            <div
              className="mt-8 inline-flex items-center
              gap-3 rounded-full border border-white/10
              bg-white/5 px-5 py-3 text-sm
              text-neutral-400"
            >
              <CalendarDays
                className="h-4 w-4 text-orange-500"
              />

              Last Updated: {lastUpdated}
            </div>

          </div>
        </div>
      </section>

      {/* ===================================
          PRIVACY HIGHLIGHTS
      =================================== */}

      <section
        className="mx-auto max-w-7xl px-5
        py-16 sm:px-8 lg:px-12"
      >
        <div
          className="grid grid-cols-1 gap-5
          sm:grid-cols-2 lg:grid-cols-4"
        >
          {privacyHighlights.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-3xl
                border border-white/10
                bg-[#111111] p-6
                transition-all duration-500
                hover:-translate-y-1
                hover:border-orange-500/30"
              >
                <div
                  className="mb-5 flex h-14 w-14
                  items-center justify-center
                  rounded-2xl bg-orange-500/10
                  text-orange-400"
                >
                  <Icon className="h-6 w-6" />
                </div>

                <h3
                  className="mb-3 text-lg
                  font-bold text-white"
                >
                  {item.title}
                </h3>

                <p
                  className="text-sm leading-7
                  text-neutral-400"
                >
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================================
          MAIN POLICY CONTENT
      =================================== */}

      <section
        className="mx-auto max-w-7xl px-5
        pb-24 sm:px-8 lg:px-12"
      >

        <div
          className="grid grid-cols-1 gap-10
          lg:grid-cols-[280px_minmax(0,1fr)]"
        >

          {/* =================================
              SIDEBAR NAVIGATION
          ================================= */}

          <aside className="lg:sticky lg:top-28 lg:self-start">

            <div
              className="rounded-3xl border
              border-white/10 bg-[#111111] p-5"
            >

              <div
                className="mb-5 flex items-center
                gap-3 border-b border-white/10 pb-5"
              >
                <FileText
                  className="h-5 w-5 text-orange-500"
                />

                <h2 className="font-bold text-white">
                  Table of Contents
                </h2>
              </div>

              <nav
                aria-label="Privacy policy sections"
                className="space-y-2"
              >
                {sections.map((section) => {
                  const Icon = section.icon;

                  return (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="group flex items-center
                      gap-3 rounded-xl px-3 py-3
                      text-sm text-neutral-400
                      transition-all duration-300
                      hover:bg-orange-500/10
                      hover:text-orange-400
                      focus-visible:outline-2
                      focus-visible:outline-orange-500"
                    >
                      <Icon
                        className="h-4 w-4 shrink-0
                        text-neutral-500
                        group-hover:text-orange-400"
                      />

                      <span>{section.title}</span>
                    </a>
                  );
                })}
              </nav>

            </div>

            {/* Sidebar Help Card */}

            <div
              className="mt-6 rounded-3xl
              border border-orange-500/20
              bg-linear-to-br from-red-600/10
              to-orange-500/5 p-6"
            >
              <Mail
                className="mb-4 h-8 w-8
                text-orange-400"
              />

              <h3
                className="mb-2 text-lg font-bold"
              >
                Have Questions?
              </h3>

              <p
                className="mb-5 text-sm leading-7
                text-neutral-400"
              >
                Contact us for questions about privacy
                or your personal information.
              </p>

              <Link
                href="/contact"
                className="inline-flex items-center
                gap-2 text-sm font-bold
                text-orange-400 transition-colors
                hover:text-yellow-400"
              >
                Contact Us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

          </aside>

          {/* =================================
              POLICY SECTIONS
          ================================= */}

          <article className="min-w-0 space-y-7">

            {/* 01 - Introduction */}

            <PolicySection
              id="introduction"
              number="01"
              title="Introduction"
              icon={FileText}
            >
              <p>
                Welcome to{" "}
                <strong className="text-white">
                  Mic Mein Mirchi
                </strong>
                , a digital entertainment platform
                dedicated to stand-up comedy, desi
                humour, observational comedy,
                storytelling and social satire.
              </p>

              <p>
                This Privacy Policy explains how
                information may be collected, used,
                stored and disclosed when visitors
                access our website or interact with
                services made available through it.
              </p>

              <p>
                This policy applies to the Mic Mein
                Mirchi website. Third-party platforms
                may have separate privacy policies
                governing your interactions with them.
              </p>
            </PolicySection>

            {/* 02 - Information Collection */}

            <PolicySection
              id="information-collection"
              number="02"
              title="Information We Collect"
              icon={Database}
            >
              <p>
                Depending on the features available
                and how you interact with the website,
                the following types of information
                may be collected.
              </p>

              <h3 className="text-lg font-bold text-white">
                A. Information You Provide
              </h3>

              <PolicyList
                items={[
                  "Name and contact details submitted through website forms.",
                  "Email address provided for newsletter subscriptions.",
                  "Information submitted with comedy show or event enquiries.",
                  "Messages, feedback and suggestions you voluntarily provide.",
                  "Other information necessary to respond to your requests.",
                ]}
              />

              <h3 className="text-lg font-bold text-white">
                B. Technical Information
              </h3>

              <PolicyList
                items={[
                  "IP address and general network information.",
                  "Browser type and device information.",
                  "Operating system and website access information.",
                  "Pages visited and interactions with website features.",
                  "Technical logs used for website operation and security.",
                ]}
              />

              <p>
                The information actually collected
                depends on the website features,
                hosting configuration and services
                enabled at the time of your visit.
              </p>
            </PolicySection>

            {/* 03 - Information Usage */}

            <PolicySection
              id="information-usage"
              number="03"
              title="How We Use Information"
              icon={Eye}
            >
              <p>
                Where applicable, information may
                be used for the following purposes:
              </p>

              <PolicyList
                items={[
                  "Operating and maintaining the website.",
                  "Responding to questions, messages and feedback.",
                  "Processing comedy show and event enquiries.",
                  "Sending requested newsletters or updates.",
                  "Understanding website performance and accessibility.",
                  "Detecting technical issues, misuse and security incidents.",
                  "Meeting applicable legal obligations.",
                ]}
              />

              <p>
                Where consent is required, it should
                be obtained before processing
                personal information for that purpose.
              </p>
            </PolicySection>

            {/* 04 - Cookies */}

            <PolicySection
              id="cookies"
              number="04"
              title="Cookies and Tracking"
              icon={Cookie}
            >
              <p>
                Cookies are small data files that
                may be stored on your device when
                visiting a website. Mic Mein Mirchi
                or its service providers may use
                cookies and similar technologies.
              </p>

              <div className="grid gap-4 sm:grid-cols-2">

                {[
                  {
                    title: "Essential Cookies",
                    description:
                      "Support necessary website functionality and security.",
                  },
                  {
                    title: "Analytics Cookies",
                    description:
                      "If enabled, help measure website visits and performance.",
                  },
                  {
                    title: "Functional Cookies",
                    description:
                      "If enabled, remember selected settings and preferences.",
                  },
                  {
                    title: "Third-Party Cookies",
                    description:
                      "May be associated with embedded videos or external services.",
                  },
                ].map((cookie) => (
                  <div
                    key={cookie.title}
                    className="rounded-2xl border
                    border-white/10 bg-white/2 p-5"
                  >
                    <h3
                      className="mb-2 font-bold
                      text-orange-400"
                    >
                      {cookie.title}
                    </h3>

                    <p className="text-sm leading-7">
                      {cookie.description}
                    </p>
                  </div>
                ))}

              </div>

              <p>
                You can manage cookies through your
                browser settings and any cookie
                preference controls available on the
                website. Disabling certain cookies
                may affect website functionality.
              </p>
            </PolicySection>

            {/* 05 - Third Party Services */}

            <PolicySection
              id="third-party-services"
              number="05"
              title="Third-Party Services"
              icon={Globe}
            >
              <p>
                Mic Mein Mirchi may link to or embed
                content from external platforms,
                including YouTube, Facebook and
                Instagram.
              </p>

              <p>
                These services may process
                information independently according
                to their own privacy policies.
              </p>

              <div className="space-y-4">

                {thirdPartyServices.map((service) => (
                  <a
                    key={service.name}
                    href={service.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center
                    justify-between gap-4 rounded-2xl
                    border border-white/10
                    bg-white/2 p-5 transition-all
                    hover:border-orange-500/30
                    hover:bg-orange-500/5"
                  >
                    <div>
                      <h3
                        className="mb-1 font-bold
                        text-white"
                      >
                        {service.name}
                      </h3>

                      <p className="text-sm leading-7">
                        {service.description}
                      </p>
                    </div>

                    <ExternalLink
                      className="h-5 w-5 shrink-0
                      text-orange-400"
                    />
                  </a>
                ))}

              </div>

              <p>
                Please review the privacy policies
                of external services before sharing
                personal information with them.
              </p>
            </PolicySection>

            {/* 06 - Data Sharing */}

            <PolicySection
              id="data-sharing"
              number="06"
              title="Information Sharing"
              icon={Users}
            >
              <p>
                Personal information may be disclosed
                when necessary for legitimate website
                operations, requested services or
                applicable legal requirements.
              </p>

              <PolicyList
                items={[
                  "Website hosting and infrastructure providers.",
                  "Email delivery and communication service providers, if enabled.",
                  "Analytics or security providers, if enabled.",
                  "Authorized event partners where necessary for a requested service.",
                  "Authorities where disclosure is legally required.",
                ]}
              />

              <p>
                Any additional sharing practices
                should be disclosed when relevant
                services are introduced.
              </p>
            </PolicySection>

            {/* 07 - Data Security */}

            <PolicySection
              id="data-security"
              number="07"
              title="Data Security"
              icon={LockKeyhole}
            >
              <p>
                Protecting personal information is
                an important part of operating
                Mic Mein Mirchi.
              </p>

              <p>
                Appropriate security measures
                should be selected according to
                the information processed and
                the services implemented.
              </p>

              <PolicyList
                items={[
                  "Encrypted connections through HTTPS where configured.",
                  "Restricted access to personal information.",
                  "Secure handling of website credentials.",
                  "Regular dependency and software updates.",
                  "Monitoring and response to identified security concerns.",
                ]}
              />

              <div
                className="rounded-2xl border
                border-orange-500/20 bg-orange-500/5
                p-5"
              >
                <p className="text-sm text-orange-200">
                  No method of internet transmission
                  or electronic storage can guarantee
                  absolute security.
                </p>
              </div>
            </PolicySection>

            {/* 08 - Data Retention */}

            <PolicySection
              id="data-retention"
              number="08"
              title="Data Retention"
              icon={Server}
            >
              <p>
                Personal information should be
                retained only for as long as
                necessary to fulfil the purposes
                for which it was collected or
                meet applicable legal obligations.
              </p>

              <PolicyList
                items={[
                  "Responding to contact and booking enquiries.",
                  "Managing requested subscriptions and communications.",
                  "Maintaining necessary security and operational records.",
                  "Meeting applicable legal or regulatory requirements.",
                ]}
              />

              <p>
                Retention periods depend on the
                nature of the information, the
                services used and applicable law.
              </p>
            </PolicySection>

            {/* 09 - Privacy Rights */}

            <PolicySection
              id="privacy-rights"
              number="09"
              title="Your Privacy Rights"
              icon={Fingerprint}
            >
              <p>
                Depending on applicable data
                protection laws, you may have
                rights relating to your personal
                information.
              </p>

              <PolicyList
                items={[
                  "Request information about personal data being processed.",
                  "Request correction of inaccurate personal information.",
                  "Request deletion of eligible personal information.",
                  "Withdraw consent where processing depends on consent.",
                  "Unsubscribe from promotional communications.",
                  "Raise a privacy-related complaint or grievance.",
                  "Nominate another person to exercise applicable rights where permitted by law.",
                ]}
              />

              <p>
                You may submit a privacy-related
                request through our contact page.
                Identity verification may be
                required before certain requests
                can be processed.
              </p>
            </PolicySection>

            {/* 10 - Children Privacy */}

            <PolicySection
              id="children-privacy"
              number="10"
              title="Children's Privacy"
              icon={UserCheck}
            >
              <p>
                Mic Mein Mirchi is an entertainment
                website and is not designed to
                specifically collect personal
                information from children.
              </p>

              <p>
                Visitors under 18 should seek
                permission from a parent or
                guardian before submitting personal
                information or requesting services.
              </p>

              <p>
                Where applicable law requires
                verifiable parental consent before
                processing children&apos;s personal data,
                such consent must be obtained.
                Children should not be subjected to
                tracking or targeted advertising
                prohibited by applicable law.
              </p>

              <p>
                Parents or guardians who have
                concerns regarding a child&apos;s
                information may contact us to
                request appropriate action.
              </p>
            </PolicySection>

            {/* 11 - Policy Updates */}

            <PolicySection
              id="policy-updates"
              number="11"
              title="Changes to This Privacy Policy"
              icon={RefreshCw}
            >
              <p>
                This Privacy Policy may be updated
                to reflect changes in website
                functionality, services, technology
                or applicable legal requirements.
              </p>

              <p>
                Updated versions will be published
                on this page with a revised
                Last Updated date.
              </p>

              <p>
                Where required, material changes
                will be communicated through
                appropriate notices and new consent
                will be requested.
              </p>
            </PolicySection>

            {/* 12 - Contact */}

            <PolicySection
              id="contact"
              number="12"
              title="Contact Us"
              icon={Mail}
            >
              <p>
                If you have questions, concerns,
                feedback or requests regarding
                this Privacy Policy, please contact
                Mic Mein Mirchi.
              </p>

              <div
                className="rounded-3xl border
                border-white/10
                bg-linear-to-br from-white/5
                to-transparent p-6 sm:p-8"
              >
                <div className="space-y-5">

                  <div>
                    <p
                      className="text-xs font-bold
                      uppercase tracking-widest
                      text-orange-400"
                    >
                      Platform
                    </p>

                    <p className="mt-1 font-bold text-white">
                      Mic Mein Mirchi
                    </p>
                  </div>

                  <div>
                    <p
                      className="text-xs font-bold
                      uppercase tracking-widest
                      text-orange-400"
                    >
                      Creator
                    </p>

                    <p className="mt-1 font-bold text-white">
                      Abhishek Shrivastava
                    </p>
                  </div>

                  <div>
                    <p
                      className="text-xs font-bold
                      uppercase tracking-widest
                      text-orange-400"
                    >
                      Website Category
                    </p>

                    <p className="mt-1 text-white">
                      Stand-Up Comedy & Entertainment
                    </p>
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center
                    justify-center gap-3 rounded-full
                    bg-linear-to-r from-red-600
                    to-orange-600 px-7 py-4
                    text-sm font-bold text-white
                    transition-all duration-300
                    hover:scale-105
                    hover:shadow-[0_0_30px_rgba(249,115,22,0.25)]
                    focus-visible:outline-2
                    focus-visible:outline-orange-400"
                  >
                    <Mail className="h-5 w-5" />

                    Contact Our Team

                    <ArrowRight className="h-4 w-4" />
                  </Link>

                </div>
              </div>
            </PolicySection>

          </article>
        </div>
      </section>

      {/* ===================================
          BOTTOM CTA SECTION
      =================================== */}

      <section
        className="relative overflow-hidden
        border-t border-white/10"
      >

        <div
          aria-hidden="true"
          className="pointer-events-none absolute
          left-1/2 top-1/2 h-96 w-96
          -translate-x-1/2 -translate-y-1/2
          rounded-full bg-orange-600/10
          blur-[140px]"
        />

        <div
          className="relative mx-auto max-w-5xl
          px-6 py-20 text-center"
        >

          <ShieldCheck
            className="mx-auto mb-6 h-14 w-14
            text-orange-500"
          />

          <h2
            className="text-3xl font-black
            tracking-tight sm:text-5xl"
          >
            Your Privacy.{" "}

            <span
              className="bg-linear-to-r
              from-red-500 to-yellow-400
              bg-clip-text text-transparent"
            >
              Your Choices.
            </span>
          </h2>

          <p
            className="mx-auto mt-6 max-w-2xl
            text-base leading-8 text-neutral-400"
          >
            Thank you for being part of the
            Mic Mein Mirchi community. Enjoy the
            laughter, explore our content and
            stay informed about your privacy.
          </p>

          <div
            className="mt-10 flex flex-wrap
            items-center justify-center gap-4"
          >

            <Link
              href="/"
              className="inline-flex items-center
              justify-center gap-3 rounded-full
              bg-linear-to-r from-red-600
              to-orange-600 px-8 py-4
              text-sm font-bold text-white
              transition-all duration-300
              hover:scale-105"
            >
              <ArrowLeft className="h-4 w-4" />

              Back to Home
            </Link>

            <Link
              href="/terms-and-conditions"
              className="inline-flex items-center
              justify-center gap-3 rounded-full
              border border-white/15 bg-white/5
              px-8 py-4 text-sm font-bold
              text-white transition-all
              duration-300
              hover:border-orange-500/40
              hover:text-orange-400"
            >
              Terms & Conditions

              <ArrowRight className="h-4 w-4" />
            </Link>

          </div>

          <p
            className="mt-12 text-xs font-bold
            uppercase tracking-[0.25em]
            text-orange-500"
          >
            Sach Bhi, Satire Bhi, Mirchi Bhi!
          </p>

        </div>
      </section>

    </main>
  );
}