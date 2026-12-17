"use client";
import Link from 'next/link';
import { FaPhoneAlt } from "react-icons/fa"

export default function Phone() {
  const phone = "917358847752"

  return (
    <div className="group fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-40">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[#ea580c]/40 animate-ping"
        style={{ animationDuration: "2.2s", animationDelay: "0.45s" }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-full border border-[#f97316]/40 animate-pulse"
      />
      <Link
        href={`tel:+${phone}`}
        aria-label="Call SOFTGENZ"
        className="relative flex h-12 w-12 items-center justify-center rounded-full border border-[#f97316]/45 bg-[#0d1018] shadow-[0_0_24px_rgba(234,88,12,0.35)] transition-all duration-300 hover:scale-105 hover:bg-[#ea580c] group"
      >
        <FaPhoneAlt className="relative z-10 text-base text-[#f4f1ea] transition-colors animate-pulse" style={{ animationDuration: "1.8s" }} />
      </Link>

      <div className="pointer-events-none absolute left-20 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-xl border border-white/10 bg-black/80 px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-widest text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 sm:block hidden -translate-x-2 group-hover:translate-x-0 shadow-2xl">
        Call Now
      </div>
    </div>
  )
}
