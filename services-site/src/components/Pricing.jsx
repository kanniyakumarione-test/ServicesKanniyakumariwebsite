"use client";
import Link from 'next/link';
import { motion } from "framer-motion"
import { FaCheck } from "react-icons/fa"

export default function Pricing({ hideHeader = false }) {
  const plans = [
    {
      name: "Starter Presence",
      price: "Rs. 5,000",
      usdPrice: "~$60 USD",
      tag: "Best for Small Businesses",
      features: [
        "Single-page website or landing page",
        "Mobile responsive design",
        "WhatsApp and lead form setup",
        "Basic SEO setup",
        "Google Business guidance",
        "Fast loading performance",
        "1 Month Support",
      ],
      popular: false,
    },
    {
      name: "Business Growth",
      price: "Rs. 15,000",
      usdPrice: "~$180 USD",
      tag: "Most Popular",
      features: [
        "Multi-page business website",
        "Advanced SEO optimization",
        "Google Business Profile setup",
        "WhatsApp integration and lead capture",
        "Basic automation workflows",
        "Starter Google Ads or Meta Ads setup",
        "Speed optimization",
        "3 Months Support",
      ],
      popular: true,
    },
    {
      name: "Advanced Digital System",
      price: "Rs. 35,000",
      usdPrice: "~$420 USD",
      tag: "Advanced Digital Solution",
      features: [
        "Custom software or web application",
        "Admin dashboard and database integration",
        "Automation and AI workflows",
        "Advanced SEO strategy",
        "Google Ads or Meta Ads management setup",
        "Performance optimization",
        "Process streamlining for operations",
        "6 Months Support",
      ],
      popular: false,
    },
  ]

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="bg-transparent py-20">
      <div className="mx-auto max-w-7xl px-6">
        {!hideHeader && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-12 mx-auto max-w-3xl rounded-3xl border border-white/[0.08] bg-[#07080d]/55 p-8 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] text-center"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#fb923c]">Pricing</p>
            <h2 id="pricing-heading" className="mt-4 text-4xl font-brand font-extrabold leading-tight md:text-5xl text-white">
              Transparent{" "}
              <span className="font-editorial font-normal italic text-[#f97316]">
                Service Scopes
              </span>
              {" "}for Growing Businesses
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base text-zinc-300">
              Choose the right mix of website work, software, automation, SEO, and ad
              support to help your business attract customers and operate more efficiently.
            </p>
          </motion.div>
        )}

        <div className="mt-10 flex flex-col gap-6 max-w-6xl mx-auto">
          {plans.map((plan, index) => {
            const isPopular = plan.popular

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="w-full"
              >
                <div
                  className={`relative w-full rounded-2xl border p-8 md:p-10 backdrop-blur-sm transition-all ${
                    isPopular
                      ? "border-[#f97316]/50 bg-gradient-to-br from-[#ea580c]/[0.16] via-[#07080d]/70 to-[#07080d]/60 text-[#f4f1ea] shadow-[0_24px_70px_rgba(0,0,0,0.55),inset_0_1px_0_0_rgba(255,255,255,0.1)]"
                      : "border-white/[0.09] bg-[#07080d]/55 text-white shadow-[0_20px_60px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.07)] hover:border-white/20"
                  }`}
                >
                  <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8 lg:gap-12 w-full">
                    {isPopular && (
                      <div className="absolute top-0 right-8 -translate-y-1/2 rounded-full bg-[#ea580c] px-4 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                        Most Popular
                      </div>
                    )}

                    <div className="w-full lg:w-[30%] flex flex-col">
                      <h3 className={`text-2xl font-display font-bold mb-1.5 ${isPopular ? "text-[#fb923c]" : "text-white"}`}>
                        {plan.name}
                      </h3>
                      <p className={`text-xs mb-6 ${isPopular ? "text-white/60" : "text-zinc-400"}`}>{plan.tag}</p>

                      <div className="flex items-end gap-2">
                        <span className="font-brand text-3xl sm:text-4xl font-extrabold tracking-tight whitespace-nowrap">{plan.price}</span>
                      </div>
                      <div className={`text-xs mt-1.5 ${isPopular ? "text-white/50" : "text-zinc-500"}`}>
                        or {plan.usdPrice} / project
                      </div>
                    </div>

                    <div className="w-full lg:w-[45%]">
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                        {plan.features.map((feature) => (
                          <li key={feature} className={`flex items-start gap-2.5 text-sm leading-relaxed ${isPopular ? "text-white/85" : "text-zinc-200"}`}>
                            <FaCheck className={`shrink-0 mt-1 ${isPopular ? "text-[#fb923c]" : "text-zinc-500"}`} size={12} />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="w-full lg:w-[25%] flex justify-start lg:justify-end">
                      <Link
                        href="/contact"
                        className={`block w-full lg:w-auto px-7 py-3.5 rounded-full text-center text-xs font-bold uppercase tracking-widest transition-colors ${
                          isPopular
                            ? "bg-[#ea580c] text-white shadow-[0_0_24px_rgba(234,88,12,0.35)] hover:bg-[#f97316]"
                            : "border border-white/15 bg-white/[0.04] text-[#f4f1ea] hover:border-[#f97316] hover:bg-[#ea580c]"
                        }`}
                      >
                        Start Project
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        <div className="mt-16 rounded-3xl border border-white/[0.09] bg-[#07080d]/55 p-8 lg:p-12 backdrop-blur-sm shadow-[0_24px_70px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
          <div className="flex flex-col lg:flex-row gap-12">
            <div className="lg:w-1/3 flex flex-col justify-center">
              <h3 className="text-3xl md:text-4xl font-brand font-extrabold text-white tracking-tight leading-tight">
                Why Organizations <span className="block font-editorial font-normal italic text-[#f97316]">Choose Us</span>
              </h3>
              <p className="mt-4 text-sm text-zinc-300 leading-relaxed max-w-sm">
                High-end digital solutions focused on measurable results, zero friction, and streamlined operations.
              </p>
            </div>

            <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { num: "01", title: "Fast Delivery", desc: "Structured execution plans that move quickly from scoping to production." },
                { num: "02", title: "Unified Scope", desc: "Websites, custom software, automation, SEO, and ads under one roof." },
                { num: "03", title: "Measurable Growth", desc: "Every system is engineered to improve conversion and simplify operations." },
              ].map((item) => (
                <div key={item.num} className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6">
                  <div className="mb-3 font-editorial text-2xl italic text-[#f97316]">
                    {item.num}
                  </div>
                  <h4 className="mb-2 text-lg font-brand font-bold text-white">{item.title}</h4>
                  <p className="text-sm text-zinc-300 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
