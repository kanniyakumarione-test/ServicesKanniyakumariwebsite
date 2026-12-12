"use client";
import Link from 'next/link';
import { motion } from "framer-motion";
import { FaArrowLeft, FaCheckCircle, FaMoneyBillWave, FaClock, FaTools, FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import SiteLayout from "../components/SiteLayout";

export default function WebsiteCostKanyakumariPage() {
  return (
    <SiteLayout>
      <section className="px-6 pb-20 pt-16 lg:pb-24 lg:pt-20" aria-labelledby="article-heading">
        <div className="mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6"
          >
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm text-[#fb923c] transition hover:text-white"
            >
              <FaArrowLeft className="text-xs" />
              Back to Blog
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 inline-block rounded-full border border-[#ea580c]/40 bg-[#ea580c]/10 px-5 py-2 text-sm font-semibold text-[#fb923c] backdrop-blur-sm"
          >
            Website Pricing Guide &bull; October 2026
          </motion.div>

          <motion.h1
            id="article-heading"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl text-white"
          >
            How Much Does a Business Website Cost in{" "}
            <span className="bg-gradient-to-r from-[#ea580c] via-[#ea580c] to-[#141413] bg-clip-text text-transparent">
              Nagercoil & Kanyakumari?
            </span>
          </motion.h1>
          
          <motion.article 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-12 max-w-none text-lg text-zinc-200 space-y-8 leading-relaxed"
          >
            <p className="text-xl font-medium text-white border-l-4 border-[#ea580c]/40 pl-4 py-2 bg-[#07080d]/55 backdrop-blur-sm rounded-r-lg">
              Are you planning to build a website for your shop, clinic, restaurant, or service business in Kanyakumari district? Here is a complete, honest breakdown of real web design costs in 2026-from domain registration to hosting and maintenance.
            </p>

            <p>
              When asking local agencies or freelance developers in Nagercoil, quotes can range anywhere from <strong>₹3,000 to over ₹75,000</strong>. Why such a huge gap? The cost depends directly on whether you are getting a static brochure site, an automated lead generation system, or a custom e-commerce portal with UPI payment integration.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-white pt-6 border-t border-white/10">
              1. Website Pricing Tiers in Nagercoil (2026 Breakdown)
            </h2>

            <div className="grid gap-6 md:grid-cols-3 pt-4">
              <div className="rounded-2xl border border-white/10 bg-[#07080d]/55 backdrop-blur-sm p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-[#fb923c]">Starter Tier</p>
                <p className="text-3xl font-bold text-white mt-2">₹5,000 - ₹9,000</p>
                <p className="text-sm text-zinc-400 mt-2 font-light">Best for: Small shops, salons, doctors, personal portfolios</p>
                <ul className="mt-4 space-y-2 text-sm text-zinc-200">
                  <li className="flex items-center gap-2"><FaCheckCircle className="text-[#fb923c] shrink-0 text-xs" /> 1–3 Fast Landing Pages</li>
                  <li className="flex items-center gap-2"><FaCheckCircle className="text-[#fb923c] shrink-0 text-xs" /> 1-Click WhatsApp Chat</li>
                  <li className="flex items-center gap-2"><FaCheckCircle className="text-[#fb923c] shrink-0 text-xs" /> Mobile Responsive</li>
                  <li className="flex items-center gap-2"><FaCheckCircle className="text-[#fb923c] shrink-0 text-xs" /> Google Map Embed</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-[#ea580c]/40 bg-[#ea580c]/10 p-6 relative">
                <span className="absolute -top-3 right-4 bg-[#ea580c]/10 text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">Most Popular</span>
                <p className="text-xs font-bold uppercase tracking-widest text-[#fb923c]">Professional Business</p>
                <p className="text-3xl font-bold text-white mt-2">₹12,000 - ₹22,000</p>
                <p className="text-sm text-zinc-400 mt-2 font-light">Best for: Clinics, resorts, schools, service companies</p>
                <ul className="mt-4 space-y-2 text-sm text-zinc-200">
                  <li className="flex items-center gap-2"><FaCheckCircle className="text-[#fb923c] shrink-0 text-xs" /> 5–10 Custom Pages</li>
                  <li className="flex items-center gap-2"><FaCheckCircle className="text-[#fb923c] shrink-0 text-xs" /> Local SEO & Schema Setup</li>
                  <li className="flex items-center gap-2"><FaCheckCircle className="text-[#fb923c] shrink-0 text-xs" /> Appointment / Lead Forms</li>
                  <li className="flex items-center gap-2"><FaCheckCircle className="text-[#fb923c] shrink-0 text-xs" /> High Speed Performance</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#07080d]/55 backdrop-blur-sm p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-cyan-400">E-Commerce & Portals</p>
                <p className="text-3xl font-bold text-white mt-2">₹25,000 - ₹50,000+</p>
                <p className="text-sm text-zinc-400 mt-2 font-light">Best for: Retail stores, clothing boutiques, hotel booking</p>
                <ul className="mt-4 space-y-2 text-sm text-zinc-200">
                  <li className="flex items-center gap-2"><FaCheckCircle className="text-cyan-500 shrink-0 text-xs" /> Unlimited Products</li>
                  <li className="flex items-center gap-2"><FaCheckCircle className="text-cyan-500 shrink-0 text-xs" /> Razorpay / UPI Gateways</li>
                  <li className="flex items-center gap-2"><FaCheckCircle className="text-cyan-500 shrink-0 text-xs" /> Admin Billing Dashboard</li>
                  <li className="flex items-center gap-2"><FaCheckCircle className="text-cyan-500 shrink-0 text-xs" /> WhatsApp Order Alerts</li>
                </ul>
              </div>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-white pt-6 border-t border-white/10">
              2. What Recurring Hidden Costs Should You Watch Out For?
            </h2>
            <p>
              When choosing a website developer in Kanyakumari, always verify what is included in year 1 and year 2 renewals:
            </p>
            <ul className="space-y-4 text-zinc-200">
              <li className="p-4 rounded-xl border border-white/10 bg-[#07080d]/55 backdrop-blur-sm">
                <strong className="text-white block mb-1">Domain Name (.com or .in):</strong> Usually ₹800 to ₹1,200 per year from registrars like Cloudflare, Hostinger, or GoDaddy.
              </li>
              <li className="p-4 rounded-xl border border-white/10 bg-[#07080d]/55 backdrop-blur-sm">
                <strong className="text-white block mb-1">Web Hosting & SSL Security:</strong> Ranges from ₹2,500 to ₹6,000 per year depending on traffic and cloud infrastructure. (At SOFTGENZ, we host on blazing-fast global edge CDNs).
              </li>
              <li className="p-4 rounded-xl border border-white/10 bg-[#07080d]/55 backdrop-blur-sm">
                <strong className="text-white block mb-1">Annual Maintenance & Updates:</strong> Beware of agencies charging high monthly retainers for simple text changes. Ensure you get direct support access.
              </li>
            </ul>

            <h2 className="text-2xl md:text-3xl font-bold text-white pt-6 border-t border-white/10">
              3. Why a ₹5,000 - ₹15,000 Website Pays for Itself
            </h2>
            <p>
              If a local dental clinic in Nagercoil attracts just 2 new dental implant patients from Google, the website is already 100% paid for. If a resort in Kanyakumari captures 3 direct room bookings without paying 20% commission to Booking.com, the annual website hosting is completely covered.
            </p>

            <div className="mt-12 rounded-3xl border border-[#ea580c]/40 bg-gradient-to-br from-amber-500/10 via-[#0a0a0a] to-[#0a0a0a] p-8 text-center md:text-left md:flex items-center justify-between gap-8">
              <div>
                <h3 className="text-2xl font-bold text-white font-display">Need an Exact Quote for Your Business?</h3>
                <p className="text-zinc-400 mt-2 text-sm font-light">Tell us what features you need and get a transparent price quote within 15 minutes.</p>
              </div>
              <div className="mt-6 md:mt-0 flex flex-wrap gap-4 justify-center shrink-0">
                <Link
                  href="https://wa.me/917358847752?text=Hi%20SOFTGENZ,%20I%20want%20to%20know%20the%20website%20cost%20for%20my%20business."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full bg-[#ea580c]/10 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-black hover:bg-[#ea580c]/10 transition"
                >
                  <FaWhatsapp size={16} />
                  Chat on WhatsApp
                </Link>
              </div>
            </div>
          </motion.article>
        </div>
      </section>
    </SiteLayout>
  );
}
