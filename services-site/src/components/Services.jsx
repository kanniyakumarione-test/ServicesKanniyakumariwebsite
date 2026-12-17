"use client";
import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from "framer-motion"
import {
  FaLaptopCode,
  FaServer,
  FaRobot,
  FaCog,
  FaGoogle,
  FaBullhorn,
  FaCamera,
  FaPalette,
  FaPhotoVideo,
  FaImage,
  FaCheckCircle,
  FaUniversalAccess,
  FaFileAlt,
  FaDatabase,
  FaMobileAlt,
  FaCloud,
  FaPlug,
  FaSearch,
  FaRocket,
  FaLayerGroup
} from "react-icons/fa"

const serviceGroups = [
  {
    title: "Web and Systems",
    summary: "Build the core digital systems your business runs on.",
    services: [
      {
        icon: <FaLaptopCode />,
        title: "Website Development",
        href: "/website-developer-in-nagercoil",
        desc: "Modern responsive websites designed to help businesses attract more customers online.",
        features: [
          "SEO optimized structure",
          "Ultra fast performance",
          "Mobile-first responsive design",
          "Contact forms and lead capture",
        ],
      },
      {
        icon: <FaServer />,
        title: "Custom Software, CRM & ERP",
        href: "/software-services",
        desc: "Custom business systems including billing & GST software, CRM, ERP, POS, inventory, and HR/payroll platforms.",
        features: [
          "Billing, GST invoicing & POS",
          "CRM & lead pipelines",
          "ERP & inventory management",
          "HR, payroll & attendance",
        ],
      },
      {
        icon: <FaRobot />,
        title: "AI Services",
        href: "/ai-services",
        desc: "Practical AI solutions that improve workflows, communication, and business efficiency.",
        features: [
          "AI chatbots",
          "Content workflows",
          "Business task support",
          "API integrations",
        ],
      },
      {
        icon: <FaCog />,
        title: "Automation Systems",
        href: "/automation-services",
        desc: "Workflow automation that reduces manual work and improves follow-up speed.",
        features: [
          "Lead automation workflows",
          "WhatsApp and form integrations",
          "Task triggers",
          "Connected business systems",
        ],
      },
      {
        icon: <FaMobileAlt />,
        title: "Mobile App Development",
        href: "/mobile-app-development",
        desc: "Android, iOS, and cross-platform mobile applications engineered with React Native and Flutter.",
        features: [
          "React Native & Flutter builds",
          "Play Store & App Store release",
          "Push notifications & OTP",
          "Offline sync & payments",
        ],
      },
      {
        icon: <FaRocket />,
        title: "SaaS & MVP Engineering",
        href: "/saas-mvp-development",
        desc: "Multi-tenant SaaS platforms and rapid startup MVPs with subscription billing and role controls.",
        features: [
          "Multi-tenant cloud architecture",
          "Stripe & Razorpay billing",
          "Team auth & RBAC controls",
          "Analytics & admin consoles",
        ],
      },
      {
        icon: <FaPlug />,
        title: "API & System Integrations",
        href: "/api-integration-services",
        desc: "Custom REST/GraphQL APIs and real-time webhook bridges connecting CRM, ERP, WhatsApp, and payments.",
        features: [
          "REST & GraphQL APIs",
          "WhatsApp Cloud API triggers",
          "Payment & invoice webhooks",
          "CRM & Tally/Sheets sync",
        ],
      },
      {
        icon: <FaCloud />,
        title: "Cloud, DevOps & SLA",
        href: "/cloud-devops-maintenance",
        desc: "Managed AWS/Vercel cloud infrastructure, automated backups, uptime monitoring, and monthly AMC support.",
        features: [
          "Zero-downtime CI/CD deploys",
          "Automated daily backups",
          "99.9% uptime monitoring",
          "Priority monthly retainers",
        ],
      },
    ],
  },
  {
    title: "Growth and Visibility",
    summary: "Get discovered more easily and turn attention into enquiries.",
    services: [
      {
        icon: <FaGoogle />,
        title: "Google Business Optimization",
        href: "/google-business",
        desc: "Improve visibility on Google Maps and attract more local customers.",
        features: [
          "Profile setup",
          "SEO optimization",
          "Review management",
          "Local ranking improvement",
        ],
      },
      {
        icon: <FaBullhorn />,
        title: "Google Ads and Meta Ads",
        href: "/google-ads-services",
        desc: "Paid ad campaigns that help local businesses reach ready-to-buy customers faster.",
        features: [
          "Google Search Ads",
          "Meta Ads campaign setup",
          "Lead generation campaigns",
          "Ad creative and optimization",
        ],
      },
      {
        icon: <FaSearch />,
        title: "Technical & Local SEO",
        href: "/seo-services",
        desc: "Rank higher on Google with Core Web Vitals tuning, Schema.org markup, and local search capture.",
        features: [
          "Technical SEO audits",
          "Schema.org structured data",
          "Regional & city SEO pages",
          "Search Console tracking",
        ],
      },
    ],
  },
  {
    title: "Creative and Content",
    summary: "Strengthen your brand presentation with better visual assets.",
    services: [
      {
        icon: <FaLayerGroup />,
        title: "UI/UX & Figma Systems",
        href: "/ui-ux-design-services",
        desc: "Interactive Figma prototypes, SaaS interfaces, and scalable design systems engineered for conversion.",
        features: [
          "Interactive Figma prototypes",
          "SaaS & mobile app UI",
          "Reusable design tokens",
          "UX conversion audits",
        ],
      },
      {
        icon: <FaPalette />,
        title: "Logo Design",
        href: "/logo-design-services",
        desc: "Brand identity and logo design for businesses that need a more professional and memorable presence.",
        features: [
          "Logo concepts",
          "Brand direction",
          "Profile visuals",
          "Identity assets",
        ],
      },
      {
        icon: <FaPhotoVideo />,
        title: "Video Editing",
        href: "/video-editing-services",
        desc: "Video editing for promotions, reels, ads, explainers, and social media content.",
        features: [
          "Promo edits",
          "Reels editing",
          "Ad creatives",
          "Social video content",
        ],
      },
      {
        icon: <FaImage />,
        title: "Photo Editing",
        href: "/photo-editing-services",
        desc: "Photo editing for products, branding visuals, campaigns, menus, and social media content.",
        features: [
          "Retouching",
          "Product edits",
          "Campaign visuals",
          "Social-ready images",
        ],
      },
      {
        icon: <FaCamera />,
        title: "Photoshoot Support",
        href: "/photoshoot-services",
        desc: "Photoshoot planning and content support for branding, products, promotions, and campaigns.",
        features: [
          "Brand shoots",
          "Product shoots",
          "Promo visuals",
          "Campaign content",
        ],
      },
    ],
  },
  {
    title: "Data and Accessibility",
    summary: "Ensure your data is labeled and your platforms are usable by everyone.",
    services: [
      {
        icon: <FaDatabase />,
        title: "Data Annotation",
        href: "/data-annotation-services",
        desc: "High-quality, accurate data labeling and annotation for AI, machine learning and research.",
        features: [
          "Image and video bounding",
          "Audio transcription",
          "Text categorization",
          "Custom NLP datasets",
        ],
      },
      {
        icon: <FaFileAlt />,
        title: "Alt Text Writing",
        href: "/alt-text-writing-services",
        desc: "Accurate, descriptive alternative text for images to improve SEO and assist screen readers.",
        features: [
          "E-commerce product descriptions",
          "Educational diagrams",
          "SEO keyword integration",
          "WCAG compliance",
        ],
      },
      {
        icon: <FaUniversalAccess />,
        title: "Accessibility Services",
        href: "/accessibility-services",
        desc: "Audits and remediation to ensure your digital properties are completely accessible to all users.",
        features: [
          "WCAG 2.1 audits",
          "Screen reader testing",
          "Keyboard navigation",
          "Remediation support",
        ],
      },
    ],
  },
]

export default function Services({ variant = "full", hideHeader = false }) {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const GROUP_META = [
    { timeline: "7-21 Days", ownership: "100% Source & IP" },
    { timeline: "5-10 Days Setup", ownership: "Direct Ad & Map Accounts" },
    { timeline: "3-7 Days", ownership: "Full Editable Source Files" },
    { timeline: "5-14 Days", ownership: "Clean Exported Datasets" },
  ];

  const allServices = serviceGroups.flatMap((g, groupIdx) =>
    g.services.map((s, sIdx) => ({
      ...s,
      groupTitle: g.title,
      groupIdx,
      globalIdx: sIdx,
      meta: GROUP_META[groupIdx] || GROUP_META[0],
    }))
  );

  const visibleServices =
    selectedCategory === "all"
      ? allServices
      : allServices.filter((s) => s.groupTitle === selectedCategory);

  const compactGroups = serviceGroups.map((group) => ({
    ...group,
    items: group.services.slice(0, 4).map((service) => ({
      label: service.title,
      href: service.href,
    })),
  }))

  return (
    <section id="services" aria-labelledby="services-heading" className="bg-transparent py-20 border-b border-white/10">
      <div className="mx-auto max-w-7xl px-6">
        {!hideHeader && (
          <div className="mb-10 rounded-2xl border border-white/[0.08] bg-[#07080d]/55 p-6 sm:p-8 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#fb923c] mb-3">03 · Capabilities</p>
              <h2 id="services-heading" className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white">
                Digital Solutions for{" "}
                <span className="font-editorial font-normal italic text-[#fb923c]">
                  Modern Organizations.
                </span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-zinc-300">
              Websites, custom software, AI automation, SEO, paid ads, and creative content engineered for measurable growth.
            </p>
          </div>
        )}

        {variant === "compact" ? (
          <div className="grid gap-6 md:grid-cols-2">
            {compactGroups.map((group, index) => {
              const cardImages = [
                "/images/site/services-web.jpg",
                "/images/site/services-growth.jpg",
                "/images/site/services-creative.jpg",
                "/images/site/services-ai.jpg",
              ];
              return (
              <div
                key={group.title}
                className="group relative overflow-hidden flex flex-col h-full rounded-2xl border border-white/[0.09] bg-[#07080d]/50 backdrop-blur-sm shadow-[0_20px_60px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.07)] transition-all hover:border-[#f97316]/45"
              >
                <div className="relative aspect-[16/8] w-full overflow-hidden border-b border-white/[0.08] bg-[#0a0c12]">
                  <img
                    src={cardImages[index % cardImages.length]}
                    alt={group.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080d] via-transparent to-transparent" />
                </div>
                <div className="flex flex-1 flex-col p-8">
                <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#ea580c]/[0.08] blur-2xl transition-opacity group-hover:bg-[#ea580c]/[0.16]" />
                <div className="relative z-10 flex items-center justify-between mb-3">
                  <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#fb923c]">
                    0{index + 1} · {group.title}
                  </p>
                  <span className="font-editorial italic text-lg text-white/25 group-hover:text-[#f97316] transition-colors">
                    0{index + 1}
                  </span>
                </div>
                <p className="relative z-10 text-sm md:text-base text-zinc-300 leading-relaxed">
                  {group.summary}
                </p>

                <div className="relative z-10 mt-6 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-xs font-semibold text-zinc-200 transition-all hover:border-[#ea580c] hover:bg-[#ea580c] hover:text-white"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>

                <Link
                  href="/services"
                  className="relative z-10 mt-auto pt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white underline decoration-[#ea580c] underline-offset-4 hover:text-[#fb923c]"
                >
                  View Full Capabilities <span>&rarr;</span>
                </Link>
                </div>
              </div>
              );
            })}
          </div>
        ) : (
          <div className="w-full space-y-8">
            {/* Category Filter Rail */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#07080d]/55 p-3 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)]">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedCategory("all")}
                  className={`rounded-xl px-4 py-2 font-brand text-[11px] font-bold uppercase tracking-wider transition-all ${
                    selectedCategory === "all"
                      ? "bg-gradient-to-r from-[#ea580c] to-[#c2410c] text-white shadow-[0_0_20px_rgba(234,88,12,0.35)]"
                      : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  All ({allServices.length})
                </button>
                {serviceGroups.map((group, gIdx) => {
                  const active = selectedCategory === group.title;
                  return (
                    <button
                      key={group.title}
                      type="button"
                      onClick={() => setSelectedCategory(group.title)}
                      className={`rounded-xl px-4 py-2 font-brand text-[11px] font-bold uppercase tracking-wider transition-all ${
                        active
                          ? "bg-gradient-to-r from-[#ea580c] to-[#c2410c] text-white shadow-[0_0_20px_rgba(234,88,12,0.35)]"
                          : "text-zinc-400 hover:bg-white/[0.04] hover:text-white"
                      }`}
                    >
                      <span className={`mr-1.5 font-editorial italic ${active ? "text-white/85" : "text-[#fb923c]"}`}>
                        0{gIdx + 1}
                      </span>
                      {group.title}
                    </button>
                  );
                })}
              </div>

              <span className="hidden sm:inline-block px-3 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                Showing {visibleServices.length} Capabilities
              </span>
            </div>

            {/* Architectural Smoked-Glass Capability Grid */}
            <motion.div
              layout
              className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {visibleServices.map((service, idx) => (
                  <motion.article
                    key={service.title}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.22 }}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#07080d]/55 p-7 backdrop-blur-sm shadow-[0_20px_60px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-[#f97316]/55"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#f97316] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#f97316]/30 bg-[#ea580c]/15 text-base text-[#fb923c] group-hover:bg-[#ea580c] group-hover:text-white transition-colors">
                            {service.icon}
                          </span>
                          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                            {service.groupTitle}
                          </span>
                        </div>
                        <span className="font-editorial italic text-base text-[#fb923c]">
                          {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                        </span>
                      </div>

                      <h4 className="font-brand text-xl font-extrabold text-white group-hover:text-[#fb923c] transition-colors">
                        {service.title}
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                        {service.desc}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-white/[0.07] pt-4">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-xs text-zinc-200">
                            <FaCheckCircle className="text-[#fb923c] shrink-0 text-[11px]" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
                      <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[10px] text-zinc-400">
                        {service.meta.timeline}
                      </span>
                      <Link
                        href={service.href}
                        className="inline-flex items-center gap-1.5 font-brand text-[11px] font-bold uppercase tracking-wider text-[#fb923c] hover:text-white transition-colors"
                      >
                        Explore <span>&rarr;</span>
                      </Link>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        )}

        {variant === "full" && (
          <div className="mt-20">
            <div className="mb-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#fb923c] mb-3">Execution</p>
              <h3 className="font-display text-3xl md:text-5xl font-bold text-white">
                Delivery <span className="font-editorial font-normal italic text-[#fb923c]">Process</span>
              </h3>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[
                { num: "01", title: "Consultation", desc: "We understand your goals, audience, and technical requirements." },
                { num: "02", title: "Architecture", desc: "We shape the right website, software, automation, or growth plan." },
                { num: "03", title: "Execution", desc: "We build, automate, launch campaigns, and integrate systems." },
                { num: "04", title: "Scale & SLA", desc: "We refine performance with monitoring, reporting, and ongoing support." },
              ].map((step) => (
                <div
                  key={step.title}
                  className="rounded-2xl border border-white/[0.09] bg-[#07080d]/50 p-7 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] hover:border-[#ea580c]/60 transition-colors"
                >
                  <span className="font-editorial text-2xl italic text-[#fb923c]">{step.num}</span>
                  <h4 className="mt-3 mb-2 font-display text-xl font-bold text-white">{step.title}</h4>
                  <p className="text-sm leading-relaxed text-zinc-400">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
