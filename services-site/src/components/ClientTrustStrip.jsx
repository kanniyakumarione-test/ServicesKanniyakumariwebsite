"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBuilding,
  FaHospital,
  FaHotel,
  FaShoppingCart,
  FaTruck,
  FaChartLine,
  FaIndustry,
  FaGraduationCap,
  FaCity,
  FaArrowRight,
} from "react-icons/fa";

const SECTORS = [
  {
    name: "Enterprise & B2B SaaS",
    icon: <FaBuilding />,
    focus: "Custom web apps, multi-tenant dashboards, and automated onboarding pipelines.",
    href: "/software-services",
  },
  {
    name: "Healthcare & Clinics",
    icon: <FaHospital />,
    focus: "Appointment booking portals, WhatsApp triage, and local Google Maps visibility.",
    href: "/hospital-clinic-website-design-kanyakumari",
  },
  {
    name: "Hospitality & Resorts",
    icon: <FaHotel />,
    focus: "Direct room-booking engines, seasonal campaign landing pages, and review growth.",
    href: "/hotel-resort-website-design-kanyakumari",
  },
  {
    name: "Retail & E-Commerce",
    icon: <FaShoppingCart />,
    focus: "High-speed storefronts with UPI/Razorpay checkout and WhatsApp order alerts.",
    href: "/ecommerce-website-developer-nagercoil",
  },
  {
    name: "Logistics & Operations",
    icon: <FaTruck />,
    focus: "Real-time dispatch trackers, automated billing, and internal ops dashboards.",
    href: "/automation-services",
  },
  {
    name: "FinTech & Advisory",
    icon: <FaChartLine />,
    focus: "High-trust editorial platforms, lead qualification bots, and client portals.",
    href: "/ai-services",
  },
  {
    name: "Manufacturing & Supply",
    icon: <FaIndustry />,
    focus: "Replacing manual Excel logs with custom inventory, billing, and ERP tooling.",
    href: "/custom-software-vs-excel",
  },
  {
    name: "Education & EdTech",
    icon: <FaGraduationCap />,
    focus: "Accessible learning portals, student intake funnels, and automated follow-ups.",
    href: "/services",
  },
  {
    name: "Real Estate & Infrastructure",
    icon: <FaCity />,
    focus: "Interactive property showcases, Meta/Google Ads funnels, and CRM routing.",
    href: "/google-ads-services",
  },
];

export default function ClientTrustStrip() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SECTORS[activeIdx];

  return (
    <section aria-label="Industries we serve" className="relative bg-transparent py-20 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left 5 Columns: Glass Heading + Live Sector Spotlight */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#07080d]/55 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)]">
              <div className="relative aspect-[16/7] w-full overflow-hidden border-b border-white/[0.08]">
                <img
                  src="/images/site/sectors-showcase.jpg"
                  alt="Modern enterprise industries served by SOFTGENZ"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080d] via-transparent to-transparent" />
              </div>
              <div className="p-6">
              <p className="font-brand text-[11px] font-bold uppercase tracking-[0.25em] text-[#fb923c] mb-3">
                01 · Sectors
              </p>
              <h2 className="font-brand text-3xl md:text-5xl font-extrabold leading-tight tracking-tight text-white">
                Built for{" "}
                <span className="font-editorial font-normal italic text-[#f97316]">
                  Ambitious
                </span>{" "}
                Industries.
              </h2>
              </div>
            </div>

            <div className="mt-7 rounded-2xl border border-white/[0.09] border-l-2 border-l-[#f97316] bg-[#07080d]/55 p-6 backdrop-blur-sm shadow-[0_20px_60px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.07)] transition-all duration-300 hover:border-[#f97316]/45">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.name}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="flex items-center gap-3 text-[#fb923c] mb-2.5">
                    <span className="text-lg">{current.icon}</span>
                    <span className="font-brand text-xs font-bold uppercase tracking-wider text-white">
                      {current.name}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-300">
                    {current.focus}
                  </p>
                  <Link
                    href={current.href}
                    className="mt-4 inline-flex items-center gap-2 font-brand text-[11px] font-bold uppercase tracking-wider text-[#fb923c] hover:text-white transition-colors"
                  >
                    Explore Solution <FaArrowRight className="text-[10px]" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right 7 Columns: Flush 3x3 Architectural Hairline Matrix */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/[0.08] rounded-2xl overflow-hidden border border-white/[0.09] shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
            {SECTORS.map((sector, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={sector.name}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  onMouseEnter={() => setActiveIdx(idx)}
                  className={`relative flex flex-col justify-between gap-4 p-5 text-left backdrop-blur-sm transition-all ${
                    isActive
                      ? "bg-gradient-to-br from-[#ea580c]/25 via-[#07080d]/85 to-[#07080d]/95 text-white"
                      : "bg-[#07080d]/70 text-zinc-400 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <span className={`text-lg transition-colors ${isActive ? "text-[#fb923c]" : "text-zinc-500"}`}>
                      {sector.icon}
                    </span>
                    <span className={`h-1.5 w-1.5 rounded-full transition-all ${isActive ? "bg-[#f97316] shadow-[0_0_10px_#f97316]" : "bg-white/10"}`} />
                  </div>
                  <span className="font-brand text-xs font-semibold leading-snug">
                    {sector.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
