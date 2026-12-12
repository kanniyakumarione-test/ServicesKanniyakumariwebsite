"use client";

const comparison = [
  {
    before: "Old site looked outdated and had no clear call-to-action.",
    after: "Editorial landing architecture with strong trust signals and direct lead buttons.",
  },
  {
    before: "Business was hard to find on mobile and loaded slowly.",
    after: "Responsive Next.js layout with sub-second load times and mobile-first sections.",
  },
  {
    before: "Visitors were browsing but not contacting the business.",
    after: "Structured inquiry flow with pricing, FAQs, and direct email/WhatsApp routing.",
  },
];

export default function BeforeAfter() {
  return (
    <section id="before-after" aria-labelledby="before-after-heading" className="bg-transparent border-b border-white/[0.08] text-[#f4f1ea] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto mb-12 max-w-3xl rounded-3xl border border-white/[0.08] bg-[#07080d]/55 p-8 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#fb923c] mb-3">
            The Transformation
          </p>
          <h2 id="before-after-heading" className="text-3xl md:text-5xl font-brand font-extrabold leading-tight text-white">
            A Better System Changes{" "}
            <span className="font-editorial font-normal italic text-[#f97316]">
              How Customers Respond
            </span>
          </h2>
        </div>

        <div className="grid gap-4">
          {comparison.map((item, index) => (
            <div
              key={index}
              className="grid gap-6 rounded-2xl border border-white/[0.09] bg-[#07080d]/55 p-8 backdrop-blur-sm shadow-[0_16px_48px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.07)] md:grid-cols-[1fr_auto_1fr] md:items-center"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-400 block mb-2">
                  Before
                </span>
                <p className="text-base text-zinc-300 leading-relaxed">{item.before}</p>
              </div>

              <div className="hidden md:flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#ea580c] to-[#c2410c] text-xs font-bold text-white shadow-[0_0_18px_rgba(234,88,12,0.35)]">
                →
              </div>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#fb923c] block mb-2">
                  After SOFTGENZ
                </span>
                <p className="text-base font-semibold text-white leading-relaxed">{item.after}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
