"use client";
import Link from "next/link";
import { FaGoogle, FaMapMarkerAlt, FaStar, FaPhoneAlt, FaCheckCircle } from "react-icons/fa";

export default function GoogleBusiness() {
  const features = [
    {
      icon: <FaMapMarkerAlt />,
      title: "Google Maps Visibility",
      desc: "Your business appears when people search nearby services.",
    },
    {
      icon: <FaPhoneAlt />,
      title: "More Calls",
      desc: "Customers can call your business directly from Google.",
    },
    {
      icon: <FaStar />,
      title: "Customer Reviews",
      desc: "Build trust with ratings and reviews from customers.",
    },
    {
      icon: <FaGoogle />,
      title: "Higher Local Ranking",
      desc: "Optimize your profile to rank above competitors.",
    },
  ];

  const plans = [
    {
      name: "Basic Setup",
      price: "Rs. 2,000",
      features: [
        "Google Business Profile Creation",
        "Business Information Setup",
        "Location Verification Help",
        "Contact Details Setup",
        "Business Category Setup",
      ],
    },
    {
      name: "Growth Package",
      price: "Rs. 5,000",
      features: [
        "Complete Profile Optimization",
        "SEO Keyword Optimization",
        "Business Photos Upload",
        "Review Strategy",
        "Google Maps Ranking Improvements",
      ],
      popular: true,
    },
    {
      name: "Advanced Local SEO",
      price: "Rs. 10,000",
      features: [
        "Full Google Business Optimization",
        "Monthly Post Updates",
        "Review Management",
        "Local SEO Strategy",
        "Competitor Analysis",
      ],
    },
  ];

  return (
    <section
      id="google-business"
      aria-labelledby="google-business-heading"
      className="bg-transparent py-20 border-b border-white/[0.08]"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-14 max-w-3xl rounded-3xl border border-white/[0.08] bg-[#07080d]/55 p-8 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#fb923c]">
            Google Business Profile
          </p>
          <h2 id="google-business-heading" className="mt-4 font-brand text-4xl font-extrabold md:text-5xl text-white">
            Get Customers from{" "}
            <span className="font-editorial font-normal italic text-[#f97316]">
              Google Maps
            </span>
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-16">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-white/[0.09] bg-[#07080d]/55 p-6 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)]">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#f97316]/30 bg-[#ea580c]/15 text-[#fb923c]">
                {f.icon}
              </div>
              <h3 className="font-brand text-lg font-bold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-zinc-300">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl border p-8 backdrop-blur-sm flex flex-col justify-between ${
                plan.popular
                  ? "border-[#f97316]/50 bg-gradient-to-br from-[#ea580c]/[0.16] via-[#07080d]/70 to-[#07080d]/60 text-[#f4f1ea] shadow-[0_24px_70px_rgba(0,0,0,0.55),inset_0_1px_0_0_rgba(255,255,255,0.1)]"
                  : "border-white/[0.09] bg-[#07080d]/55 text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)]"
              }`}
            >
              <div>
                <h3 className={`font-brand text-xl font-bold ${plan.popular ? "text-[#fb923c]" : "text-white"}`}>
                  {plan.name}
                </h3>
                <p className="mt-3 font-brand text-4xl font-extrabold">{plan.price}</p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <FaCheckCircle className="mt-1 shrink-0 text-[#fb923c]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/contact"
                className={`mt-8 block rounded-full py-3.5 text-center text-xs font-bold uppercase tracking-widest transition-colors ${
                  plan.popular
                    ? "bg-[#ea580c] text-white shadow-[0_0_24px_rgba(234,88,12,0.35)] hover:bg-[#f97316]"
                    : "border border-white/15 bg-white/[0.04] text-[#f4f1ea] hover:border-[#f97316] hover:bg-[#ea580c]"
                }`}
              >
                Get Started
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
