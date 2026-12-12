"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaArrowRight,
  FaBolt,
  FaCheckCircle,
  FaCloud,
  FaCog,
  FaComments,
  FaDatabase,
  FaGlobe,
  FaLayerGroup,
  FaRobot,
  FaSearch,
  FaShieldAlt,
  FaWhatsapp,
} from "react-icons/fa";

const TABS = [
  { id: "delivery", num: "01", label: "Delivery Pipeline" },
  { id: "automation", num: "02", label: "AI & Automation Flow" },
  { id: "architecture", num: "03", label: "System Architecture" },
  { id: "growth", num: "04", label: "Growth Funnel" },
];

const DELIVERY_STEPS = [
  {
    id: "01",
    title: "Discovery",
    time: "Day 1–2",
    icon: FaSearch,
    summary: "Audit business goals, audience, user flows, and technical requirements.",
    outputs: ["Scope Brief", "KPI Targets", "Feature Map"],
  },
  {
    id: "02",
    title: "Architecture",
    time: "Day 3–4",
    icon: FaLayerGroup,
    summary: "Design database schema, page structure, API contracts, and UI wireframes.",
    outputs: ["System Blueprint", "UI Prototype", "Milestone Plan"],
  },
  {
    id: "03",
    title: "Sprint Build",
    time: "Week 1–3",
    icon: FaCog,
    summary: "Iterative engineering in Next.js, custom APIs, and automation workflows.",
    outputs: ["Live Staging Link", "Weekly Demos", "Clean Repo"],
  },
  {
    id: "04",
    title: "QA & Launch",
    time: "Day 12–21",
    icon: FaShieldAlt,
    summary: "Responsive verification, Core Web Vitals tuning, SEO schema, and edge deploy.",
    outputs: ["95+ Speed Score", "SSL & DNS Live", "Analytics Active"],
  },
  {
    id: "05",
    title: "SLA & Scale",
    time: "Ongoing",
    icon: FaBolt,
    summary: "Continuous uptime monitoring, iterative upgrades, and conversion tuning.",
    outputs: ["99.9% Monitoring", "Priority Support", "Growth Tuning"],
  },
];

const ARCH_LAYERS = [
  {
    layer: "01 · Edge & Experience",
    accent: "Global CDN · < 50ms TTFB",
    nodes: [
      { icon: FaGlobe, name: "Next.js App Router", tag: "SSR / SSG" },
      { icon: FaBolt, name: "Edge Caching", tag: "CDN" },
      { icon: FaSearch, name: "Technical SEO", tag: "Schema.org" },
    ],
  },
  {
    layer: "02 · Application & APIs",
    accent: "Type-Safe · Secure",
    nodes: [
      { icon: FaLayerGroup, name: "API & Server Actions", tag: "REST / JSON" },
      { icon: FaShieldAlt, name: "Auth & Access Control", tag: "RBAC / HTTPS" },
      { icon: FaCog, name: "Webhook Router", tag: "Real-Time" },
    ],
  },
  {
    layer: "03 · AI & Automation",
    accent: "Autonomous · 24/7",
    nodes: [
      { icon: FaRobot, name: "LLM Agents & Bots", tag: "OpenAI" },
      { icon: FaWhatsapp, name: "WhatsApp / Email Ops", tag: "Resend + WA" },
      { icon: FaComments, name: "CRM Lead Sync", tag: "Instant Alerts" },
    ],
  },
  {
    layer: "04 · Data & Reliability",
    accent: "Durable · Monitored",
    nodes: [
      { icon: FaDatabase, name: "PostgreSQL / MongoDB", tag: "Primary DB" },
      { icon: FaCloud, name: "Object & Media Store", tag: "Cloud" },
      { icon: FaCheckCircle, name: "SLA Observability", tag: "99.9% Uptime" },
    ],
  },
];

const FUNNEL_STAGES = [
  {
    step: "01",
    label: "Search & Paid Reach",
    detail: "Google Maps Top 3, Technical SEO, Google Search Ads & Meta Ads",
    metric: "High-Intent Traffic",
    width: "100%",
  },
  {
    step: "02",
    label: "High-Speed Landing",
    detail: "Sub-second mobile-first Next.js page engineered to hold attention",
    metric: "95+ Core Web Vitals",
    width: "84%",
  },
  {
    step: "03",
    label: "Trust & Proof Layer",
    detail: "Case studies, live reviews, clear service scope & transparent pricing",
    metric: "Instant Credibility",
    width: "68%",
  },
  {
    step: "04",
    label: "Frictionless Capture",
    detail: "One-tap WhatsApp, direct call, or email brief with auto reference ID",
    metric: "< 2s Response Flow",
    width: "52%",
  },
  {
    step: "05",
    label: "Booked Client & Retention",
    detail: "Automated follow-ups, review requests, and recurring SLA support",
    metric: "3× More Inquiries",
    width: "38%",
  },
];

export default function WorkflowShowcase() {
  const [activeTab, setActiveTab] = useState("delivery");
  const [activeStep, setActiveStep] = useState(0);
  const currentStep = DELIVERY_STEPS[activeStep];

  return (
    <section
      id="workflows"
      aria-labelledby="workflows-heading"
      className="relative bg-transparent py-20 border-b border-white/[0.08]"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Smoked-Glass Header */}
        <div className="mb-8 rounded-2xl border border-white/[0.08] bg-[#07080d]/55 p-6 sm:p-8 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="font-brand text-[11px] font-bold uppercase tracking-[0.25em] text-[#fb923c] mb-3">
              Blueprints &amp; Workflows
            </p>
            <h2
              id="workflows-heading"
              className="font-brand text-3xl md:text-5xl font-extrabold tracking-tight text-white"
            >
              How Our Systems{" "}
              <span className="font-editorial font-normal italic text-[#f97316]">
                Actually Run.
              </span>
            </h2>
          </div>

          {/* Diagram Switcher Tabs */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-white/[0.09] bg-black/35 p-1.5">
            {TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative rounded-xl px-2.5 py-1.5 sm:px-3.5 sm:py-2 font-brand text-[10px] sm:text-[11px] font-bold uppercase tracking-wider transition-all ${
                    active
                      ? "bg-gradient-to-r from-[#ea580c] to-[#c2410c] text-white shadow-[0_0_20px_rgba(234,88,12,0.35)]"
                      : "text-zinc-400 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  <span className={`mr-1.5 font-editorial italic ${active ? "text-white/85" : "text-[#fb923c]"}`}>
                    {tab.num}
                  </span>
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Diagram Stage */}
        <div className="rounded-3xl border border-white/[0.09] bg-[#07080d]/55 p-4 sm:p-10 backdrop-blur-sm shadow-[0_24px_80px_rgba(0,0,0,0.55),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
          <AnimatePresence mode="wait">
            {/* TAB 1: DELIVERY PIPELINE */}
            {activeTab === "delivery" && (
              <motion.div
                key="delivery"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="relative grid gap-4 md:grid-cols-5">
                  {/* Horizontal Animated Rail (Desktop) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none hidden md:block absolute top-[34px] left-[10%] right-[10%] h-[2px] bg-white/[0.08] overflow-hidden rounded-full"
                  >
                    <motion.div
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
                      className="h-full w-1/3 bg-gradient-to-r from-transparent via-[#f97316] to-transparent shadow-[0_0_12px_#f97316]"
                    />
                  </div>

                  {DELIVERY_STEPS.map((step, idx) => {
                    const Icon = step.icon;
                    const active = idx === activeStep;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => setActiveStep(idx)}
                        className="group relative z-10 flex flex-col items-center text-center"
                      >
                        <div
                          className={`flex h-[68px] w-[68px] items-center justify-center rounded-2xl border backdrop-blur-sm transition-all ${
                            active
                              ? "border-[#f97316] bg-gradient-to-br from-[#ea580c] to-[#c2410c] text-white shadow-[0_0_28px_rgba(234,88,12,0.45)] scale-105"
                              : "border-white/[0.1] bg-[#0a0c13]/90 text-zinc-400 group-hover:border-[#f97316]/60 group-hover:text-white"
                          }`}
                        >
                          <Icon className="text-xl" />
                        </div>
                        <span className={`mt-4 font-editorial italic text-xs ${active ? "text-[#f97316]" : "text-zinc-500"}`}>
                          Step {step.id}
                        </span>
                        <span className={`mt-1 font-brand text-sm font-bold ${active ? "text-white" : "text-zinc-300"}`}>
                          {step.title}
                        </span>
                        <span className="mt-1 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-zinc-400">
                          {step.time}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Node Readout */}
                <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-2xl border border-[#f97316]/30 bg-gradient-to-r from-[#ea580c]/[0.14] via-white/[0.03] to-transparent p-6">
                  <div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#fb923c] mb-1">
                      Phase {currentStep.id} · {currentStep.time}
                    </p>
                    <h3 className="font-brand text-xl font-bold text-white">
                      {currentStep.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-zinc-300 max-w-2xl">
                      {currentStep.summary}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 shrink-0">
                    {currentStep.outputs.map((out) => (
                      <span
                        key={out}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#07080d]/70 px-3.5 py-1.5 text-xs font-semibold text-zinc-200"
                      >
                        <FaCheckCircle className="text-[#fb923c] text-[10px]" />
                        {out}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {/* TAB 2: AI & AUTOMATION FLOW */}
            {activeTab === "automation" && (
              <motion.div
                key="automation"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-8"
              >
                <div className="grid gap-5 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-center">
                  {/* Column 1: Triggers */}
                  <div className="space-y-3">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                      01 · Customer Triggers
                    </p>
                    {[
                      { icon: FaGlobe, name: "Website Form Brief" },
                      { icon: FaWhatsapp, name: "WhatsApp Message" },
                      { icon: FaSearch, name: "Google / Meta Ad Lead" },
                    ].map((t) => {
                      const Icon = t.icon;
                      return (
                        <div
                          key={t.name}
                          className="flex items-center gap-3 rounded-xl border border-white/[0.09] bg-white/[0.03] px-4 py-3.5"
                        >
                          <Icon className="text-[#fb923c] text-base shrink-0" />
                          <span className="font-brand text-xs sm:text-sm font-semibold text-white">
                            {t.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Connector 1 */}
                  <div className="hidden lg:flex items-center justify-center text-[#f97316]">
                    <div className="h-[2px] w-10 bg-gradient-to-r from-white/20 to-[#f97316] relative overflow-hidden">
                      <motion.div
                        animate={{ x: ["-100%", "200%"] }}
                        transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-y-0 w-1/2 bg-[#fff4e6]"
                      />
                    </div>
                  </div>

                  {/* Column 2: Central AI Hub */}
                  <div className="relative rounded-2xl border border-[#f97316]/55 bg-gradient-to-br from-[#ea580c]/25 via-[#07080d]/85 to-[#07080d]/95 p-7 text-center shadow-[0_0_40px_rgba(234,88,12,0.2)]">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#ea580c] text-white shadow-[0_0_24px_rgba(234,88,12,0.5)]">
                      <FaRobot className="text-2xl" />
                    </div>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#fb923c]">
                      02 · AI Core Engine
                    </p>
                    <h3 className="mt-1 font-brand text-lg font-extrabold text-white">
                      Qualify, Tag &amp; Route
                    </h3>
                    <p className="mt-2 text-xs text-zinc-300 leading-relaxed">
                      Extracts intent, validates contact details, assigns priority, and triggers instant actions.
                    </p>
                  </div>

                  {/* Connector 2 */}
                  <div className="hidden lg:flex items-center justify-center text-[#f97316]">
                    <div className="h-[2px] w-10 bg-gradient-to-r from-[#f97316] to-white/20 relative overflow-hidden">
                      <motion.div
                        animate={{ x: ["-100%", "200%"] }}
                        transition={{ duration: 1.4, delay: 0.4, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-y-0 w-1/2 bg-[#fff4e6]"
                      />
                    </div>
                  </div>

                  {/* Column 3: Automated Outputs */}
                  <div className="space-y-3">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">
                      03 · Instant Actions
                    </p>
                    {[
                      { icon: FaComments, name: "Instant Reply + Ref ID" },
                      { icon: FaDatabase, name: "CRM & Sheet Logged" },
                      { icon: FaBolt, name: "Team WhatsApp Alert" },
                    ].map((a) => {
                      const Icon = a.icon;
                      return (
                        <div
                          key={a.name}
                          className="flex items-center gap-3 rounded-xl border border-[#f97316]/25 bg-[#ea580c]/[0.08] px-4 py-3.5"
                        >
                          <Icon className="text-[#fb923c] text-base shrink-0" />
                          <span className="font-brand text-xs sm:text-sm font-semibold text-white">
                            {a.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Telemetry Footer */}
                <div className="grid grid-cols-3 gap-4 border-t border-white/[0.08] pt-5 text-center">
                  {[
                    { value: "< 2s", label: "First Automated Response" },
                    { value: "24 / 7", label: "Always-On Lead Capture" },
                    { value: "0", label: "Dropped Inquiries" },
                  ].map((m) => (
                    <div key={m.label}>
                      <p className="font-brand text-xl sm:text-2xl font-extrabold text-[#fb923c]">{m.value}</p>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400">{m.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* TAB 3: SYSTEM ARCHITECTURE */}
            {activeTab === "architecture" && (
              <motion.div
                key="architecture"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-3"
              >
                {ARCH_LAYERS.map((row, idx) => (
                  <div
                    key={row.layer}
                    className="relative rounded-2xl border border-white/[0.09] bg-white/[0.02] p-5"
                  >
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-brand text-xs font-bold uppercase tracking-[0.18em] text-[#fb923c]">
                        {row.layer}
                      </span>
                      <span className="rounded-full border border-white/[0.08] bg-[#07080d]/60 px-3 py-0.5 font-mono text-[10px] text-zinc-400">
                        {row.accent}
                      </span>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-3">
                      {row.nodes.map((node) => {
                        const Icon = node.icon;
                        return (
                          <div
                            key={node.name}
                            className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#07080d]/70 px-4 py-3"
                          >
                            <div className="flex items-center gap-3">
                              <Icon className="text-[#fb923c] text-sm shrink-0" />
                              <span className="font-brand text-xs sm:text-sm font-semibold text-white">
                                {node.name}
                              </span>
                            </div>
                            <span className="font-mono text-[10px] text-zinc-400">
                              {node.tag}
                            </span>
                          </div>
                        );
                      })}
                    </div>

                    {idx < ARCH_LAYERS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="absolute -bottom-3 left-1/2 -translate-x-1/2 h-3 w-[2px] bg-[#f97316]/60"
                      />
                    )}
                  </div>
                ))}
              </motion.div>
            )}

            {/* TAB 4: GROWTH FUNNEL */}
            {activeTab === "growth" && (
              <motion.div
                key="growth"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-center gap-3"
              >
                {FUNNEL_STAGES.map((stage, idx) => (
                  <div
                    key={stage.step}
                    style={{ width: stage.width }}
                    className="w-full min-w-0 sm:min-w-[260px] max-w-full rounded-2xl border border-white/[0.09] bg-gradient-to-r from-[#ea580c]/[0.16] via-[#07080d]/75 to-[#07080d]/75 px-4 sm:px-5 py-4 transition-all hover:border-[#f97316]/55"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="font-editorial italic text-sm text-[#fb923c]">
                          {stage.step}
                        </span>
                        <div>
                          <h3 className="font-brand text-sm sm:text-base font-bold text-white">
                            {stage.label}
                          </h3>
                          <p className="text-xs text-zinc-300 hidden sm:block">
                            {stage.detail}
                          </p>
                        </div>
                      </div>
                      <span className="self-start sm:self-center shrink-0 rounded-full border border-[#f97316]/35 bg-[#ea580c]/15 px-3 py-1 font-mono text-[10px] font-bold text-[#fb923c]">
                        {stage.metric}
                      </span>
                    </div>
                    {idx === FUNNEL_STAGES.length - 1 && (
                      <div className="mt-3 pt-3 border-t border-white/[0.08] flex justify-center">
                        <Link
                          href="/contact"
                          className="inline-flex items-center gap-2 font-brand text-[11px] font-bold uppercase tracking-wider text-white hover:text-[#fb923c] transition-colors"
                        >
                          Build This Funnel <FaArrowRight className="text-[10px]" />
                        </Link>
                      </div>
                    )}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

