
"use client";

import { useState, type FormEvent } from "react";

import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  Mic2,
  Flame,
  CalendarDays,
  MapPin,
  Users,
  Building2,
  GraduationCap,
  PartyPopper,
  Theater,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  Clock3,
  ClipboardList,
  MessageSquare,
  Send,
  Loader2,
  AlertCircle,
  IndianRupee,
  Mail,
  UserRound,
  Phone,
  Ticket,
  ShieldCheck,
} from "lucide-react";

/* =====================================================
   TYPES
===================================================== */

interface BookingData {
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  eventType: string;
  eventDate: string;
  eventTime: string;
  location: string;
  audienceSize: string;
  duration: string;
  budget: string;
  message: string;
  consent: boolean;
}

type BookingStatus = "idle" | "loading" | "success" | "error";

/* =====================================================
   INITIAL FORM DATA
===================================================== */

const initialFormData: BookingData = {
  fullName: "",
  email: "",
  phone: "",
  organization: "",
  eventType: "",
  eventDate: "",
  eventTime: "",
  location: "",
  audienceSize: "",
  duration: "",
  budget: "",
  message: "",
  consent: false,
};

/* =====================================================
   EVENT CATEGORIES
===================================================== */

const eventCategories = [
  {
    icon: Building2,
    title: "Corporate Events",
    description:
      "Bring laughter to corporate gatherings, annual celebrations, team outings and employee engagement events.",
    label: "Work Meets Comedy",
  },
  {
    icon: GraduationCap,
    title: "College Festivals",
    description:
      "Energetic stand-up comedy, relatable campus humour and entertaining performances for student audiences.",
    label: "Campus Entertainment",
  },
  {
    icon: PartyPopper,
    title: "Private Events",
    description:
      "Make birthdays, family gatherings and special celebrations more memorable with relatable comedy.",
    label: "Personal Celebrations",
  },
  {
    icon: Theater,
    title: "Comedy Club Shows",
    description:
      "Enjoy dedicated stand-up performances featuring observational humour, desi stories and social satire.",
    label: "Live Entertainment",
  },
  {
    icon: Mic2,
    title: "Open Mic Events",
    description:
      "Bring fresh punchlines and engaging storytelling to creative communities and open mic platforms.",
    label: "Creative Experiences",
  },
  {
    icon: Sparkles,
    title: "Special Occasions",
    description:
      "Custom entertainment experiences designed around the occasion, audience and atmosphere of your event.",
    label: "Custom Experiences",
  },
];

/* =====================================================
   BOOKING PROCESS
===================================================== */

const bookingSteps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Submit Your Request",
    description:
      "Share your event details, preferred date, location and entertainment requirements.",
  },
  {
    number: "02",
    icon: MessageSquare,
    title: "Discuss Your Event",
    description:
      "Discuss availability, audience preferences, performance format and estimated pricing.",
  },
  {
    number: "03",
    icon: CalendarDays,
    title: "Confirm Your Booking",
    description:
      "Finalize the event schedule, performance requirements and agreed booking terms.",
  },
  {
    number: "04",
    icon: Mic2,
    title: "Let the Laughter Begin",
    description:
      "Get ready for an entertaining comedy experience filled with humour and memorable moments.",
  },
];

/* =====================================================
   PERFORMANCE FEATURES
===================================================== */

const performanceFeatures = [
  "Original stand-up comedy",
  "Relatable Indian humour",
  "Hindi and Hinglish performances",
  "Audience-friendly storytelling",
  "Customized comedy themes",
  "Interactive entertainment",
  "Observational humour",
  "Professional event coordination",
];

/* =====================================================
   FREQUENTLY ASKED QUESTIONS
===================================================== */

const faqs = [
  {
    question: "What types of events can I book?",
    answer:
      "You can submit booking enquiries for corporate events, college festivals, private celebrations, comedy club shows, open mic events and other special occasions.",
  },
  {
    question: "How much does a comedy performance cost?",
    answer:
      "Pricing depends on the event location, performance duration, audience size, travel requirements and customization. A quotation can be discussed after reviewing your enquiry.",
  },
  {
    question: "Can the comedy performance be customized?",
    answer:
      "Yes. You can mention your preferred comedy themes, audience demographics, language preferences and content restrictions in the booking enquiry.",
  },
  {
    question: "Which languages are available?",
    answer:
      "Mic Mein Mirchi primarily focuses on Hindi and Hinglish comedy. Specific language requirements can be discussed during event planning.",
  },
  {
    question: "How long is a stand-up comedy performance?",
    answer:
      "You can request performances ranging from 15 minutes to 60 minutes or longer. The final duration depends on the event format and agreed requirements.",
  },
  {
    question: "Can I book a performance outside Bengaluru?",
    answer:
      "Outstation booking enquiries are welcome. Availability, travel arrangements and associated expenses must be confirmed before the booking is finalized.",
  },
  {
    question: "Is my booking confirmed after submitting the form?",
    answer:
      "No. Submitting this form creates a booking enquiry only. Your booking is confirmed separately after availability, pricing and event terms are agreed.",
  },
  {
    question: "Can I request family-friendly comedy?",
    answer:
      "Yes. Mention your audience age group and content preferences in the form so that the proposed performance can be planned accordingly.",
  },
];

/* =====================================================
   SHARED STYLES
===================================================== */

const inputClass =
  "w-full rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-sm text-white outline-none transition duration-300 placeholder:text-neutral-600 focus:border-orange-500 focus:ring-4 focus:ring-orange-500/10";

const labelClass =
  "mb-3 flex items-center gap-2 text-sm font-semibold text-neutral-200";

const selectClass =
  `${inputClass} cursor-pointer appearance-none pr-10 [&>option]:bg-[#171717] [&>option]:text-white`;

/* =====================================================
   PAGE COMPONENT
===================================================== */

export default function BookingPage() {
  const [formData, setFormData] =
    useState<BookingData>(initialFormData);

  const [status, setStatus] =
    useState<BookingStatus>("idle");

  const [responseMessage, setResponseMessage] =
    useState("");

  const [activeFaq, setActiveFaq] =
    useState<number | null>(0);

  /* ===================================================
     UPDATE FORM FIELD
  =================================================== */

  function updateField<K extends keyof BookingData>(
    field: K,
    value: BookingData[K]
  ) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    if (status === "error" || status === "success") {
      setStatus("idle");
      setResponseMessage("");
    }
  }

  /* ===================================================
     HANDLE EVENT CATEGORY
  =================================================== */

  function selectEvent(title: string) {
    updateField("eventType", title);

    document
      .getElementById("booking-form")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  }

  /* ===================================================
     HANDLE FORM SUBMISSION
  =================================================== */

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (status === "loading") return;

    setStatus("idle");
    setResponseMessage("");

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.eventType ||
      !formData.eventDate ||
      !formData.location.trim() ||
      !formData.audienceSize ||
      !formData.duration
    ) {
      setStatus("error");
      setResponseMessage(
        "Please complete all required fields."
      );
      return;
    }

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email.trim())) {
      setStatus("error");
      setResponseMessage(
        "Please enter a valid email address."
      );
      return;
    }

    const phoneDigits = formData.phone.replace(
      /\D/g,
      ""
    );

    if (
      phoneDigits.length < 10 ||
      phoneDigits.length > 15
    ) {
      setStatus("error");
      setResponseMessage(
        "Please enter a valid phone number."
      );
      return;
    }

    const today = new Date();

    const localToday = [
      today.getFullYear(),
      String(today.getMonth() + 1).padStart(2, "0"),
      String(today.getDate()).padStart(2, "0"),
    ].join("-");

    if (formData.eventDate < localToday) {
      setStatus("error");
      setResponseMessage(
        "Please select today's date or a future event date."
      );
      return;
    }

    if (!formData.consent) {
      setStatus("error");
      setResponseMessage(
        "Please accept the privacy policy before submitting."
      );
      return;
    }

    try {
      setStatus("loading");

      const response = await fetch("/api/booking", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          organization: formData.organization.trim(),
          location: formData.location.trim(),
          message: formData.message.trim(),
        }),
      });

      const result = await response
        .json()
        .catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.message ||
            "Unable to submit your booking enquiry. Please try again."
        );
      }

      setStatus("success");

      setResponseMessage(
        result?.message ||
          "Your booking enquiry has been submitted successfully."
      );

      setFormData({ ...initialFormData });
    } catch (error) {
      setStatus("error");

      setResponseMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#090909] text-white selection:bg-orange-500 selection:text-white">

      {/* ================================================
          HERO SECTION
      ================================================ */}

      <section className="relative isolate flex min-h-[680px] items-center overflow-hidden px-6 py-28 lg:px-12">

        {/* Background Effects */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(234,88,12,0.19),transparent_55%)]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-20 -z-10 h-[400px] w-[400px] rounded-full bg-red-700/10 blur-[120px]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:60px_60px]"
        />

        <div className="mx-auto grid w-full max-w-7xl items-center gap-20 lg:grid-cols-2">

          {/* Hero Content */}

          <div>

            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-orange-500/25 bg-orange-500/10 px-5 py-3">

              <Flame className="h-4 w-4 text-orange-500" />

              <span className="text-xs font-bold uppercase tracking-[0.22em] text-orange-400">
                Booking Enquiries
              </span>

            </div>

            <h1 className="text-6xl font-black leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">

              Bring the

              <span className="mt-2 block bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
                Mirchi
              </span>

              <span className="block">
                to Your Event.
              </span>

            </h1>

            <p className="mt-8 max-w-xl text-lg leading-9 text-neutral-400">

              Turn ordinary gatherings into unforgettable
              experiences with original stand-up comedy,
              desi humour, relatable storytelling and
              entertaining punchlines.

            </p>

            <p className="mt-5 text-xl font-bold text-orange-400">

              Sach Bhi, Satire Bhi, Mirchi Bhi!

            </p>

            <div className="mt-10 flex flex-wrap gap-4">

              <a
                href="#booking-form"
                className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-red-600 to-orange-500 px-8 py-5 text-sm font-bold shadow-2xl shadow-orange-600/20 transition hover:-translate-y-1 hover:shadow-orange-600/40"
              >

                <CalendarDays className="h-5 w-5" />

                Book a Performance

                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />

              </a>

              <a
                href="#event-types"
                className="inline-flex items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/[0.04] px-8 py-5 text-sm font-semibold transition hover:border-orange-500/50 hover:bg-orange-500/10"
              >

                Explore Events

                <ArrowUpRight className="h-5 w-5" />

              </a>

            </div>

          </div>

          {/* Hero Artwork */}

          <div className="relative mx-auto flex aspect-square w-full max-w-[480px] items-center justify-center">

            <div className="absolute inset-0 rounded-full bg-orange-500/10 blur-[90px]" />

            <div className="absolute inset-2 rounded-full border border-orange-500/15" />

            <div className="absolute inset-10 rounded-full border border-dashed border-orange-500/20" />

            <div className="absolute inset-20 rounded-full border border-orange-500/30" />

            <div className="relative flex aspect-square w-[70%] flex-col items-center justify-center rounded-full border-2 border-orange-500/60 bg-gradient-to-br from-[#241009] to-black shadow-[0_0_90px_rgba(249,115,22,0.2)]">

              <Flame className="mb-3 h-12 w-12 text-orange-500" />

              <Mic2 className="h-28 w-28 text-orange-400 drop-shadow-[0_0_25px_rgba(249,115,22,0.8)] sm:h-36 sm:w-36" strokeWidth={1.4} />

              <p className="mt-6 text-xl font-black tracking-wide sm:text-3xl">

                MIC MEIN

              </p>

              <p className="bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-4xl font-black italic text-transparent sm:text-5xl">

                MIRCHI

              </p>

              <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.25em] text-neutral-400 sm:text-xs">

                Stand-Up Comedy

              </p>

            </div>

            <div className="absolute left-0 top-[15%] rounded-2xl border border-white/10 bg-[#171717]/95 p-4 shadow-2xl backdrop-blur-xl">

              <Ticket className="mb-2 h-6 w-6 text-orange-400" />

              <p className="text-xs font-bold">
                Live Entertainment
              </p>

            </div>

            <div className="absolute bottom-[12%] right-0 rounded-2xl border border-white/10 bg-[#171717]/95 p-4 shadow-2xl backdrop-blur-xl">

              <Users className="mb-2 h-6 w-6 text-yellow-400" />

              <p className="text-xs font-bold">
                Audience Engagement
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* ================================================
          QUICK HIGHLIGHTS
      ================================================ */}

      <section className="border-y border-white/10 bg-white/[0.025] px-6 py-10">

        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 lg:grid-cols-4">

          {[
            {
              icon: Mic2,
              title: "Live Comedy",
              description: "Original performances",
            },
            {
              icon: Clock3,
              title: "Flexible Duration",
              description: "Event-based formats",
            },
            {
              icon: MapPin,
              title: "Location Flexible",
              description: "Subject to availability",
            },
            {
              icon: Users,
              title: "Audience Focused",
              description: "Customized entertainment",
            },
          ].map((item) => {

            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex flex-col items-center gap-3 text-center"
              >

                <Icon className="h-8 w-8 text-orange-500" />

                <h2 className="font-bold">
                  {item.title}
                </h2>

                <p className="text-xs text-neutral-400 sm:text-sm">
                  {item.description}
                </p>

              </div>
            );
          })}

        </div>

      </section>

      {/* ================================================
          EVENT CATEGORIES
      ================================================ */}

      <section
        id="event-types"
        className="scroll-mt-24 px-6 py-28 lg:px-12"
      >

        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-16 max-w-3xl text-center">

            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-orange-500">

              Entertainment for Every Occasion

            </p>

            <h2 className="text-4xl font-black sm:text-6xl">

              Your Event.

              <span className="block text-orange-500">
                Our Punchlines.
              </span>

            </h2>

            <p className="mt-6 leading-8 text-neutral-400">

              Choose the perfect stand-up comedy
              experience for your audience and make
              your next gathering more entertaining.

            </p>

          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            {eventCategories.map((event) => {

              const Icon = event.icon;

              return (

                <article
                  key={event.title}
                  className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent p-8 transition duration-500 hover:-translate-y-2 hover:border-orange-500/40"
                >

                  <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-orange-500/10 blur-3xl transition group-hover:bg-orange-500/20" />

                  <div className="relative">

                    <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10">

                      <Icon className="h-8 w-8 text-orange-400" />

                    </div>

                    <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-orange-500">

                      {event.label}

                    </p>

                    <h3 className="mb-4 text-2xl font-black">

                      {event.title}

                    </h3>

                    <p className="min-h-[100px] text-sm leading-7 text-neutral-400">

                      {event.description}

                    </p>

                    <button
                      type="button"
                      onClick={() => selectEvent(event.title)}
                      className="mt-6 inline-flex items-center gap-3 text-sm font-bold text-orange-400 transition hover:text-yellow-400"
                    >

                      Request Booking

                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" />

                    </button>

                  </div>

                </article>

              );
            })}

          </div>

        </div>

      </section>

      {/* ================================================
          PERFORMANCE EXPERIENCE
      ================================================ */}

      <section className="relative overflow-hidden border-y border-white/10 bg-[#101010] px-6 py-24 lg:px-12">

        <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-red-600/10 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

          <div>

            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-orange-500">

              The Mic Mein Mirchi Experience

            </p>

            <h2 className="text-4xl font-black leading-tight sm:text-6xl">

              More Than

              <span className="block text-orange-500">
                Just Comedy.
              </span>

            </h2>

            <p className="mt-6 text-lg leading-9 text-neutral-400">

              Everyday observations, Indian culture,
              relatable situations and a generous
              serving of humour — brought together
              through the art of stand-up comedy.

            </p>

            <div className="mt-8 border-l-4 border-orange-500 pl-6">

              <p className="text-2xl font-bold italic leading-relaxed">

                “Zindagi ne diye problems, humne bana
                diye punchlines!”

              </p>

              <p className="mt-4 text-sm text-orange-400">

                — Mic Mein Mirchi

              </p>

            </div>

          </div>

          <div className="grid gap-4 sm:grid-cols-2">

            {performanceFeatures.map((feature) => (

              <div
                key={feature}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/40 p-5 transition hover:border-orange-500/30"
              >

                <CheckCircle2 className="h-6 w-6 shrink-0 text-orange-500" />

                <span className="text-sm font-medium leading-relaxed text-neutral-200">

                  {feature}

                </span>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ================================================
          BOOKING PROCESS
      ================================================ */}

      <section className="px-6 py-28 lg:px-12">

        <div className="mx-auto max-w-7xl">

          <div className="mb-16 text-center">

            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-orange-500">

              Simple Booking Process

            </p>

            <h2 className="text-4xl font-black sm:text-6xl">

              How It <span className="text-orange-500">Works.</span>

            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-neutral-400">

              From your first enquiry to the final
              punchline, here is how the booking
              process works.

            </p>

          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {bookingSteps.map((step) => {

              const Icon = step.icon;

              return (

                <article
                  key={step.number}
                  className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#121212] p-7"
                >

                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-2 text-8xl font-black text-white/[0.035]"
                  >

                    {step.number}

                  </span>

                  <div className="relative">

                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-600 to-orange-500">

                      <Icon className="h-7 w-7" />

                    </div>

                    <p className="mb-3 text-xs font-bold uppercase tracking-widest text-orange-500">

                      Step {step.number}

                    </p>

                    <h3 className="mb-4 text-xl font-black">

                      {step.title}

                    </h3>

                    <p className="text-sm leading-7 text-neutral-400">

                      {step.description}

                    </p>

                  </div>

                </article>

              );
            })}

          </div>

        </div>

      </section>

      {/* ================================================
          BOOKING FORM SECTION
      ================================================ */}

      <section
        id="booking-form"
        className="scroll-mt-24 border-y border-white/10 bg-[#101010] px-6 py-28 lg:px-12"
      >

        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.5fr]">

          {/* Booking Information */}

          <div className="lg:sticky lg:top-28 lg:self-start">

            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange-500/25 bg-orange-500/10 px-5 py-3">

              <CalendarDays className="h-4 w-4 text-orange-500" />

              <span className="text-xs font-bold uppercase tracking-widest text-orange-400">

                Booking Request

              </span>

            </div>

            <h2 className="text-5xl font-black leading-tight sm:text-6xl">

              Let&apos;s Make

              <span className="block text-orange-500">

                People Laugh.

              </span>

            </h2>

            <p className="mt-6 leading-8 text-neutral-400">

              Planning a corporate event, college
              festival, comedy night or private
              celebration? Share your requirements
              using the booking form.

            </p>

            <div className="mt-10 space-y-5">

              {[
                {
                  icon: CalendarDays,
                  title: "Event Availability",
                  description:
                    "Performance dates are subject to confirmation.",
                },
                {
                  icon: IndianRupee,
                  title: "Customized Pricing",
                  description:
                    "Quotations are based on your event requirements.",
                },
                {
                  icon: MapPin,
                  title: "Event Location",
                  description:
                    "Local and outstation enquiries are welcome.",
                },
                {
                  icon: ShieldCheck,
                  title: "Privacy",
                  description:
                    "Your information should only be used for relevant booking communication.",
                },
              ].map((item) => {

                const Icon = item.icon;

                return (

                  <div
                    key={item.title}
                    className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                  >

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10">

                      <Icon className="h-6 w-6 text-orange-500" />

                    </div>

                    <div>

                      <h3 className="font-bold">

                        {item.title}

                      </h3>

                      <p className="mt-2 text-sm leading-6 text-neutral-400">

                        {item.description}

                      </p>

                    </div>

                  </div>

                );
              })}

            </div>

            <div className="mt-8 rounded-2xl border border-yellow-500/20 bg-yellow-500/[0.05] p-6">

              <div className="flex items-center gap-3">

                <AlertCircle className="h-5 w-5 shrink-0 text-yellow-500" />

                <h3 className="font-bold text-yellow-400">

                  Important Information

                </h3>

              </div>

              <p className="mt-3 text-sm leading-7 text-neutral-400">

                Submitting an enquiry does not guarantee
                a confirmed booking. Availability, pricing
                and performance terms must be finalized
                separately.

              </p>

            </div>

          </div>

          {/* Booking Form */}

          <div className="rounded-[2rem] border border-white/10 bg-[#151515] p-6 shadow-2xl sm:p-10">

            <div className="mb-10">

              <h3 className="text-3xl font-black sm:text-4xl">

                Booking Enquiry Form

              </h3>

              <p className="mt-3 text-sm leading-7 text-neutral-400">

                Complete the information below to
                request a comedy performance.

              </p>

              <p className="mt-3 text-xs text-orange-400">

                * Required fields

              </p>

            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-10"
            >

              {/* ========================================
                  PERSONAL INFORMATION
              ======================================== */}

              <fieldset
                disabled={status === "loading"}
                className="space-y-6"
              >

                <legend className="mb-6 flex w-full items-center gap-3 border-b border-white/10 pb-4 text-lg font-bold">

                  <UserRound className="h-6 w-6 text-orange-500" />

                  Personal Information

                </legend>

                <div className="grid gap-6 md:grid-cols-2">

                  {/* Full Name */}

                  <div>

                    <label
                      htmlFor="fullName"
                      className={labelClass}
                    >

                      Full Name *

                    </label>

                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      maxLength={100}
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={(event) =>
                        updateField(
                          "fullName",
                          event.target.value
                        )
                      }
                      className={inputClass}
                    />

                  </div>

                  {/* Email */}

                  <div>

                    <label
                      htmlFor="email"
                      className={labelClass}
                    >

                      <Mail className="h-4 w-4 text-orange-500" />

                      Email Address *

                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={254}
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(event) =>
                        updateField(
                          "email",
                          event.target.value
                        )
                      }
                      className={inputClass}
                    />

                  </div>

                  {/* Phone */}

                  <div>

                    <label
                      htmlFor="phone"
                      className={labelClass}
                    >

                      <Phone className="h-4 w-4 text-orange-500" />

                      Phone Number *

                    </label>

                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      maxLength={20}
                      placeholder="+91 XXXXX XXXXX"
                      value={formData.phone}
                      onChange={(event) =>
                        updateField(
                          "phone",
                          event.target.value
                        )
                      }
                      className={inputClass}
                    />

                  </div>

                  {/* Organization */}

                  <div>

                    <label
                      htmlFor="organization"
                      className={labelClass}
                    >

                      Organization / Company

                    </label>

                    <input
                      id="organization"
                      name="organization"
                      type="text"
                      autoComplete="organization"
                      maxLength={150}
                      placeholder="Organization name"
                      value={formData.organization}
                      onChange={(event) =>
                        updateField(
                          "organization",
                          event.target.value
                        )
                      }
                      className={inputClass}
                    />

                  </div>

                </div>

              </fieldset>

              {/* ========================================
                  EVENT INFORMATION
              ======================================== */}

              <fieldset
                disabled={status === "loading"}
                className="space-y-6"
              >

                <legend className="mb-6 flex w-full items-center gap-3 border-b border-white/10 pb-4 text-lg font-bold">

                  <CalendarDays className="h-6 w-6 text-orange-500" />

                  Event Information

                </legend>

                {/* Event Type */}

                <div>

                  <label
                    htmlFor="eventType"
                    className={labelClass}
                  >

                    Event Type *

                  </label>

                  <div className="relative">

                    <select
                      id="eventType"
                      name="eventType"
                      required
                      value={formData.eventType}
                      onChange={(event) =>
                        updateField(
                          "eventType",
                          event.target.value
                        )
                      }
                      className={selectClass}
                    >

                      <option value="">
                        Select event type
                      </option>

                      {eventCategories.map((category) => (

                        <option
                          key={category.title}
                          value={category.title}
                        >

                          {category.title}

                        </option>

                      ))}

                      <option value="Other">

                        Other

                      </option>

                    </select>

                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />

                  </div>

                </div>

                <div className="grid gap-6 md:grid-cols-2">

                  {/* Event Date */}

                  <div>

                    <label
                      htmlFor="eventDate"
                      className={labelClass}
                    >

                      Preferred Event Date *

                    </label>

                    <input
                      id="eventDate"
                      name="eventDate"
                      type="date"
                      required
                      value={formData.eventDate}
                      onChange={(event) =>
                        updateField(
                          "eventDate",
                          event.target.value
                        )
                      }
                      className={`${inputClass} [color-scheme:dark]`}
                    />

                  </div>

                  {/* Event Time */}

                  <div>

                    <label
                      htmlFor="eventTime"
                      className={labelClass}
                    >

                      Preferred Event Time

                    </label>

                    <input
                      id="eventTime"
                      name="eventTime"
                      type="time"
                      value={formData.eventTime}
                      onChange={(event) =>
                        updateField(
                          "eventTime",
                          event.target.value
                        )
                      }
                      className={`${inputClass} [color-scheme:dark]`}
                    />

                  </div>

                </div>

                {/* Event Location */}

                <div>

                  <label
                    htmlFor="location"
                    className={labelClass}
                  >

                    <MapPin className="h-4 w-4 text-orange-500" />

                    Event City / Venue *

                  </label>

                  <input
                    id="location"
                    name="location"
                    type="text"
                    required
                    maxLength={200}
                    placeholder="Enter city and venue name"
                    value={formData.location}
                    onChange={(event) =>
                      updateField(
                        "location",
                        event.target.value
                      )
                    }
                    className={inputClass}
                  />

                </div>

                <div className="grid gap-6 md:grid-cols-2">

                  {/* Audience Size */}

                  <div>

                    <label
                      htmlFor="audienceSize"
                      className={labelClass}
                    >

                      <Users className="h-4 w-4 text-orange-500" />

                      Audience Size *

                    </label>

                    <div className="relative">

                      <select
                        id="audienceSize"
                        name="audienceSize"
                        required
                        value={formData.audienceSize}
                        onChange={(event) =>
                          updateField(
                            "audienceSize",
                            event.target.value
                          )
                        }
                        className={selectClass}
                      >

                        <option value="">
                          Select audience size
                        </option>

                        <option value="Under 50">
                          Under 50 people
                        </option>

                        <option value="50-100">
                          50 – 100 people
                        </option>

                        <option value="101-250">
                          101 – 250 people
                        </option>

                        <option value="251-500">
                          251 – 500 people
                        </option>

                        <option value="501-1000">
                          501 – 1000 people
                        </option>

                        <option value="1000+">
                          More than 1000 people
                        </option>

                      </select>

                      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />

                    </div>

                  </div>

                  {/* Performance Duration */}

                  <div>

                    <label
                      htmlFor="duration"
                      className={labelClass}
                    >

                      <Clock3 className="h-4 w-4 text-orange-500" />

                      Performance Duration *

                    </label>

                    <div className="relative">

                      <select
                        id="duration"
                        name="duration"
                        required
                        value={formData.duration}
                        onChange={(event) =>
                          updateField(
                            "duration",
                            event.target.value
                          )
                        }
                        className={selectClass}
                      >

                        <option value="">
                          Select duration
                        </option>

                        <option value="15 Minutes">
                          15 Minutes
                        </option>

                        <option value="30 Minutes">
                          30 Minutes
                        </option>

                        <option value="45 Minutes">
                          45 Minutes
                        </option>

                        <option value="60 Minutes">
                          60 Minutes
                        </option>

                        <option value="90 Minutes">
                          90 Minutes
                        </option>

                        <option value="Custom Duration">
                          Custom Duration
                        </option>

                      </select>

                      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />

                    </div>

                  </div>

                </div>

                {/* Event Budget */}

                <div>

                  <label
                    htmlFor="budget"
                    className={labelClass}
                  >

                    <IndianRupee className="h-4 w-4 text-orange-500" />

                    Estimated Budget

                  </label>

                  <div className="relative">

                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={(event) =>
                        updateField(
                          "budget",
                          event.target.value
                        )
                      }
                      className={selectClass}
                    >

                      <option value="">
                        Select estimated budget
                      </option>

                      <option value="Below INR 5000">
                        Below ₹5,000
                      </option>

                      <option value="INR 5000-10000">
                        ₹5,000 – ₹10,000
                      </option>

                      <option value="INR 10000-25000">
                        ₹10,000 – ₹25,000
                      </option>

                      <option value="INR 25000-50000">
                        ₹25,000 – ₹50,000
                      </option>

                      <option value="INR 50000+">
                        Above ₹50,000
                      </option>

                      <option value="To Be Discussed">
                        To Be Discussed
                      </option>

                    </select>

                    <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />

                  </div>

                  <p className="mt-3 text-xs leading-6 text-neutral-500">

                    These are enquiry budget ranges,
                    not confirmed performance prices.

                  </p>

                </div>

              </fieldset>

              {/* ========================================
                  ADDITIONAL REQUIREMENTS
              ======================================== */}

              <fieldset
                disabled={status === "loading"}
                className="space-y-6"
              >

                <legend className="mb-6 flex w-full items-center gap-3 border-b border-white/10 pb-4 text-lg font-bold">

                  <MessageSquare className="h-6 w-6 text-orange-500" />

                  Additional Requirements

                </legend>

                <div>

                  <label
                    htmlFor="message"
                    className={labelClass}
                  >

                    Tell Us About Your Event

                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    maxLength={1000}
                    placeholder="Describe your event, audience, preferred comedy themes, language preferences and any special requirements..."
                    value={formData.message}
                    onChange={(event) =>
                      updateField(
                        "message",
                        event.target.value
                      )
                    }
                    className={`${inputClass} min-h-[160px] resize-y leading-7`}
                  />

                  <p className="mt-2 text-right text-xs text-neutral-500">

                    {formData.message.length}/1000 characters

                  </p>

                </div>

                {/* Privacy Consent */}

                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5">

                  <input
                    id="consent"
                    name="consent"
                    type="checkbox"
                    required
                    checked={formData.consent}
                    onChange={(event) =>
                      updateField(
                        "consent",
                        event.target.checked
                      )
                    }
                    className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-orange-500"
                  />

                  <label
                    htmlFor="consent"
                    className="cursor-pointer text-sm leading-7 text-neutral-400"
                  >

                    I agree to the{" "}

                    <Link
                      href="/privacy-policy"
                      className="font-semibold text-orange-400 hover:underline"
                    >

                      Privacy Policy

                    </Link>

                    {" "}and consent to being contacted
                    regarding this booking enquiry. *

                  </label>

                </div>

              </fieldset>

              {/* ========================================
                  RESPONSE MESSAGE
              ======================================== */}

              {status === "success" && (

                <div
                  role="status"
                  className="flex items-start gap-4 rounded-2xl border border-green-500/30 bg-green-500/10 p-5"
                >

                  <CheckCircle2 className="h-6 w-6 shrink-0 text-green-400" />

                  <div>

                    <h4 className="font-bold text-green-400">

                      Enquiry Submitted

                    </h4>

                    <p className="mt-2 text-sm leading-7 text-neutral-300">

                      {responseMessage}

                    </p>

                  </div>

                </div>

              )}

              {status === "error" && (

                <div
                  role="alert"
                  className="flex items-start gap-4 rounded-2xl border border-red-500/30 bg-red-500/10 p-5"
                >

                  <AlertCircle className="h-6 w-6 shrink-0 text-red-400" />

                  <div>

                    <h4 className="font-bold text-red-400">

                      Unable to Submit

                    </h4>

                    <p className="mt-2 text-sm leading-7 text-neutral-300">

                      {responseMessage}

                    </p>

                  </div>

                </div>

              )}

              {/* Submit Button */}

              <button
                type="submit"
                disabled={status === "loading"}
                className="group flex w-full items-center justify-center gap-4 rounded-2xl bg-gradient-to-r from-red-600 via-orange-600 to-orange-500 px-6 py-5 text-base font-black shadow-xl shadow-orange-600/20 transition duration-300 hover:shadow-orange-600/40 disabled:cursor-not-allowed disabled:opacity-60"
              >

                {status === "loading" ? (

                  <>

                    <Loader2 className="h-5 w-5 animate-spin" />

                    Submitting Enquiry...

                  </>

                ) : (

                  <>

                    <Send className="h-5 w-5" />

                    Submit Booking Enquiry

                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />

                  </>

                )}

              </button>

              <p className="text-center text-xs leading-6 text-neutral-500">

                No payment is required to submit
                a booking enquiry.

              </p>

            </form>

          </div>

        </div>

      </section>

      {/* ================================================
          FAQ SECTION
      ================================================ */}

      <section className="px-6 py-28 lg:px-12">

        <div className="mx-auto max-w-4xl">

          <div className="mb-16 text-center">

            <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-orange-500">

              Frequently Asked Questions

            </p>

            <h2 className="text-4xl font-black sm:text-6xl">

              Got <span className="text-orange-500">Questions?</span>

            </h2>

            <p className="mt-5 leading-8 text-neutral-400">

              Everything you need to know before
              requesting a stand-up comedy performance.

            </p>

          </div>

          <div className="space-y-4">

            {faqs.map((faq, index) => {

              const isOpen = activeFaq === index;

              return (

                <article
                  key={faq.question}
                  className={`overflow-hidden rounded-2xl border transition duration-300 ${
                    isOpen
                      ? "border-orange-500/40 bg-orange-500/[0.04]"
                      : "border-white/10 bg-[#121212]"
                  }`}
                >

                  <h3>

                    <button
                      id={`faq-button-${index}`}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      onClick={() =>
                        setActiveFaq(
                          isOpen ? null : index
                        )
                      }
                      className="flex w-full items-center justify-between gap-5 px-6 py-6 text-left"
                    >

                      <span className="text-base font-bold sm:text-lg">

                        {faq.question}

                      </span>

                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-orange-500 transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />

                    </button>

                  </h3>

                  <div
                    id={`faq-panel-${index}`}
                    role="region"
                    aria-labelledby={`faq-button-${index}`}
                    hidden={!isOpen}
                    className="px-6 pb-6"
                  >

                    <p className="text-sm leading-8 text-neutral-400">

                      {faq.answer}

                    </p>

                  </div>

                </article>

              );
            })}

          </div>

        </div>

      </section>

      {/* ================================================
          FINAL CALL TO ACTION
      ================================================ */}

      <section className="px-6 pb-28 lg:px-12">

        <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-orange-500/25 bg-gradient-to-br from-[#290b08] via-[#17100c] to-[#0c0c0c] px-6 py-20 text-center sm:px-12 lg:py-28">

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 -z-10 h-80 w-80 rounded-full bg-orange-500/20 blur-[100px]"
          />

          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-3xl border border-orange-500/30 bg-orange-500/10">

            <Mic2 className="h-10 w-10 text-orange-400" />

          </div>

          <p className="mb-6 text-xs font-bold uppercase tracking-[0.3em] text-orange-400">

            Let the Laughter Begin

          </p>

          <h2 className="mx-auto max-w-4xl text-4xl font-black leading-tight sm:text-6xl lg:text-7xl">

            Your Audience.

            <span className="block bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent">

              Our Comedy.

            </span>

            Unforgettable Moments.

          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-neutral-400 sm:text-lg">

            Give your next event a dose of humour,
            relatable stories and unforgettable
            punchlines with Mic Mein Mirchi.

          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <a
              href="#booking-form"
              className="inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-red-600 to-orange-500 px-9 py-5 text-sm font-bold shadow-xl shadow-orange-500/20 transition hover:-translate-y-1"
            >

              <CalendarDays className="h-5 w-5" />

              Request a Booking

              <ArrowRight className="h-5 w-5" />

            </a>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-3 rounded-2xl border border-white/15 bg-white/[0.04] px-9 py-5 text-sm font-bold transition hover:border-orange-500/40"
            >

              <MessageSquare className="h-5 w-5" />

              Contact Us

            </Link>

          </div>

          <div className="mt-12 flex items-center justify-center gap-3">

            <Flame className="h-5 w-5 text-orange-500" />

            <p className="text-sm font-bold text-orange-400">

              Sach Bhi, Satire Bhi, Mirchi Bhi!

            </p>

            <Flame className="h-5 w-5 text-orange-500" />

          </div>

        </div>

      </section>

    </main>
  );
}
