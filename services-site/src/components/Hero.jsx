"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowRight, FaArrowUpRightFromSquare } from "react-icons/fa6";

const DISCIPLINES = [
  {
    num: "01",
    name: "Web Platforms",
    metric: "95+ Core Web Vitals",
    delivery: "7–14 Days",
    tagline: "Sub-second Next.js architecture engineered for search and conversion.",
    href: "/services",
  },
  {
    num: "02",
    name: "Custom Software",
    metric: "100% IP Ownership",
    delivery: "3–6 Weeks",
    tagline: "Billing & GST software, CRM, ERP, POS, inventory, and HR/payroll systems.",
    href: "/software-services",
  },
  {
    num: "03",
    name: "AI & Automation",
    metric: "24/7 Autonomous Ops",
    delivery: "10–21 Days",
    tagline: "Lead qualification, WhatsApp routing, and CRM workflow pipelines.",
    href: "/ai-services",
  },
  {
    num: "04",
    name: "Search & Growth",
    metric: "Top 3 Map Pack",
    delivery: "Ongoing",
    tagline: "High-intent local and global search capture with tracked ROI.",
    href: "/google-ads-services",
  },
];

export default function Hero() {
  const [selected, setSelected] = useState(0);
  const current = DISCIPLINES[selected];

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[88vh] flex-col justify-between border-b border-white/10 bg-transparent pt-24 sm:pt-28 pb-12"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 my-auto">
        {/* Center Smoked-Glass Stage */}
        <div className="mx-auto max-w-4xl rounded-3xl border border-white/[0.08] bg-[#07080d]/50 px-5 py-8 sm:px-12 sm:py-14 backdrop-blur-sm shadow-[0_24px_80px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)] text-center flex flex-col items-center">
          <div className="mb-6 sm:mb-7 inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-[#f97316]/35 bg-[#07080d]/65 px-3.5 sm:px-4 py-1.5 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]">
            <span className="h-1.5 w-1.5 sm:h-2 sm:w-2 shrink-0 rounded-full bg-[#f97316] shadow-[0_0_10px_#f97316] animate-pulse" />
            <span className="font-brand text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.25em] text-[#fb923c] whitespace-nowrap">
              SOFTGENZ · Software &amp; AI
              <span className="hidden sm:inline"> Engineering</span>
            </span>
          </div>

          <h1
            id="hero-heading"
            className="max-w-4xl font-brand text-[2.35rem] sm:text-6xl lg:text-[4.5rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-white"
          >
            Engineering{" "}
            <span className="font-editorial font-normal italic text-[#f97316]">
              Systems
            </span>
            <br />
            That{" "}
            <span className="font-editorial font-normal italic text-[#f97316]">
              Scale
            </span>{" "}
            Business.
          </h1>

          <p className="mt-6 max-w-xl text-base md:text-lg leading-relaxed text-zinc-300">
            Custom web platforms, operational software, AI automation, and search growth - engineered for speed and measurable ROI.
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 rounded-full bg-[#ea580c] px-8 py-3.5 font-brand text-xs font-bold uppercase tracking-[0.18em] text-white shadow-[0_0_30px_rgba(234,88,12,0.35)] hover:bg-[#f97316] transition-all"
            >
              Start a Project <FaArrowRight className="text-[11px]" />
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 font-brand text-xs font-bold uppercase tracking-[0.18em] text-zinc-200 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)] hover:border-[#f97316]/60 hover:bg-[#ea580c]/10 hover:text-white transition-all"
            >
              View Case Studies
            </Link>
          </div>
        </div>

        {/* Smoked-Glass Architectural Command Rail */}
        <div className="mt-8 sm:mt-14 mx-auto max-w-4xl rounded-2xl border border-white/[0.09] bg-[#07080d]/50 backdrop-blur-sm p-1.5 sm:p-2 shadow-[0_24px_80px_rgba(0,0,0,0.6),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {DISCIPLINES.map((item, idx) => {
              const active = idx === selected;
              return (
                <button
                  key={item.num}
                  type="button"
                  onClick={() => setSelected(idx)}
                  className={`relative overflow-hidden rounded-xl px-3 py-2.5 sm:px-4 sm:py-3 text-left transition-all ${
                    active
                      ? "bg-gradient-to-br from-[#ea580c] to-[#c2410c] text-white font-bold shadow-[0_8px_24px_rgba(234,88,12,0.35),inset_0_1px_0_0_rgba(255,255,255,0.2)]"
                      : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <span className={`block font-mono text-[10px] ${active ? "text-white/85" : "text-[#fb923c]"}`}>
                    {item.num}
                  </span>
                  <span className="font-brand text-[10px] sm:text-[11px] uppercase tracking-wider leading-tight block">
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.num}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl bg-white/[0.025] px-5 py-4 border border-white/[0.06]"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-5">
                <span className="font-brand text-sm font-extrabold text-[#fb923c] whitespace-nowrap">
                  {current.metric}
                </span>
                <span className="hidden sm:inline text-white/15">|</span>
                <p className="text-xs sm:text-sm text-zinc-300">
                  {current.tagline}
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-zinc-400">
                  {current.delivery}
                </span>
                <Link
                  href={current.href}
                  className="inline-flex items-center gap-1.5 font-brand text-[11px] font-bold uppercase tracking-wider text-[#fb923c] hover:text-white transition-colors"
                >
                  Explore <FaArrowUpRightFromSquare className="text-[10px]" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Smoked-Glass Bottom Telemetry Strip */}
      <div className="mx-auto mt-8 sm:mt-10 w-full max-w-4xl px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-4 gap-x-3 rounded-2xl border border-white/[0.08] bg-[#07080d]/55 px-4 py-4 sm:px-6 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] text-center">
          {[
            { num: "120+", label: "Systems Shipped" },
            { num: "99.9%", label: "Uptime SLA" },
            { num: "12+", label: "Countries Served" },
            { num: "100%", label: "IP Ownership" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-center sm:gap-2">
              <span className="font-brand text-lg font-extrabold text-white">{stat.num}</span>
              <span className="font-mono text-[9px] sm:text-[10px] uppercase tracking-widest text-zinc-300">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
