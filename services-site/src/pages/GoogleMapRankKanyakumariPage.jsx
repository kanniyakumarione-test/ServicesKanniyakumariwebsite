"use client";
import Link from 'next/link';
import { motion } from "framer-motion";
import { FaArrowLeft, FaCheckCircle, FaStar, FaGoogle, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";
import SiteLayout from "../components/SiteLayout";

export default function GoogleMapRankKanyakumariPage() {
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
            Local SEO Strategy &bull; October 2026
          </motion.div>

          <motion.h1
            id="article-heading"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl text-white"
          >
            How to Rank in the Google Maps Top 3 in{" "}
            <span className="bg-gradient-to-r from-[#ea580c] via-[#ea580c] to-[#141413] bg-clip-text text-transparent">
              Nagercoil & Kanyakumari
            </span>
          </motion.h1>
          
          <motion.article 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-12 max-w-none text-lg text-zinc-200 space-y-8 leading-relaxed"
          >
            <p className="text-xl font-medium text-white border-l-4 border-[#ea580c]/40 pl-4 py-2 bg-[#07080d]/55 backdrop-blur-sm rounded-r-lg">
              When someone searches for "best restaurant near me", "dental clinic Nagercoil", or "wedding makeup artist Kanyakumari", over 65% of all phone calls and store visits go to the top 3 businesses shown on the Google Map pack.
            </p>

            <p>
              Ranking in that coveted "Local 3-Pack" doesn't require spending thousands on Google Ads every single month. By optimizing your Google Business Profile (GBP), building local citations, and connecting your profile to a fast website, you can consistently stay at the top. Here is the step-by-step playbook our team at SOFTGENZ uses.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-white pt-6 border-t border-white/10">
              Step 1: Choose the Exact Primary Category
            </h2>
            <p>
              Your Google Business category is the single biggest ranking factor for local search. Avoid generic choices. If you are an orthodontic clinic, don't just select "Doctor"; choose <strong>"Orthodontist"</strong> or <strong>"Dental Clinic"</strong>. You can also add up to 9 secondary categories to capture related searches.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-white pt-6 border-t border-white/10">
              Step 2: Collect Keyword-Rich 5-Star Reviews
            </h2>
            <p>
              Not all reviews are equal. A review that simply says "Good" has far less SEO weight than one that mentions specific locations and services:
            </p>
            <div className="rounded-2xl border border-white/10 bg-[#07080d]/55 backdrop-blur-sm p-6 space-y-3">
              <p className="text-sm text-zinc-400 font-mono">Example of a high-ranking review format:</p>
              <p className="text-[#fb923c] italic">"Dr. Ramesh provided the best root canal treatment for me in Nagercoil. The clinic near Vadasery was very clean and gentle."</p>
              <p className="text-xs text-zinc-400">Notice the keywords: 'root canal treatment', 'Nagercoil', and the landmark 'Vadasery'. Google's algorithm parses these keywords and uses them to rank your profile.</p>
            </div>

            <h2 className="text-2xl md:text-3xl font-bold text-white pt-6 border-t border-white/10">
              Step 3: Connect a High-Speed, SEO-Optimized Website
            </h2>
            <p>
              Google checks the website linked to your Google Business Profile. If your website has proper <strong>LocalBusiness Schema</strong>, mentions your target localities (Nagercoil, Marthandam, Thuckalay, Colachel), and loads under 1.5 seconds, Google boosts your Map pack ranking significantly above competitors who only have a Facebook page or no website at all.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-white pt-6 border-t border-white/10">
              Step 4: Upload Weekly Geo-Tagged Photos & Updates
            </h2>
            <p>
              Active profiles outrank dormant ones. Upload high-resolution photos of your storefront, reception, products, and happy clients every single week. Post Google updates about current offers, festival discounts, or new services.
            </p>

            <div className="mt-12 rounded-3xl border border-[#ea580c]/40 bg-gradient-to-br from-amber-500/10 via-[#0a0a0a] to-[#0a0a0a] p-8 text-center md:text-left md:flex items-center justify-between gap-8">
              <div>
                <h3 className="text-2xl font-bold text-white font-display">Want Us to Optimize Your Google Map Ranking?</h3>
                <p className="text-zinc-400 mt-2 text-sm font-light">We handle verification, category audit, photo tagging, review growth strategy, and website connection.</p>
              </div>
              <div className="mt-6 md:mt-0 flex flex-wrap gap-4 justify-center shrink-0">
                <Link
                  href="/google-business-profile-setup-in-kanyakumari"
                  className="flex items-center gap-2 rounded-full bg-[#ea580c]/10 px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-black hover:bg-[#ea580c]/10 transition"
                >
                  View GMB Package
                </Link>
              </div>
            </div>
          </motion.article>
        </div>
      </section>
    </SiteLayout>
  );
}
