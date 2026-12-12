"use client";
import Link from "next/link";
import { FaArrowRight, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import Navbar from "./Navbar";
import Footer from "./Footer";
import MetricsStrip from "./MetricsStrip";
import WorkflowShowcase from "./WorkflowShowcase";
import Reveal from "./Reveal";

export default function LandingPageLayout({
  eyebrow,
  title,
  highlight,
  description,
  bullets,
  sections,
  snapshotTitle = "Quick Snapshot",
  snapshotItems = [],
  idealFor = "Local businesses that want stronger digital systems and a better online presence.",
  deliverable = "A practical setup that is easier to run, easier to market, and easier for customers to trust.",
  ctaTitle = "Need a page like this for your business?",
  ctaText = "We create SEO-focused pages, conversion-driven layouts, and lead-generation systems that can connect with websites, ads, automation, and broader digital services.",
}) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-transparent text-white selection:bg-[#ea580c] selection:text-white">
      <Navbar />

      <main className="pt-20">
        <section className="relative px-6 py-16 lg:py-24 border-b border-white/[0.08]">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-start relative z-10">
            <div className="max-w-3xl rounded-3xl border border-white/[0.09] bg-[#07080d]/55 p-8 sm:p-12 backdrop-blur-sm shadow-[0_24px_70px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#f97316]/30 bg-[#07080d]/60 px-3.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#f97316] shadow-[0_0_8px_#f97316]" />
                <p className="font-brand text-[10px] font-bold uppercase tracking-[0.25em] text-[#fb923c]">
                  {eyebrow}
                </p>
              </div>
              <h1 className="text-4xl font-brand font-extrabold leading-[1.06] tracking-tight md:text-5xl lg:text-6xl text-white">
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
                    src="/images/site/services-web.jpg"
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

        <section className="relative px-6 py-20 border-b border-white/[0.08] bg-transparent">
          <div className="mx-auto grid max-w-7xl gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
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
        </section>

        <MetricsStrip />

        <Reveal>
          <WorkflowShowcase />
        </Reveal>

        <Reveal>
          <section className="px-6 py-20 bg-transparent text-[#f4f1ea]">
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
      </main>

      <Footer />
    </div>
  );
}
