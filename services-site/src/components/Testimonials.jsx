"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Arun Kumar",
    business: "Restaurant Owner · Tamil Nadu",
    review:
      "Our restaurant started appearing on Google Maps and we are getting more customers every week. The Google Business setup was handled perfectly.",
    initials: "AK",
  },
  {
    name: "Priya Joseph",
    business: "Boutique Owner · Kanyakumari",
    review:
      "Very professional service. Our website, WhatsApp flow, and campaigns made the business look more premium and brought better enquiries within the first month.",
    initials: "PJ",
  },
  {
    name: "Rahul Das",
    business: "Gym Trainer · Marthandam",
    review:
      "My Google Business profile was optimized perfectly and now I receive daily calls from new clients. Best investment I made for my gym.",
    initials: "RD",
  },
  {
    name: "Maria Thomas",
    business: "Beauty Salon · Colachel",
    review:
      "Clean, responsive, and easy to work with. Our digital setup improved enquiries and helped customers reach us directly without friction.",
    initials: "MT",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const current = testimonials[active];

  return (
    <section aria-labelledby="testimonials-heading" className="bg-transparent py-20 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 rounded-2xl border border-white/[0.08] bg-[#07080d]/55 p-6 sm:p-8 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-brand text-[11px] font-bold uppercase tracking-[0.25em] text-[#fb923c] mb-3">
              06 · Client Stories
            </p>
            <h2 id="testimonials-heading" className="font-brand text-3xl md:text-5xl font-extrabold tracking-tight text-white">
              Trusted by{" "}
              <span className="font-editorial font-normal italic text-[#f97316]">
                Growing Teams.
              </span>
            </h2>
          </div>
          <Link
            href="/contact"
            className="rounded-full bg-[#ea580c] px-6 py-3 font-brand text-xs font-bold uppercase tracking-wider text-white hover:bg-[#f97316] transition-colors"
          >
            Start Your Project →
          </Link>
        </div>

        {/* Smoked-Glass Editorial Quote Stage */}
        <div className="grid gap-6 lg:grid-cols-12 items-stretch">
          <div className="relative overflow-hidden lg:col-span-7 rounded-2xl border border-white/[0.09] bg-[#07080d]/55 p-8 md:p-12 backdrop-blur-sm shadow-[0_24px_70px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)] flex flex-col justify-between transition-all duration-300 hover:border-[#f97316]/35">
            <div aria-hidden="true" className="pointer-events-none absolute -left-12 -top-12 h-44 w-44 rounded-full bg-[#ea580c]/[0.1] blur-3xl" />
            <AnimatePresence mode="wait">
              <motion.div
                key={current.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex flex-1 flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1.5 text-[#f97316] text-sm mb-6">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>
                  <blockquote className="font-editorial text-2xl md:text-3xl italic leading-relaxed text-white">
                    &ldquo;{current.review}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-8 flex items-center gap-4 border-t border-white/[0.08] pt-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#ea580c] to-[#c2410c] font-brand text-xs font-bold text-white shadow-[0_0_20px_rgba(234,88,12,0.3)]">
                    {current.initials}
                  </div>
                  <div>
                    <p className="font-brand text-base font-bold text-white">{current.name}</p>
                    <p className="text-xs text-zinc-400">{current.business}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-5 flex flex-col divide-y divide-white/[0.07] rounded-2xl border border-white/[0.09] bg-[#07080d]/50 backdrop-blur-sm overflow-hidden shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)]">
            {testimonials.map((item, idx) => {
              const isSelected = idx === active;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActive(idx)}
                  className={`relative flex-1 flex items-center gap-4 px-6 py-5 text-left transition-all ${
                    isSelected
                      ? "bg-gradient-to-r from-[#ea580c]/20 via-[#ea580c]/[0.05] to-transparent"
                      : "hover:bg-white/[0.03]"
                  }`}
                >
                  {isSelected && (
                    <span aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#f97316] shadow-[0_0_12px_#f97316]" />
                  )}
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-brand text-xs font-bold transition-all ${
                      isSelected ? "bg-[#ea580c] text-white shadow-[0_0_16px_rgba(234,88,12,0.35)]" : "bg-white/[0.06] text-zinc-300"
                    }`}
                  >
                    {item.initials}
                  </div>
                  <div>
                    <p className="font-brand text-sm font-bold text-white">{item.name}</p>
                    <p className="text-xs text-zinc-400">{item.business}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
