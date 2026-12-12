"use client";
import { useEffect } from "react";
import Link from "next/link";
import { FaExclamationTriangle } from "react-icons/fa";

export default function Error({ error, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#0b0d14] text-white px-6">
      <div className="max-w-md w-full text-center p-8 rounded-3xl border border-white/10 bg-[#11131c] shadow-xl">
        <div className="mx-auto w-14 h-14 bg-[#ea580c]/10 rounded-full flex items-center justify-center mb-6 text-[#fb923c] text-2xl">
          <FaExclamationTriangle />
        </div>
        <h2 className="text-2xl font-bold font-display mb-3">
          Something went wrong
        </h2>
        <p className="text-zinc-400 text-sm mb-8">
          An unexpected error occurred while loading this page.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            onClick={() => reset()}
            className="px-6 py-3 rounded-full bg-[#ea580c] text-white font-bold tracking-wide text-xs uppercase hover:bg-[#0d1018] transition-colors"
          >
            Try Again
          </button>
          <Link
            href="/"
            className="px-6 py-3 rounded-full border border-white/10 text-white font-bold tracking-wide text-xs uppercase hover:border-white/25 transition-colors"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
