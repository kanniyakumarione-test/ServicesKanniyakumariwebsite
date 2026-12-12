"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FaWhatsapp, FaGlobe } from "react-icons/fa";

const REGIONS = [
  { name: "India", zone: "IST (UTC+5:30)", focus: "Nagercoil HQ · Direct On-Site & Remote" },
  { name: "United Kingdom", zone: "GMT / BST", focus: "Overlapping afternoon engineering sprints" },
  { name: "United States", zone: "EST / PST", focus: "Async-first delivery & morning handoffs" },
  { name: "Australia", zone: "AEST (UTC+10)", focus: "Same-day business hours collaboration" },
  { name: "Canada", zone: "EST / PST", focus: "Dedicated Slack/WhatsApp sprint updates" },
  { name: "UAE", zone: "GST (UTC+4)", focus: "Near-identical timezone real-time support" },
  { name: "Singapore", zone: "SGT (UTC+8)", focus: "Full business-day overlap & fast turnaround" },
  { name: "Europe", zone: "CET / CEST", focus: "GDPR-aligned platforms & overlapping sprints" },
  { name: "Southeast Asia", zone: "ICT / SGT", focus: "Regional e-commerce & automation systems" },
];

const highlights = [
  { label: "Remote-First Delivery", desc: "Zero geographic limits on engineering collaboration, sprint demos, or cloud deployment." },
  { label: "Async & Timezone Aligned", desc: "Structured documentation, clear updates, and overlapping support hours." },
  { label: "Global Production Standards", desc: "WCAG accessibility, Schema.org markup, and Core Web Vitals optimization across all markets." },
];

export default function ServiceAreas() {
  const [selected, setSelected] = useState(0);
  const current = REGIONS[selected];

  return (
    <section id="service-areas" aria-labelledby="service-areas-heading" className="bg-transparent text-white py-20 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 rounded-2xl border border-white/[0.08] bg-[#07080d]/55 p-6 sm:p-8 backdrop-blur-sm shadow-[0_20px_60px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.07)]">
            <p className="font-brand text-[11px] font-bold uppercase tracking-[0.25em] text-[#fb923c] mb-3">
              07 · Global Footprint
            </p>
            <h2 id="service-areas-heading" className="font-brand text-3xl md:text-5xl font-extrabold leading-tight text-white">
              Based in India.{" "}
              <span className="block font-editorial font-normal italic text-[#f97316] mt-1">
                Delivering Worldwide.
              </span>
            </h2>
            <p className="mt-5 max-w-lg text-sm md:text-base leading-relaxed text-zinc-300">
              Select a region to see how our engineering team collaborates across timezones.
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {REGIONS.map((region, idx) => {
                const active = idx === selected;
                return (
                  <button
                    key={region.name}
                    type="button"
                    onClick={() => setSelected(idx)}
                    className={`rounded-full border px-4 py-2 font-brand text-xs font-semibold backdrop-blur-sm transition-all ${
                      active
                        ? "border-[#f97316] bg-[#ea580c] text-white shadow-[0_0_24px_rgba(234,88,12,0.35)]"
                        : "border-white/[0.08] bg-white/[0.03] text-zinc-300 hover:border-[#f97316]/50 hover:text-white"
                    }`}
                  >
                    {region.name}
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <Link
                href="https://wa.me/917358847752"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-[#ea580c] px-7 py-3.5 font-brand text-xs font-bold uppercase tracking-wider text-white hover:bg-[#f97316] transition-colors"
              >
                <FaWhatsapp className="text-base" />
                <span>Start a Project Today</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            {/* Global Network Visual */}
            <div className="relative aspect-[16/8] w-full overflow-hidden rounded-2xl border border-white/[0.09] bg-[#07080d]/55 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
              <img
                src="/images/site/global-network.jpg"
                alt="Global remote engineering network connecting India worldwide"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080d]/85 via-transparent to-transparent" />
            </div>

            {/* Active Region Telemetry Panel */}
            <div className="rounded-2xl border border-white/[0.09] border-l-2 border-l-[#f97316] bg-[#07080d]/55 p-6 backdrop-blur-sm shadow-[0_20px_60px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.08)] transition-all duration-300 hover:border-[#f97316]/45">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-2 font-brand text-xs font-bold uppercase tracking-wider text-[#fb923c]">
                      <FaGlobe /> {current.name}
                    </span>
                    <span className="rounded-full bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-zinc-300 border border-white/[0.08]">
                      {current.zone}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-white">{current.focus}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Divided Protocol Ledger */}
            <div className="divide-y divide-white/[0.07] rounded-2xl border border-white/[0.09] bg-[#07080d]/45 backdrop-blur-sm overflow-hidden shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)]">
              {highlights.map((item, idx) => (
                <div
                  key={item.label}
                  className="p-5 hover:bg-white/[0.03] transition-colors flex items-start gap-4"
                >
                  <span className="font-editorial italic text-base text-[#fb923c] mt-0.5">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-brand text-base font-bold text-white">{item.label}</h3>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-zinc-400">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
