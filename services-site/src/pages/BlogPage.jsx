"use client";
import { motion } from "framer-motion"
import { FaArrowRight } from "react-icons/fa"
import SiteLayout from "../components/SiteLayout"
import { dynamicBlogPosts } from "../data/blogData"

const posts = [
  ...dynamicBlogPosts.map((p) => ({
    featured: false,
    title: p.title,
    desc: p.desc,
    date: p.date,
    readTime: p.readTime,
    category: p.category,
    href: `/blog/${p.slug}`,
  })),
  {
    featured: true,
    title: "How Much Does a Business Website Cost in Nagercoil & Kanyakumari? (2026 Price Guide)",
    desc: "Complete, honest breakdown of real web design costs in 2026-from domain registration to hosting, features, and how a ₹5,000 site pays for itself.",
    date: "October 13, 2026",
    readTime: "6 min read",
    category: "Pricing & Strategy",
    href: "/website-cost-in-nagercoil-kanyakumari",
  },
  {
    featured: false,
    title: "How to Rank in the Google Maps Top 3 in Nagercoil & Kanyakumari",
    desc: "Step-by-step playbook to optimize your Google Business Profile, get keyword-rich 5-star reviews, and capture local customers without paying for ads.",
    date: "October 12, 2026",
    readTime: "5 min read",
    category: "Local SEO",
    href: "/how-to-rank-google-maps-nagercoil-kanyakumari",
  },
  {
    featured: false,
    title: "How AI Automations Can Save Your Business Thousands of Hours",
    desc: "Discover how AI chatbots, automated invoicing, and predictive analytics can streamline operations for small businesses in Nagercoil.",
    date: "August 10, 2026",
    readTime: "7 min read",
    category: "Artificial Intelligence",
    href: "/ai-automation-customer-service",
  },
  {
    featured: false,
    title: "Why Your Local Business Needs a Mobile-First Website",
    desc: "If your website isn't built for thumbs, you are losing customers. Learn why mobile-first design is critical in 2026.",
    date: "August 20, 2026",
    readTime: "5 min read",
    category: "Web Development",
    href: "/mobile-first-website-nagercoil",
  },
  {
    featured: false,
    title: "How to Grow Your Business in Kanyakumari Online",
    desc: "Learn how local restaurants, shops, and clinics are using Google Business Profiles, websites, and Meta Ads to triple their local reach in 2026.",
    date: "April 17, 2026",
    readTime: "5 min read",
    category: "Business Strategy",
    href: "/how-to-grow-your-business-in-kanyakumari",
  },
  {
    featured: false,
    title: "Why Custom Software is Better Than Excel for Billing",
    desc: "If your staff is still copy-pasting customer data across spreadsheets, you are losing money. See how a simple digital dashboard solves this.",
    date: "April 10, 2026",
    readTime: "4 min read",
    category: "Software",
    href: "/custom-software-vs-excel",
  },
  {
    featured: false,
    title: "Top 5 SEO Strategies for Services Businesses in 2026",
    desc: "Stop hiding on page 5 of Google. Here are the precise steps service businesses use to rank number one.",
    date: "March 29, 2026",
    readTime: "6 min read",
    category: "SEO",
    href: "/seo-strategies-services-businesses",
  },
]

export default function BlogPage() {
  const featuredPost = posts.find((p) => p.featured)
  const regularPosts = posts.filter((p) => !p.featured)

  return (
    <SiteLayout>
      <section className="bg-transparent px-6 pb-20 pt-24 lg:pb-24 lg:pt-28 border-b border-white/[0.08]" aria-labelledby="blog-heading">
        <div className="relative z-10 mx-auto max-w-5xl">
          <div className="rounded-3xl border border-white/[0.09] bg-[#07080d]/55 p-8 md:p-12 backdrop-blur-sm shadow-[0_24px_70px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#fb923c] mb-4">Journal &amp; Insights</p>
            <h1 id="blog-heading" className="font-brand text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.06] tracking-tight text-white">
              Engineering{" "}
              <span className="font-editorial font-normal italic text-[#f97316]">
                Essays &amp; Playbooks
              </span>
            </h1>
            <p className="mt-6 text-base md:text-lg leading-relaxed text-zinc-300 max-w-2xl">
              Technical guides, pricing breakdowns, and digital growth strategies for modern organizations.
            </p>
          </div>

          <div className="mt-10">
            {featuredPost && (
              <motion.a
                href={featuredPost.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="group block rounded-3xl border border-[#f97316]/35 bg-gradient-to-br from-[#ea580c]/[0.14] via-[#07080d]/65 to-[#07080d]/60 p-8 text-[#f4f1ea] backdrop-blur-sm shadow-[0_24px_70px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.09)] transition-all hover:border-[#f97316]/70 md:p-12"
              >
                <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                  <div className="space-y-4 md:max-w-2xl">
                    <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#fb923c]">
                      <span>Featured</span>
                      <span className="h-1 w-1 rounded-full bg-[#ea580c]"></span>
                      <span>{featuredPost.category}</span>
                    </div>
                    <h2 className="font-display text-3xl font-bold tracking-tight text-white transition-colors group-hover:text-[#fb923c] md:text-4xl">
                      {featuredPost.title}
                    </h2>
                    <p className="text-base text-white/75 leading-relaxed">
                      {featuredPost.desc}
                    </p>
                  </div>
                  <div className="flex flex-row items-center gap-4 text-xs text-white/60 md:flex-col md:items-end md:gap-2">
                    <span className="whitespace-nowrap rounded-full border border-white/15 px-4 py-1">
                      {featuredPost.date}
                    </span>
                    <span className="whitespace-nowrap">{featuredPost.readTime}</span>
                  </div>
                </div>

                <div className="mt-10 flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-[#fb923c]">
                  Read article <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                </div>
              </motion.a>
            )}

            <div className="mt-12 rounded-3xl border border-white/[0.09] bg-[#07080d]/55 backdrop-blur-sm shadow-[0_24px_70px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.07)] overflow-hidden">
              <h3 className="px-6 py-5 border-b border-white/[0.08] text-[11px] font-bold uppercase tracking-[0.22em] text-[#fb923c]">
                Latest Publications
              </h3>

              <div className="divide-y divide-white/[0.07]">
                {regularPosts.map((post) => (
                  <a
                    key={post.title}
                    href={post.href}
                    className="group flex flex-col gap-4 px-6 py-7 transition-colors hover:bg-white/[0.03] md:flex-row md:items-baseline md:gap-10"
                  >
                    <div className="md:w-32 flex-shrink-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">{post.date}</p>
                    </div>

                    <div className="flex-1 space-y-2">
                      <div className="text-xs font-bold uppercase tracking-widest text-[#fb923c]">
                        {post.category}
                      </div>
                      <h4 className="font-display text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-[#fb923c]">
                        {post.title}
                      </h4>
                      <p className="text-sm md:text-base text-zinc-400 leading-relaxed">
                        {post.desc}
                      </p>
                    </div>

                    <div className="flex md:w-20 flex-shrink-0 md:justify-end">
                      <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white transition-all group-hover:border-[#ea580c] group-hover:bg-[#ea580c] group-hover:text-white">
                        <FaArrowRight className="-rotate-45 transition-transform group-hover:rotate-0 text-xs" />
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
