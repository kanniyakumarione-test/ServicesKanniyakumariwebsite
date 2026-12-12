"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaBolt, FaHandsHelping, FaLayerGroup, FaShieldAlt } from "react-icons/fa";

const points = [
  {
    num: "01",
    tag: "Speed & Core Web Vitals",
    icon: <FaBolt />,
    title: "Sub-Second Performance",
    desc: "Server-first Next.js architecture with zero heavy bloat - engineered for instant page loads and high conversion.",
    metric: "< 50ms TTFB",
  },
  {
    num: "02",
    tag: "Direct Collaboration",
    icon: <FaHandsHelping />,
    title: "Senior Engineering Direct",
    desc: "Work directly with engineers and architects on clear weekly sprints, milestone demos, and transparent roadmaps.",
    metric: "Weekly Demos",
  },
  {
    num: "03",
    tag: "Connected Infrastructure",
    icon: <FaLayerGroup />,
    title: "Unified Operations Stack",
    desc: "Websites, internal dashboards, AI agents, and paid acquisition connected into one measurable pipeline.",
    metric: "End-to-End",
  },
  {
    num: "04",
    tag: "Post-Launch Reliability",
    icon: <FaShieldAlt />,
    title: "SLA & Long-Term Support",
    desc: "Post-launch uptime monitoring, security patching, and continuous product iteration as your organization scales.",
    metric: "99.9% Uptime",
  },
];

export default function WhyChooseUs() {
  const [active, setActive] = useState(0);

  return (
    <section id="why-us" aria-labelledby="why-us-heading" className="bg-transparent py-20 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 rounded-2xl border border-white/[0.08] bg-[#07080d]/55 p-6 sm:p-8 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-brand text-[11px] font-bold uppercase tracking-[0.25em] text-[#fb923c] mb-3">
              02 · Why SOFTGENZ
            </p>
            <h2 id="why-us-heading" className="font-brand text-3xl md:text-5xl font-extrabold tracking-tight text-white">
              Crafted for{" "}
              <span className="font-editorial font-normal italic text-[#f97316]">
                Clarity &amp; Scale.
              </span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-300 leading-relaxed">
            Every system is architected for speed, security, and measurable business ROI.
          </p>
        </div>

        {/* Speed & Precision Visual Banner */}
        <div className="mb-8 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#07080d]/55 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
          <div className="relative aspect-[21/7] w-full overflow-hidden">
            <img
              src="/images/site/why-us-speed.jpg"
              alt="High-speed sub-second engineering precision"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080d]/85 via-transparent to-transparent" />
          </div>
        </div>

        {/* Smoked-Glass Architectural Ledger */}
        <div className="rounded-2xl border border-white/[0.09] bg-[#07080d]/50 backdrop-blur-sm divide-y divide-white/[0.07] overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.07)]">
          {points.map((point, idx) => {
            const isOpen = idx === active;
            return (
              <button
                key={point.num}
                type="button"
                onClick={() => setActive(idx)}
                onMouseEnter={() => setActive(idx)}
                className={`relative w-full text-left px-6 sm:px-8 py-6 transition-all ${
                  isOpen
                    ? "bg-gradient-to-r from-[#ea580c]/[0.18] via-[#ea580c]/[0.05] to-transparent"
                    : "hover:bg-white/[0.03]"
                }`}
              >
                {isOpen && (
                  <span aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#f97316] shadow-[0_0_12px_#f97316]" />
                )}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="flex items-center gap-5">
                    <span className={`font-editorial italic text-xl transition-colors ${isOpen ? "text-[#f97316]" : "text-zinc-600"}`}>
                      {point.num}
                    </span>
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all ${
                        isOpen
                          ? "border-[#f97316]/60 bg-[#ea580c] text-white shadow-[0_0_20px_rgba(234,88,12,0.35)]"
                          : "border-white/10 bg-white/[0.03] text-zinc-400"
                      }`}
                    >
                      {point.icon}
                    </div>
                    <div>
                      <h3 className={`font-brand text-lg md:text-xl font-bold transition-colors ${isOpen ? "text-white" : "text-zinc-300"}`}>
                        {point.title}
                      </h3>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.p
                            initial={{ opacity: 0, height: 0, marginTop: 0 }}
                            animate={{ opacity: 1, height: "auto", marginTop: 6 }}
                            exit={{ opacity: 0, height: 0, marginTop: 0 }}
                            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden max-w-2xl text-sm text-zinc-300 leading-relaxed"
                          >
                            {point.desc}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end md:self-center shrink-0">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                      {point.tag}
                    </span>
                    <span
                      className={`rounded-full px-3.5 py-1 font-mono text-xs font-bold transition-all ${
                        isOpen
                          ? "bg-[#ea580c]/20 text-[#fb923c] border border-[#f97316]/40"
                          : "bg-white/[0.03] text-zinc-400 border border-white/[0.08]"
                      }`}
                    >
                      {point.metric}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
