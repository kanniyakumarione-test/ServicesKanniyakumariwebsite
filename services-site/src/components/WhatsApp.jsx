"use client";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";

export default function Whatsapp() {
  const phone = "917358847752";

  return (
    <div className="group fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[#ea580c]/40 animate-ping"
        style={{ animationDuration: "2.2s" }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-full border border-[#f97316]/40 animate-pulse"
      />
      <Link
        href={`https://wa.me/${phone}?text=Hello%20I%20am%20interested%20in%20your%20services`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with SOFTGENZ on WhatsApp"
        className="relative flex h-12 w-12 items-center justify-center rounded-full border border-[#f97316]/45 bg-[#0d1018] shadow-[0_0_24px_rgba(234,88,12,0.35)] transition-all duration-300 hover:scale-105 hover:bg-[#ea580c]"
      >
        <FaWhatsapp className="relative z-10 text-xl text-[#f4f1ea] animate-pulse" style={{ animationDuration: "1.8s" }} />
      </Link>

      <div className="pointer-events-none absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/10 bg-[#0d1018]/90 backdrop-blur-md px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-[#f4f1ea] opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:block hidden shadow-xl">
        Chat on WhatsApp
      </div>
    </div>
  );
}
