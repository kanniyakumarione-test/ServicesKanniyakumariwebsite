"use client";
import { motion } from "framer-motion";
import { FaRocket, FaShieldAlt, FaClock, FaGlobeAmericas } from "react-icons/fa";

const METRICS = [
  {
    icon: FaRocket,
    value: "120+",
    label: "Systems Shipped",
    detail: "Web platforms, custom software, AI flows & growth funnels.",
  },
  {
    icon: FaClock,
    value: "< 2s",
    label: "Response Pipeline",
    detail: "Automated WhatsApp, email & CRM routing active 24/7.",
  },
  {
    icon: FaShieldAlt,
    value: "99.9%",
    label: "Uptime SLA",
    detail: "Production monitoring, edge caching & zero-downtime deploys.",
  },
  {
    icon: FaGlobeAmericas,
    value: "12+",
    label: "Global Markets",
    detail: "Remote-first delivery across India, UK, US, UAE, AU & SG.",
  },
];

export default function MetricsStrip() {
  return (
    <section
      aria-label="Company impact metrics"
      className="relative bg-transparent py-14 border-b border-white/[0.08]"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5, transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] } }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#07080d]/55 p-6 backdrop-blur-sm shadow-[0_16px_48px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.08)] hover:border-[#f97316]/55 hover:shadow-[0_24px_60px_rgba(234,88,12,0.16),inset_0_1px_0_0_rgba(255,255,255,0.12)] transition-colors"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#ea580c]/[0.08] blur-2xl transition-colors group-hover:bg-[#ea580c]/[0.18]"
                />
                <div className="relative z-10 flex items-center justify-between mb-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#f97316]/30 bg-[#ea580c]/15 text-[#fb923c]">
                    <Icon className="text-sm" />
                  </span>
                  <span className="font-editorial italic text-xs text-zinc-500">
                    0{idx + 1}
                  </span>
                </div>
                <p className="relative z-10 font-brand text-3xl md:text-4xl font-extrabold tracking-tight text-white">
                  {item.value}
                </p>
                <p className="relative z-10 mt-1 font-brand text-xs font-bold uppercase tracking-[0.18em] text-[#fb923c]">
                  {item.label}
                </p>
                <p className="relative z-10 mt-2 text-xs leading-relaxed text-zinc-300">
                  {item.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

