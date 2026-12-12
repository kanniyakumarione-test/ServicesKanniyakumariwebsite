"u se client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import { portfolioCaseStudies as studies } from "../data/portfolioData";

export default function CaseStudies() {
  const [activeIdx, setActiveIdx] = useState(0);
  const featured = studies[activeIdx];

  return (
    <section id="case-studies" aria-labelledby="case-studies-heading" className="bg-transparent py-20 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 rounded-2xl border border-white/[0.08] bg-[#07080d]/55 p-6 sm:p-8 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-brand text-[11px] font-bold uppercase tracking-[0.25em] text-[#fb923c] mb-3">
              05 · Selected Work
            </p>
            <h2 id="case-studies-heading" className="font-brand text-3xl md:text-5xl font-extrabold tracking-tight text-white">
              Production{" "}
              <span className="font-editorial font-normal italic text-[#f97316]">
                Case Studies.
              </span>
            </h2>
          </div>
          <Link
            href="/portfolio"
            className="font-brand text-xs font-bold uppercase tracking-[0.18em] text-[#fb923c] hover:text-white transition-colors"
          >
            View All Case Studies →
          </Link>
        </div>

        {/* Smoked-Glass Editorial Spotlight + Divided Selector Rail */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left 7 Cols: Active Case Study Spotlight */}
          <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#07080d]/55 backdrop-blur-sm shadow-[0_24px_70px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)] flex flex-col justify-between transition-all duration-300 hover:border-[#f97316]/35">
            <div className="relative aspect-[21/7] w-full overflow-hidden border-b border-white/[0.08]">
              <img
                src="/images/site/case-growth.jpg"
                alt="Measured business growth analytics"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080d] via-transparent to-transparent" />
            </div>
            <div className="p-8 md:p-10 flex flex-1 flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={featured.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <span className="rounded-full bg-[#ea580c]/15 border border-[#f97316]/35 px-3.5 py-1 font-brand text-[10px] font-bold uppercase tracking-wider text-[#fb923c]">
                    {featured.clientSector}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    CASE 0{activeIdx + 1} / 0{studies.length}
                  </span>
                </div>

                <h3 className="font-brand text-2xl md:text-4xl font-extrabold text-white">
                  {featured.title}
                </h3>

                <div className="mt-6 flex flex-wrap items-baseline gap-4 rounded-xl border border-[#f97316]/35 bg-gradient-to-r from-[#ea580c]/25 via-[#ea580c]/10 to-transparent px-6 py-5 text-white">
                  <p className="font-brand text-2xl md:text-3xl font-extrabold text-[#fb923c]">
                    {featured.metric}
                  </p>
                  <p className="font-mono text-xs uppercase tracking-wider text-zinc-300">
                    {featured.metricSub}
                  </p>
                </div>

                <p className="mt-6 text-base font-medium text-white leading-relaxed">
                  {featured.result}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {featured.details}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {featured.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <Link
                href={`/portfolio/${featured.slug}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#ea580c] px-5 py-2.5 font-brand text-[11px] font-bold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(234,88,12,0.3)] hover:bg-[#f97316] transition-colors"
              >
                Read Breakdown <FaArrowRight className="text-[10px]" />
              </Link>
            </div>
            </div>
          </div>

          {/* Right 5 Cols: Divided Selector Rail */}
          <div className="lg:col-span-5 flex flex-col divide-y divide-white/[0.07] rounded-2xl border border-white/[0.09] bg-[#07080d]/50 backdrop-blur-sm overflow-hidden shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)]">
            {studies.map((study, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={study.slug}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`relative flex-1 px-6 py-6 text-left transition-all ${
                    isSelected
                      ? "bg-gradient-to-r from-[#ea580c]/20 via-[#ea580c]/[0.05] to-transparent"
                      : "hover:bg-white/[0.03]"
                  }`}
                >
                  {isSelected && (
                    <span aria-hidden="true" className="absolute left-0 top-0 bottom-0 w-0.5 bg-[#f97316] shadow-[0_0_12px_#f97316]" />
                  )}
                  <div className="flex items-center justify-between mb-2">
                    <span className={`font-editorial italic text-base ${isSelected ? "text-[#f97316]" : "text-zinc-500"}`}>
                      0{idx + 1}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                      {study.metricSub}
                    </span>
                  </div>
                  <h4 className="font-brand text-lg font-bold text-white">
                    {study.title}
                  </h4>
                  <p className="mt-1 font-brand text-sm font-bold text-[#fb923c]">
                    {study.metric}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
