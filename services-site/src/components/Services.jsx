"use client";
import { useState } from 'react';
import Link from 'next/link';
import { motion } from "framer-motion"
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
  FaDatabase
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
    ],
  },
  {
    title: "Creative and Content",
    summary: "Strengthen your brand presentation with better visual assets.",
    services: [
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
  const [selectedServiceIndex, setSelectedServiceIndex] = useState(0);

  const allServices = serviceGroups.flatMap(g => g.services);
  const selectedService = allServices[selectedServiceIndex];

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
          <div className="w-full grid gap-8 lg:grid-cols-[0.42fr_0.58fr]">
            <div className="flex flex-col gap-2">
              {allServices.map((service, idx) => {
                const isActive = idx === selectedServiceIndex;
                return (
                  <button
                    key={service.title}
                    type="button"
                    onClick={() => setSelectedServiceIndex(idx)}
                    className={`flex items-center justify-between gap-3.5 rounded-xl border px-5 py-4 text-left backdrop-blur-sm transition-all ${
                      isActive
                        ? "border-[#f97316]/60 bg-gradient-to-r from-[#ea580c]/20 via-[#07080d]/70 to-[#07080d]/60 text-white font-bold shadow-[inset_0_1px_0_0_rgba(255,255,255,0.08)]"
                        : "border-white/[0.08] bg-[#07080d]/45 text-zinc-300 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={`text-base ${isActive ? "text-[#fb923c]" : "text-zinc-400"}`}>
                        {service.icon}
                      </span>
                      <span className="font-display text-sm font-bold">{service.title}</span>
                    </span>
                    <span className="font-editorial italic text-sm opacity-60">0{idx + 1}</span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-white/[0.09] bg-[#07080d]/55 p-8 md:p-10 backdrop-blur-sm flex flex-col shadow-[0_24px_70px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#f97316]/30 bg-[#ea580c]/15 text-xl text-[#fb923c]">
                {selectedService.icon}
              </div>

              <h4 className="mb-3 font-display text-2xl md:text-3xl font-bold text-white">{selectedService.title}</h4>
              <p className="mb-8 text-base text-zinc-300 leading-relaxed">{selectedService.desc}</p>

              <div className="mb-8">
                <h5 className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#fb923c] mb-4">Key Capabilities</h5>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {selectedService.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-white bg-white/[0.03] p-3.5 rounded-xl border border-white/[0.08]">
                      <FaCheckCircle className="text-[#fb923c] mt-0.5 shrink-0 text-sm" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={selectedService.href}
                className="mt-auto inline-flex self-start items-center gap-2 rounded-full bg-[#ea580c] px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-[0_0_24px_rgba(234,88,12,0.35)] transition-colors hover:bg-[#f97316]"
              >
                Explore Service <span>&rarr;</span>
              </Link>
            </div>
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
