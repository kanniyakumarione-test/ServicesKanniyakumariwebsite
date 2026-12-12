"use client";
import Link from 'next/link';
import { FaPhoneAlt } from "react-icons/fa"

export default function Phone() {
  const phone = "917358847752"

  return (
    <div className="group fixed bottom-6 left-6 z-40">
      <Link
        href={`tel:+${phone}`}
        aria-label="Call SOFTGENZ"
        className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-[#0d1018] shadow-xl transition-colors hover:bg-[#ea580c] group"
      >
        <FaPhoneAlt className="relative z-10 text-base text-[#f4f1ea] transition-colors" />
      </Link>

      <div className="pointer-events-none absolute left-20 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-xl border border-white/10 bg-black/80 px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-widest text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 sm:block hidden -translate-x-2 group-hover:translate-x-0 shadow-2xl">
        Call Now
      </div>
    </div>
  )
}
