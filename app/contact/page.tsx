"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import {
  Mic2,
  Mail,
  MessageSquare,
  Send,
  ArrowRight,
  ArrowUpRight,
  MapPin,
  Clock3,
  Sparkles,
  Flame,
  CalendarDays,
  Users,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Loader2,
  Handshake,
  Headphones,
} from "lucide-react";

/* =========================================================
   TYPES
========================================================= */

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface FormStatus {
  type: "success" | "error";
  message: string;
}

/* =========================================================
   INITIAL STATE
========================================================= */

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

/* =========================================================
   CONTACT CATEGORIES
========================================================= */

const contactCategories = [
  {
    icon: Mic2,
    title: "Stand-Up Comedy",
    description:
      "Connect with us for stand-up performances, comedy events and entertainment opportunities.",
    subject: "Stand-Up Comedy",
  },
  {
    icon: CalendarDays,
    title: "Event Bookings",
    description:
      "Enquire about comedy performances for corporate events, college festivals and private occasions.",
    subject: "Event Booking",
  },
  {
    icon: Handshake,
    title: "Brand Collaborations",
    description:
      "Explore creative partnerships, sponsored comedy content and brand storytelling opportunities.",
    subject: "Brand Collaboration",
  },
  {
    icon: Users,
    title: "Creative Partnerships",
    description:
      "Have an interesting comedy concept, creative project or performance idea? Let's discuss it.",
    subject: "Creative Partnership",
  },
  {
    icon: MessageSquare,
    title: "Feedback & Suggestions",
    description:
      "Share your thoughts, comedy topics, suggestions and ideas with Mic Mein Mirchi.",
    subject: "Feedback & Suggestions",
  },
  {
    icon: Headphones,
    title: "General Enquiries",
    description:
      "For everything else related to Mic Mein Mirchi, feel free to send us a message.",
    subject: "General Enquiry",
  },
];

/* =========================================================
   SUBJECT OPTIONS
========================================================= */

const subjectOptions = [
  "General Enquiry",
  "Stand-Up Comedy",
  "Event Booking",
  "Corporate Event",
  "College Event",
  "Brand Collaboration",
  "Creative Partnership",
  "Media & Press",
  "Feedback & Suggestions",
  "Other",
];

/* =========================================================
   FAQ DATA
========================================================= */

const faqs = [
  {
    question: "Can I book Mic Mein Mirchi for an event?",
    answer:
      "Yes. You can submit an event booking enquiry for corporate events, college festivals, comedy shows and private occasions. Please include your event date, location and requirements.",
  },
  {
    question: "Can brands collaborate with Mic Mein Mirchi?",
    answer:
      "We welcome relevant brand collaborations, creative campaigns and entertainment partnerships. Select Brand Collaboration in the contact form and describe your proposal.",
  },
  {
    question: "Can I suggest a topic for stand-up comedy?",
    answer:
      "Absolutely! We welcome suggestions inspired by everyday life, relatable experiences, Indian culture, workplace humour and interesting observations.",
  },
  {
    question: "Can I collaborate on a comedy video?",
    answer:
      "You can submit your creative concept through the contact form by selecting Creative Partnership. Include details about your idea and the proposed format.",
  },
  {
    question: "How long does it take to receive a response?",
    answer:
      "Response times depend on the availability of our team and the nature of your enquiry. Please provide accurate contact information so we can respond.",
  },
  {
    question: "Where is Mic Mein Mirchi based?",
    answer:
      "Mic Mein Mirchi is an India-focused comedy and entertainment brand creating relatable humour, observational comedy and creative entertainment content.",
  },
];

/* =========================================================
   CONTACT PAGE
========================================================= */

export default function ContactPage() {
  const [formData, setFormData] =
    useState<ContactFormData>(initialFormData);

  const [status, setStatus] =
    useState<FormStatus | null>(null);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [activeFaq, setActiveFaq] =
    useState<number | null>(null);

  /* =======================================================
     HANDLE INPUT CHANGE
  ======================================================= */

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setStatus(null);
  };

  /* =======================================================
     SELECT CONTACT CATEGORY
  ======================================================= */

  const selectCategory = (subject: string) => {
    setFormData((previous) => ({
      ...previous,
      subject,
    }));

    setStatus(null);

    document
      .getElementById("contact-form")
      ?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
  };

  /* =======================================================
     HANDLE FORM SUBMISSION
  ======================================================= */

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (isSubmitting) return;

    setStatus(null);

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject ||
      !formData.message.trim()
    ) {
      setStatus({
        type: "error",
        message: "Please complete all required fields.",
      });

      return;
    }

    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(formData.email.trim())) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });

      return;
    }

    if (formData.message.trim().length < 10) {
      setStatus({
        type: "error",
        message:
          "Your message must contain at least 10 characters.",
      });

      return;
    }

    try {
      setIsSubmitting(true);

      const response = await fetch("/api/contact", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          subject: formData.subject,
          message: formData.message.trim(),
        }),
      });

      const result = await response
        .json()
        .catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.message ||
            "Unable to send your message. Please try again."
        );
      }

      setStatus({
        type: "success",
        message:
          "Thank you for contacting Mic Mein Mirchi! Your message has been submitted successfully.",
      });

      setFormData(initialFormData);
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  /* =======================================================
     COMMON INPUT STYLE
  ======================================================= */

  const inputClassName =
    "w-full rounded-2xl border border-white/10 " +
    "bg-white/[0.04] px-5 py-4 text-sm text-white " +
    "outline-none transition duration-300 " +
    "placeholder:text-neutral-600 " +
    "focus:border-orange-500/70 " +
    "focus:bg-white/[0.07] " +
    "focus:ring-4 focus:ring-orange-500/10";

  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-white">

      {/* ===================================================
          HERO SECTION
      =================================================== */}

      <section className="relative isolate overflow-hidden border-b border-white/10">

        {/* Background Effects */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <div className="absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-red-600/15 blur-[130px]" />

          <div className="absolute -right-32 top-20 h-[500px] w-[500px] rounded-full bg-orange-500/15 blur-[150px]" />

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#080808_85%)]" />

          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff04_1px,transparent_1px),linear-gradient(to_bottom,#ffffff04_1px,transparent_1px)] bg-[size:65px_65px]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 pb-24 pt-24 text-center sm:px-10 lg:pb-32 lg:pt-32">

          {/* Breadcrumb */}

          <div className="mb-12 flex items-center justify-center gap-3 text-sm text-neutral-500">

            <Link
              href="/"
              className="transition hover:text-orange-400"
            >
              Home
            </Link>

            <span>/</span>

            <span className="text-orange-400">
              Contact
            </span>

          </div>

          {/* Badge */}

          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-orange-500/25 bg-orange-500/10 px-5 py-2.5">

            <Flame className="h-4 w-4 text-orange-400" />

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-orange-300">
              Get In Touch
            </span>

          </div>

          {/* Heading */}

          <h1 className="text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl lg:text-8xl">

            Let&apos;s Start

            <span className="mt-3 block bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
              A Conversation.
            </span>

          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-base leading-relaxed text-neutral-400 sm:text-lg lg:text-xl">

            Every great comedy begins with a conversation.
            Whether it&apos;s an event, a collaboration,
            a creative idea or just a little appreciation,
            we would love to hear from you.

          </p>

          {/* CTA */}

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <a
              href="#contact-form"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold text-white shadow-lg shadow-orange-600/20 transition duration-300 hover:-translate-y-1 hover:shadow-orange-600/40"
            >

              <Send className="h-5 w-5" />

              Send a Message

              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />

            </a>

            <Link
              href="/booking"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white/5 px-8 py-4 font-bold transition duration-300 hover:border-orange-500/50 hover:bg-orange-500/10"
            >

              <CalendarDays className="h-5 w-5 text-orange-400" />

              Book a Show

            </Link>

          </div>

        </div>

      </section>

      {/* ===================================================
          CONTACT CATEGORIES
      =================================================== */}

      <section className="relative mx-auto max-w-7xl px-6 py-24 sm:px-10">

        <div className="mb-14 text-center">

          <div className="mb-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-orange-400">

            <Sparkles className="h-4 w-4" />

            Opportunities

          </div>

          <h2 className="text-4xl font-black tracking-tight sm:text-5xl">

            How Can We

            <span className="text-orange-500">
              {" "}Help You?
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-neutral-400">

            Choose the category that best matches your
            enquiry and start a conversation with
            Mic Mein Mirchi.

          </p>

        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {contactCategories.map((category) => {
            const Icon = category.icon;

            return (
              <button
                key={category.title}
                type="button"
                onClick={() =>
                  selectCategory(category.subject)
                }
                className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#111111] p-8 text-left transition duration-500 hover:-translate-y-2 hover:border-orange-500/40 hover:bg-[#17110e]"
              >

                <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-orange-500/10 blur-3xl transition group-hover:bg-orange-500/20" />

                <div className="relative">

                  <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-orange-500/20 bg-gradient-to-br from-red-500/20 to-orange-500/10 transition duration-500 group-hover:scale-110">

                    <Icon className="h-8 w-8 text-orange-400" />

                  </div>

                  <h3 className="text-xl font-bold text-white">

                    {category.title}

                  </h3>

                  <p className="mt-4 text-sm leading-7 text-neutral-400">

                    {category.description}

                  </p>

                  <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-orange-400">

                    Get in touch

                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />

                  </div>

                </div>

              </button>
            );
          })}

        </div>

      </section>

      {/* ===================================================
          CONTACT INFORMATION AND FORM
      =================================================== */}

      <section
        id="contact-form"
        className="relative scroll-mt-28 border-y border-white/10 bg-[#0c0c0c]"
      >

        <div className="pointer-events-none absolute left-0 top-0 h-80 w-80 rounded-full bg-red-600/10 blur-[120px]" />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-24 sm:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

          {/* LEFT SIDE */}

          <div>

            <span className="text-xs font-bold uppercase tracking-[0.3em] text-orange-400">
              Contact Information
            </span>

            <h2 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">

              Great Ideas.

              <span className="block text-orange-500">
                Great Conversations.
              </span>

            </h2>

            <p className="mt-6 max-w-lg leading-8 text-neutral-400">

              From hilarious performances to meaningful
              creative collaborations, Mic Mein Mirchi
              believes in bringing people together through
              laughter and storytelling.

            </p>

            {/* Information Cards */}

            <div className="mt-10 space-y-5">

              {/* General Enquiries */}

              <div className="flex gap-5 rounded-3xl border border-white/10 bg-white/[0.03] p-6">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-500/10">

                  <Mail className="h-6 w-6 text-orange-400" />

                </div>

                <div>

                  <h3 className="font-bold">
                    General Enquiries
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">

                    Use the contact form for questions,
                    feedback and creative opportunities.

                  </p>

                </div>

              </div>

              {/* Location */}

              <div className="flex gap-5 rounded-3xl border border-white/10 bg-white/[0.03] p-6">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red-500/10">

                  <MapPin className="h-6 w-6 text-red-400" />

                </div>

                <div>

                  <h3 className="font-bold">
                    Location
                  </h3>

                  <p className="mt-2 text-sm text-neutral-400">

                    India

                  </p>

                  <p className="mt-1 text-xs text-neutral-500">

                    Desi humour. Universal laughter.

                  </p>

                </div>

              </div>

              {/* Response Information */}

              <div className="flex gap-5 rounded-3xl border border-white/10 bg-white/[0.03] p-6">

                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-yellow-500/10">

                  <Clock3 className="h-6 w-6 text-yellow-400" />

                </div>

                <div>

                  <h3 className="font-bold">
                    Response Information
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">

                    Enquiries are reviewed subject to
                    availability. Include all relevant details
                    in your message.

                  </p>

                </div>

              </div>

            </div>

            {/* BRAND QUOTE */}

            <div className="relative mt-10 overflow-hidden rounded-[2rem] border border-orange-500/20 bg-gradient-to-br from-red-950/30 via-[#17100b] to-orange-950/20 p-8">

              <Mic2 className="absolute -bottom-8 -right-8 h-44 w-44 rotate-12 text-orange-500/10" />

              <Flame className="mb-5 h-9 w-9 text-orange-400" />

              <p className="relative text-2xl font-black leading-relaxed">

                Sach Bhi,
                <br />

                Satire Bhi,
                <br />

                <span className="text-orange-400">
                  Mirchi Bhi!
                </span>

              </p>

              <p className="mt-6 text-sm font-semibold tracking-widest text-neutral-400">

                — MIC MEIN MIRCHI

              </p>

            </div>

          </div>

          {/* RIGHT SIDE - CONTACT FORM */}

          <div className="rounded-[2rem] border border-white/10 bg-[#111111] p-6 shadow-2xl sm:p-10">

            <div className="mb-10">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-red-600 to-orange-500 shadow-lg shadow-orange-500/20">

                <MessageSquare className="h-7 w-7 text-white" />

              </div>

              <h2 className="text-3xl font-black sm:text-4xl">

                Send Us a Message

              </h2>

              <p className="mt-4 text-sm leading-relaxed text-neutral-400">

                Fill out the form below and tell us what
                you have in mind.

              </p>

            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-7"
            >

              {/* NAME */}

              <div>

                <label
                  htmlFor="name"
                  className="mb-3 block text-sm font-semibold text-neutral-200"
                >

                  Full Name

                  <span className="ml-1 text-orange-500">
                    *
                  </span>

                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={100}
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={inputClassName}
                />

              </div>

              {/* EMAIL */}

              <div>

                <label
                  htmlFor="email"
                  className="mb-3 block text-sm font-semibold text-neutral-200"
                >

                  Email Address

                  <span className="ml-1 text-orange-500">
                    *
                  </span>

                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email address"
                  className={inputClassName}
                />

              </div>

              {/* PHONE */}

              <div>

                <label
                  htmlFor="phone"
                  className="mb-3 block text-sm font-semibold text-neutral-200"
                >

                  Phone Number

                  <span className="ml-2 text-xs font-normal text-neutral-500">

                    (Optional)

                  </span>

                </label>

                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={25}
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className={inputClassName}
                />

              </div>

              {/* SUBJECT */}

              <div>

                <label
                  htmlFor="subject"
                  className="mb-3 block text-sm font-semibold text-neutral-200"
                >

                  Enquiry Subject

                  <span className="ml-1 text-orange-500">
                    *
                  </span>

                </label>

                <div className="relative">

                  <select
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className={`${inputClassName} cursor-pointer appearance-none pr-12`}
                  >

                    <option
                      value=""
                      disabled
                      className="bg-[#111111]"
                    >

                      Select your enquiry type

                    </option>

                    {subjectOptions.map((subject) => (

                      <option
                        key={subject}
                        value={subject}
                        className="bg-[#111111] text-white"
                      >

                        {subject}

                      </option>

                    ))}

                  </select>

                  <ChevronDown className="pointer-events-none absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-500" />

                </div>

              </div>

              {/* MESSAGE */}

              <div>

                <label
                  htmlFor="message"
                  className="mb-3 block text-sm font-semibold text-neutral-200"
                >

                  Your Message

                  <span className="ml-1 text-orange-500">
                    *
                  </span>

                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={7}
                  required
                  minLength={10}
                  maxLength={2000}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us about your enquiry, event or creative idea..."
                  className={`${inputClassName} min-h-[180px] resize-y`}
                />

                <div className="mt-2 text-right text-xs text-neutral-500">

                  {formData.message.length}/2000

                </div>

              </div>

              {/* PRIVACY CONSENT */}

              <div className="flex items-start gap-3">

                <input
                  id="consent"
                  name="consent"
                  type="checkbox"
                  required
                  className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-orange-500"
                />

                <label
                  htmlFor="consent"
                  className="cursor-pointer text-sm leading-relaxed text-neutral-400"
                >

                  I agree to the{" "}

                  <Link
                    href="/privacy-policy"
                    className="text-orange-400 underline-offset-4 hover:underline"
                  >

                    Privacy Policy

                  </Link>

                  {" "}and consent to being contacted
                  regarding this enquiry.

                </label>

              </div>

              {/* FORM STATUS */}

              {status && (

                <div
                  role={status.type === "error" ? "alert" : "status"}
                  aria-live="polite"
                  className={`flex items-start gap-3 rounded-2xl border p-5 text-sm leading-relaxed ${
                    status.type === "success"
                      ? "border-green-500/20 bg-green-500/10 text-green-400"
                      : "border-red-500/20 bg-red-500/10 text-red-400"
                  }`}
                >

                  {status.type === "success" ? (

                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />

                  ) : (

                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />

                  )}

                  <p>{status.message}</p>

                </div>

              )}

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                disabled={isSubmitting}
                className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-red-600 via-orange-600 to-orange-500 px-6 py-5 font-bold text-white shadow-xl shadow-orange-600/15 transition duration-300 hover:-translate-y-1 hover:shadow-orange-500/30 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
              >

                {isSubmitting ? (

                  <>

                    <Loader2 className="h-5 w-5 animate-spin" />

                    Sending Message...

                  </>

                ) : (

                  <>

                    <Send className="h-5 w-5" />

                    Send Message

                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />

                  </>

                )}

              </button>

              <p className="text-center text-xs leading-relaxed text-neutral-500">

                Your information will be used to respond
                to your enquiry in accordance with our
                privacy policy.

              </p>

            </form>

          </div>

        </div>

      </section>

      {/* ===================================================
          FAQ SECTION
      =================================================== */}

      <section className="mx-auto max-w-5xl px-6 py-24 sm:px-10 lg:py-32">

        <div className="mb-14 text-center">

          <span className="text-xs font-bold uppercase tracking-[0.3em] text-orange-400">

            Common Questions

          </span>

          <h2 className="mt-5 text-4xl font-black sm:text-5xl">

            Frequently Asked

            <span className="text-orange-500">

              {" "}Questions

            </span>

          </h2>

          <p className="mt-5 text-neutral-400">

            Everything you need to know before
            contacting Mic Mein Mirchi.

          </p>

        </div>

        <div className="space-y-4">

          {faqs.map((faq, index) => {
            const isOpen = activeFaq === index;

            return (

              <div
                key={faq.question}
                className={`overflow-hidden rounded-2xl border transition duration-300 ${
                  isOpen
                    ? "border-orange-500/40 bg-orange-500/[0.04]"
                    : "border-white/10 bg-[#111111]"
                }`}
              >

                <button
                  id={`faq-button-${index}`}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  onClick={() =>
                    setActiveFaq(isOpen ? null : index)
                  }
                  className="flex w-full items-center justify-between gap-5 p-6 text-left sm:p-7"
                >

                  <span className="text-base font-bold sm:text-lg">

                    {faq.question}

                  </span>

                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition duration-300 ${
                      isOpen
                        ? "bg-orange-500 text-black"
                        : "bg-white/5 text-neutral-400"
                    }`}
                  >

                    <ChevronDown
                      className={`h-5 w-5 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />

                  </div>

                </button>

                <div
                  id={`faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`faq-button-${index}`}
                  hidden={!isOpen}
                  className="px-6 pb-7 sm:px-7"
                >

                  <p className="text-sm leading-7 text-neutral-400 sm:text-base">

                    {faq.answer}

                  </p>

                </div>

              </div>

            );
          })}

        </div>

      </section>

      {/* ===================================================
          FINAL CTA
      =================================================== */}

      <section className="px-6 pb-24 sm:px-10">

        <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] border border-orange-500/20 bg-gradient-to-br from-[#260b08] via-[#17100a] to-[#0d0d0d] px-6 py-16 text-center sm:px-12 lg:py-24">

          {/* Background Effects */}

          <div className="pointer-events-none absolute -left-28 -top-28 h-80 w-80 rounded-full bg-red-600/20 blur-[100px]" />

          <div className="pointer-events-none absolute -bottom-28 -right-28 h-80 w-80 rounded-full bg-orange-500/20 blur-[100px]" />

          <Mic2 className="pointer-events-none absolute -right-16 top-0 h-80 w-80 rotate-12 text-orange-500/[0.05]" />

          <div className="relative">

            <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-3xl border border-orange-500/30 bg-orange-500/10">

              <Mic2 className="h-10 w-10 text-orange-400" />

            </div>

            <h2 className="text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">

              Ready to Add Some

              <span className="mt-2 block bg-gradient-to-r from-red-500 to-yellow-400 bg-clip-text text-transparent">

                Mirchi to Your Event?

              </span>

            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">

              Let&apos;s turn ordinary moments into
              unforgettable laughter, one performance
              and one punchline at a time.

            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-4">

              <Link
                href="/booking"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-red-600 to-orange-500 px-8 py-4 font-bold transition hover:-translate-y-1"
              >

                Book a Comedy Show

                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />

              </Link>

              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-8 py-4 font-bold transition hover:border-orange-500/50"
              >

                Back to Home

              </Link>

            </div>

            <p className="mt-10 text-xs font-bold uppercase tracking-[0.3em] text-orange-400">

              Hansi Unlimited. Mirchi Guaranteed.

            </p>

          </div>

        </div>

      </section>

    </main>
  );
}