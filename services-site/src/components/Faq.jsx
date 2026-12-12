"use client";
import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { faqsData as faqs } from "../data/faqsData";

export { faqs };

export default function Faq({ hideHeader = false }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-transparent py-20 border-b border-white/[0.08]">
      <div className="mx-auto max-w-4xl px-6">
        {!hideHeader && (
          <div className="mb-12 rounded-3xl border border-white/[0.08] bg-[#07080d]/55 p-8 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#fb923c] mb-4">FAQ</p>
            <h2 id="faq-heading" className="font-brand text-3xl md:text-5xl font-extrabold leading-tight text-white">
              Common Questions Before{" "}
              <span className="font-editorial font-normal italic text-[#f97316]">
                Starting a Project
              </span>
            </h2>
          </div>
        )}

        <div className="space-y-4">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border backdrop-blur-sm transition-all ${
                  isOpen
                    ? "border-[#f97316]/60 bg-gradient-to-br from-[#ea580c]/[0.14] via-[#07080d]/70 to-[#07080d]/60 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.09)]"
                    : "border-white/[0.09] bg-[#07080d]/55 hover:border-white/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-6 px-7 py-6 text-left"
                >
                  <span className={`font-brand text-base md:text-lg font-bold ${isOpen ? "text-[#fb923c]" : "text-white"}`}>
                    {item.question}
                  </span>
                  <div
                    className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-full border transition-colors ${
                      isOpen
                        ? "border-[#f97316] bg-[#ea580c] text-white"
                        : "border-white/15 bg-white/[0.03] text-white"
                    }`}
                  >
                    <FaChevronDown className={`w-3 h-3 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                  </div>
                </button>

                {isOpen && (
                  <p className="px-7 pb-6 text-sm md:text-base leading-relaxed text-zinc-300 max-w-3xl">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
