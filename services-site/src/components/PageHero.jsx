"use client";

export default function PageHero({ eyebrow, title, highlight, description }) {
  return (
    <section className="bg-transparent border-b border-white/[0.08] pt-24 pb-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-4xl rounded-3xl border border-white/[0.08] bg-[#07080d]/55 p-6 sm:p-12 backdrop-blur-sm shadow-[0_24px_70px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
          {eyebrow && (
            <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-[#f97316]/30 bg-[#07080d]/60 px-3 sm:px-3.5 py-1">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#f97316] shadow-[0_0_8px_#f97316]" />
              <p className="font-brand text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.25em] text-[#fb923c] whitespace-nowrap">
                {eyebrow}
              </p>
            </div>
          )}

          <h1 className="font-brand text-[2rem] sm:text-5xl lg:text-6xl font-extrabold leading-[1.08] tracking-tight text-white">
            {title}
            {highlight && (
              <span className="block mt-2 font-editorial font-normal italic text-[#f97316]">
                {highlight}
              </span>
            )}
          </h1>

          {description && (
            <p className="mt-6 max-w-2xl text-base md:text-lg leading-relaxed text-zinc-300">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
