"use client";
import { motion } from "framer-motion";
import { FaShieldAlt, FaLayerGroup, FaCheckCircle, FaClock } from "react-icons/fa";

const pillars = [
  {
    step: "01",
    icon: <FaLayerGroup />,
    title: "Architecture & Discovery",
    desc: "Technical scoping, system architecture, and clear milestone roadmaps before a single line of production code is written.",
  },
  {
    step: "02",
    icon: <FaShieldAlt />,
    title: "Security & IP Ownership",
    desc: "Full source code and intellectual property transfer, NDA-ready engagements, and role-based access controls built in.",
  },
  {
    step: "03",
    icon: <FaCheckCircle />,
    title: "QA & Production Readiness",
    desc: "Automated linting, performance optimization, responsive testing, and zero-downtime cloud deployments.",
  },
  {
    step: "04",
    icon: <FaClock />,
    title: "SLA & Lifecycle Support",
    desc: "Post-launch monitoring, iterative feature releases, and dedicated engineering support for growing operations.",
  },
];

const commitments = [
  "100% Client IP Ownership",
  "NDA-Protected Engagements",
  "Dedicated Account Lead",
  "Transparent Milestone Billing",
  "Global Timezone Coverage",
];

export default function CompanyStandards() {
  return (
    <section id="company-standards" aria-labelledby="standards-heading" className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <p className="font-display text-[10px] md:text-xs font-bold uppercase tracking-[0.4em] text-amber-500/80 mb-5">
            How SOFTGENZ Operates
          </p>
          <h2 id="standards-heading" className="font-display text-4xl md:text-5xl font-bold leading-[1.1] tracking-tight text-white">
            Enterprise Standards &amp;
            <span className="font-editorial italic font-medium bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent mt-2 block tracking-normal">
              Delivery Governance
            </span>
          </h2>
          <p className="mt-6 text-sm md:text-base font-light leading-relaxed text-gray-400">
            We operate as a structured software and technology company — combining disciplined engineering workflows, security-first architecture, and accountable delivery.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {pillars.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08, duration: 0.5 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0a0a0a]/85 p-8 backdrop-blur-sm transition-all duration-300 hover:border-amber-500/35 hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-black/60 text-lg text-amber-500 group-hover:border-amber-500/40 group-hover:bg-amber-500/10 transition-colors">
                    {item.icon}
                  </div>
                  <span className="font-display text-xs font-bold tracking-[0.25em] text-white/25 group-hover:text-amber-500/60 transition-colors">
                    {item.step}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-white mb-3 group-hover:text-amber-400 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm font-light leading-relaxed text-gray-400">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          {commitments.map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-2 text-xs font-medium tracking-wide text-gray-300"
            >
              {badge}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

