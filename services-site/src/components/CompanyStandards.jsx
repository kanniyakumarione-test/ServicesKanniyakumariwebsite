"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaShieldAlt, FaLayerGroup, FaCheckCircle, FaClock } from "react-icons/fa";

const pillars = [
  {
    step: "01",
    icon: <FaLayerGroup />,
    title: "Architecture & Discovery",
    desc: "Technical scoping, data modeling, and milestone roadmaps before production code begins.",
    checklist: ["System & database blueprint", "Fixed milestone schedule", "Clear scope sign-off"],
  },
  {
    step: "02",
    icon: <FaShieldAlt />,
    title: "Security & IP Ownership",
    desc: "100% source code transfer, NDA-ready engagements, and strict access controls.",
    checklist: ["Full repository & IP transfer", "NDA protection available", "Role-based access & HTTPS"],
  },
  {
    step: "03",
    icon: <FaCheckCircle />,
    title: "QA & Edge Deployment",
    desc: "Automated checks, responsive verification, and zero-downtime cloud releases.",
    checklist: ["Mobile & desktop QA", "Core Web Vitals tuning", "Zero-downtime deployment"],
  },
  {
    step: "04",
    icon: <FaClock />,
    title: "SLA & Lifecycle Support",
    desc: "Continuous monitoring, performance tuning, and dedicated engineering support.",
    checklist: ["Uptime & error monitoring", "Dedicated technical lead", "Iterative feature releases"],
  },
];

export default function CompanyStandards() {
  const [phase, setPhase] = useState(0);
  const current = pillars[phase];

  return (
    <section id="company-standards" aria-labelledby="standards-heading" className="bg-transparent text-white py-20 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 rounded-2xl border border-white/[0.08] bg-[#07080d]/55 p-6 sm:p-8 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-brand text-[11px] font-bold uppercase tracking-[0.25em] text-[#fb923c] mb-3">
              04 · Delivery Governance
            </p>
            <h2 id="standards-heading" className="font-brand text-3xl md:text-5xl font-extrabold tracking-tight text-white">
              Enterprise Standards &amp;{" "}
              <span className="font-editorial font-normal italic text-[#f97316]">
                Accountability.
              </span>
            </h2>
          </div>
          <p className="text-sm text-zinc-300 max-w-sm">
            Click any phase below to inspect how every SOFTGENZ build moves from discovery to long-term support.
          </p>
        </div>

        {/* Interactive Smoked-Glass Governance Spine */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col divide-y divide-white/[0.07] rounded-2xl border border-white/[0.09] bg-[#07080d]/50 backdrop-blur-sm overflow-hidden shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)]">
            <div className="relative aspect-[16/7] w-full overflow-hidden border-b border-white/[0.08]">
              <img
                src="/images/site/standards-security.jpg"
                alt="Enterprise security, governance, and IP ownership"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080d] via-transparent to-transparent" />
            </div>
            {pillars.map((item, idx) => {
              const active = idx === phase;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setPhase(idx)}
                  className={`relative flex items-center justify-between gap-4 px-6 py-5 text-left transition-all ${
                    active
                      ? "bg-gradient-to-r from-[#ea580c]/20 via-[#ea580c]/[0.06] to-transparent text-white"
                      : "text-zinc-400 hover:bg-white/[0.03] hover:text-white"
                  }`}
                >
                  {active && (
                    <span aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#f97316] shadow-[0_0_12px_#f97316]" />
                  )}
                  <div className="flex items-center gap-4">
                    <span className={`font-editorial italic text-lg ${active ? "text-[#f97316]" : "text-zinc-600"}`}>
                      {item.step}
                    </span>
                    <span className={`text-base ${active ? "text-[#fb923c]" : "text-zinc-500"}`}>{item.icon}</span>
                    <span className="font-brand text-sm font-bold">{item.title}</span>
                  </div>
                  <span className={`h-2 w-2 rounded-full transition-all ${active ? "bg-[#f97316] shadow-[0_0_10px_#f97316]" : "bg-white/10"}`} />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 rounded-2xl border border-white/[0.09] bg-[#07080d]/55 p-8 md:p-10 backdrop-blur-sm shadow-[0_24px_70px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-6">
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-[#fb923c]">
                    Phase {current.step} · Governance Standard
                  </span>
                  <span className="text-xl text-[#fb923c]">{current.icon}</span>
                </div>

                <h3 className="font-brand text-2xl md:text-3xl font-extrabold text-white">
                  {current.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-zinc-300">
                  {current.desc}
                </p>

                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  {current.checklist.map((item) => (
                    <div
                      key={item}
                      className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3.5 text-xs font-medium text-zinc-200 flex items-center gap-2.5 transition-all duration-200 hover:border-[#f97316]/45 hover:bg-[#ea580c]/[0.08]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#f97316] shrink-0 shadow-[0_0_8px_#f97316]" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Progress Bar */}
            <div className="mt-8 pt-4 border-t border-white/10 flex items-center gap-2">
              {pillars.map((p, idx) => (
                <div
                  key={p.step}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${
                    idx <= phase ? "bg-[#f97316]" : "bg-white/10"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
