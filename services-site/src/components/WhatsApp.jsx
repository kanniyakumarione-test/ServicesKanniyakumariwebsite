"use client";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";

export default function Whatsapp() {
  const phone = "917358847752";

  return (
    <div className="group fixed bottom-6 right-6 z-40">
      <Link
        href={`https://wa.me/${phone}?text=Hello%20I%20am%20interested%20in%20your%20services`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with SOFTGENZ on WhatsApp"
        className="relative flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-[#0d1018] shadow-xl transition-colors hover:bg-[#ea580c]"
      >
        <FaWhatsapp className="relative z-10 text-xl text-[#f4f1ea]" />
      </Link>

      <div className="pointer-events-none absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#0d1018] px-4 py-2 text-[11px] font-bold uppercase tracking-widest text-[#f4f1ea] opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:block hidden shadow-xl">
        Chat on WhatsApp
      </div>
    </div>
  );
}
