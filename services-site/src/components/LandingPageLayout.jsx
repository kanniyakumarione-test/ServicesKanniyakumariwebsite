"use client";
import { useState } from "react";
import Link from "next/link";
import {
  FaArrowRight,
  FaCheckCircle,
  FaChevronDown,
  FaPhoneAlt,
  FaWhatsapp,
} from "react-icons/fa";
import Navbar from "./Navbar";
import Footer from "./Footer";
import MetricsStrip from "./MetricsStrip";
import WorkflowShowcase from "./WorkflowShowcase";
import ContactSection from "./ContactSection";
import Reveal from "./Reveal";

function resolveVisual(heroImage, eyebrow = "", title = "") {
  if (heroImage) return heroImage;
  const text = `${eyebrow} ${title}`.toLowerCase();
  if (/logo|brand|video|photo|shoot|creative/.test(text)) {
    return "/images/site/services-creative.jpg";
  }
  if (/ai|automation|data|annotation/.test(text)) {
    return "/images/site/services-ai.jpg";
  }
  if (/ads|marketing|google business|maps|seo/.test(text)) {
    return "/images/site/services-growth.jpg";
  }
  return "/images/site/services-web.jpg";
}

export default function LandingPageLayout({
  eyebrow,
  title,
  highlight,
  description,
  heroImage,
  bullets = [],
  sections = [],
  included,
  faqs,
  snapshotTitle = "Quick Snapshot",
  snapshotItems = [],
  idealFor = "Local and global businesses that want stronger digital systems and a better online presence.",
  deliverable = "A practical setup that is easier to run, easier to market, and easier for customers to trust.",
  ctaTitle = "Need a solution like this for your business?",
  ctaText = "We create high-performance websites, custom software, automation, and digital growth systems tailored to your goals.",
}) {
  const [openFaq, setOpenFaq] = useState(0);
  const resolvedImage = resolveVisual(heroImage, eyebrow, title);

  const defaultIncluded =
    included && included.length > 0
      ? included
      : [
          ...bullets.slice(0, 3).map((b) => ({
            title: b,
            detail: `Engineered specifically around ${b.toLowerCase()} with clear milestone sign-off.`,
          })),
          {
            title: "Direct Engineering Access",
            detail: "Work directly with the builders via WhatsApp and weekly sprint reviews.",
          },
          {
            title: "100% Ownership & Clean Handoff",
            detail: "Full ownership of final source files, accounts, and production assets.",
          },
          {
            title: "Post-Launch Support",
            detail: "Dedicated launch monitoring, refinements, and ongoing optimization options.",
          },
        ].slice(0, 6);

  const defaultFaqs =
    faqs && faqs.length > 0
      ? faqs
      : [
          {
            q: `How fast can you deliver ${eyebrow || "this service"}?`,
            a: "Most standard engagements kick off within 24 hours of scope confirmation and launch within 5 to 14 days depending on complexity and asset readiness.",
          },
          {
            q: "How is pricing structured?",
            a: "We offer transparent fixed-scope packages starting from Rs. 5,000 as well as custom milestone quotes tailored to your exact requirements.",
          },
          {
            q: "Do we get full ownership and revisions?",
            a: "Yes. You receive 100% ownership of all final assets, code, and accounts, along with structured review rounds before final launch.",
          },
          {
            q: "Can this connect with WhatsApp, CRM, or our existing website?",
            a: "Yes. Every service is designed to integrate seamlessly with WhatsApp inquiry flows, Google Business, analytics, and custom automation pipelines.",
          },
        ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-transparent text-white selection:bg-[#ea580c] selection:text-white">
      <Navbar />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative px-6 py-16 lg:py-24 border-b border-white/[0.08]">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start relative z-10">
            <div className="max-w-3xl rounded-3xl border border-white/[0.09] bg-[#07080d]/55 p-6 sm:p-12 backdrop-blur-sm shadow-[0_24px_70px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
              <div className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-[#f97316]/30 bg-[#07080d]/60 px-3.5 py-1">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#f97316] shadow-[0_0_8px_#f97316]" />
                <p className="font-brand text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.16em] sm:tracking-[0.25em] text-[#fb923c] whitespace-nowrap">
                  {eyebrow}
                </p>
              </div>
              <h1 className="text-[2.1rem] font-brand font-extrabold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl text-white">
                {title}
                <span className="block mt-2 font-editorial font-normal italic text-[#f97316]">
                  {highlight}
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-base md:text-lg text-zinc-300 leading-relaxed">
                {description}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="https://wa.me/917358847752"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full bg-[#ea580c] px-8 py-4 font-brand text-xs font-bold uppercase tracking-widest text-white shadow-[0_0_24px_rgba(234,88,12,0.35)] transition-all hover:bg-[#f97316]"
                >
                  Chat on WhatsApp
                  <FaWhatsapp size={16} />
                </Link>
                <Link
                  href="tel:+917358847752"
                  className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-8 py-4 font-brand text-xs font-bold uppercase tracking-widest text-white transition-all hover:border-[#f97316]/60 hover:bg-[#ea580c]/10"
                >
                  Book Consultation
                  <FaPhoneAlt size={13} />
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {bullets.map((bullet) => (
                  <span
                    key={bullet}
                    className="rounded-full border border-white/[0.09] bg-white/[0.03] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-zinc-200"
                  >
                    {bullet}
                  </span>
                ))}
              </div>

              <div className="mt-8 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0a0c12]">
                <div className="relative aspect-[16/7] w-full overflow-hidden">
                  <img
                    src={resolvedImage}
                    alt={`${title} ${highlight || ""}`.trim()}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080d]/70 via-transparent to-transparent" />
                </div>
              </div>
            </div>

            <aside className="w-full self-start">
              <div className="w-full rounded-3xl border border-white/[0.09] border-l-2 border-l-[#f97316] bg-[#07080d]/55 p-8 text-[#f4f1ea] backdrop-blur-sm shadow-[0_24px_70px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
                <p className="font-brand text-xs font-bold uppercase tracking-[0.25em] text-[#fb923c] mb-6">
                  {snapshotTitle}
                </p>

                <div className="space-y-3">
                  {snapshotItems.map((item) => (
                    <div key={item.label} className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-4">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#fb923c]">{item.label}</p>
                      <p className="mt-1.5 text-sm font-medium text-white leading-relaxed">{item.value}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 space-y-4 rounded-xl border border-white/[0.08] bg-white/[0.03] p-5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Ideal For</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-200">{idealFor}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">What You Leave With</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-200">{deliverable}</p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Core Pillars Grid */}
        <section className="relative px-6 py-20 border-b border-white/[0.08] bg-transparent">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
              {sections.map((section, index) => (
                <article
                  key={section.title}
                  className="group relative overflow-hidden flex flex-col rounded-2xl border border-white/[0.09] bg-[#07080d]/55 p-7 backdrop-blur-sm shadow-[0_20px_60px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.07)] transition-all hover:border-[#f97316]/50"
                >
                  <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-full border border-[#f97316]/30 bg-[#ea580c]/15 text-[#fb923c]">
                    <span className="font-editorial italic text-sm font-bold">
                      0{index + 1}
                    </span>
                  </div>
                  <h2 className="text-lg font-brand font-bold text-white group-hover:text-[#fb923c] transition-colors">
                    {section.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">{section.body}</p>
                </article>
              ))}
            </div>

            {/* What's Included & Deliverables Grid */}
            <div className="mt-14 rounded-3xl border border-white/[0.09] bg-[#07080d]/55 p-7 sm:p-10 backdrop-blur-sm shadow-[0_24px_70px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
              <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
                <div>
                  <p className="font-brand text-[11px] font-bold uppercase tracking-[0.25em] text-[#fb923c] mb-2">
                    Scope &amp; Deliverables
                  </p>
                  <h2 className="font-brand text-2xl sm:text-3xl font-extrabold text-white">
                    What&apos;s{" "}
                    <span className="font-editorial font-normal italic text-[#f97316]">
                      Included
                    </span>
                  </h2>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                  Production-Ready Standards
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {defaultIncluded.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-5 hover:border-[#f97316]/40 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 mb-2">
                      <FaCheckCircle className="text-[#fb923c] text-sm shrink-0" />
                      <h3 className="font-brand text-sm font-bold text-white">{item.title}</h3>
                    </div>
                    <p className="text-xs leading-relaxed text-zinc-300">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <MetricsStrip />

        <Reveal>
          <WorkflowShowcase />
        </Reveal>

        {/* Service-Specific FAQ */}
        <Reveal>
          <section className="px-6 py-20 border-b border-white/[0.08] bg-transparent">
            <div className="mx-auto max-w-4xl">
              <div className="mb-10 rounded-3xl border border-white/[0.08] bg-[#07080d]/55 p-7 backdrop-blur-sm text-center">
                <p className="font-brand text-[11px] font-bold uppercase tracking-[0.25em] text-[#fb923c] mb-2">
                  Questions &amp; Answers
                </p>
                <h2 className="font-brand text-2xl sm:text-4xl font-extrabold text-white">
                  Before You{" "}
                  <span className="font-editorial font-normal italic text-[#f97316]">
                    Get Started
                  </span>
                </h2>
              </div>

              <div className="space-y-3">
                {defaultFaqs.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className={`overflow-hidden rounded-2xl border backdrop-blur-sm transition-all ${
                        isOpen
                          ? "border-[#f97316]/55 bg-gradient-to-br from-[#ea580c]/[0.14] via-[#07080d]/70 to-[#07080d]/60"
                          : "border-white/[0.09] bg-[#07080d]/55 hover:border-white/20"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                      >
                        <span className={`font-brand text-sm sm:text-base font-bold ${isOpen ? "text-[#fb923c]" : "text-white"}`}>
                          {item.q}
                        </span>
                        <FaChevronDown
                          className={`w-3 h-3 shrink-0 text-zinc-400 transition-transform duration-200 ${isOpen ? "rotate-180 text-[#fb923c]" : ""}`}
                        />
                      </button>
                      {isOpen && (
                        <p className="px-6 pb-5 text-sm leading-relaxed text-zinc-300">
                          {item.a}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <section className="px-6 py-16 bg-transparent text-[#f4f1ea]">
            <div className="mx-auto max-w-4xl rounded-3xl border border-white/[0.09] bg-[#07080d]/55 p-10 md:p-14 backdrop-blur-sm shadow-[0_24px_70px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)] text-center">
              <h2 className="text-3xl md:text-5xl font-brand font-extrabold leading-tight text-white tracking-tight">
                {ctaTitle}
              </h2>
              <p className="mx-auto mt-5 text-base md:text-lg leading-relaxed text-zinc-300">
                {ctaText}
              </p>
              <Link
                href="https://wa.me/917358847752"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#ea580c] px-8 py-4 font-brand text-xs font-bold uppercase tracking-widest text-white shadow-[0_0_24px_rgba(234,88,12,0.35)] transition-colors hover:bg-[#f97316]"
              >
                Start Your Project
                <FaArrowRight size={13} />
              </Link>
            </div>
          </section>
        </Reveal>

        <Reveal>
          <ContactSection />
        </Reveal>
      </main>

      <Footer />
    </div>
  );
}
