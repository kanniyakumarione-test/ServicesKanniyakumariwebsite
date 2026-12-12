"use client";
import Link from "next/link";
import SiteLayout from "../components/SiteLayout";
import PageHero from "../components/PageHero";
import ContactSection from "../components/ContactSection";
import { FaCode, FaRobot, FaCloud, FaArrowRight } from "react-icons/fa";

const openings = [
  {
    title: "Full-Stack Next.js Engineer",
    department: "Web & Platform Engineering",
    type: "Full-Time · Hybrid / Remote",
    desc: "Build high-performance Next.js App Router applications, REST/GraphQL APIs, and scalable client platforms.",
    skills: ["Next.js", "React", "TypeScript/JS", "PostgreSQL"],
  },
  {
    title: "AI & Automation Engineer",
    department: "Applied AI Systems",
    type: "Full-Time · Remote",
    desc: "Design LLM workflows, WhatsApp/CRM automations, and reliable agentic pipelines for enterprise operations.",
    skills: ["Python", "Node.js", "LLM APIs", "Webhooks"],
  },
  {
    title: "UI/UX & Brand Systems Designer",
    department: "Product Design",
    type: "Full-Time · Hybrid / Remote",
    desc: "Craft accessible, conversion-focused design systems and interactive web interfaces in Figma.",
    skills: ["Figma", "Design Systems", "Prototyping", "Accessibility"],
  },
];

const culture = [
  {
    icon: <FaCode />,
    title: "Engineering-First Culture",
    desc: "Clean architecture, code reviews, automated checks, and ownership from design to production.",
  },
  {
    icon: <FaRobot />,
    title: "Modern AI & Cloud Stack",
    desc: "Work directly with Next.js, React 19, cloud infrastructure, and production AI workflows.",
  },
  {
    icon: <FaCloud />,
    title: "Flexible Global Collaboration",
    desc: "Outcome-driven schedules with asynchronous documentation and direct impact on real client systems.",
  },
];

export default function CareersPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Careers at SOFTGENZ"
        title="Build the Future of"
        highlight="Digital Systems"
        description="Join an engineering-driven software and technology company building platforms, AI automation, and digital infrastructure for organizations worldwide."
      />

      <section className="bg-transparent py-20 border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 overflow-hidden rounded-3xl border border-white/[0.09] bg-[#07080d]/55 shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
            <div className="relative aspect-[21/8] w-full overflow-hidden">
              <img
                src="/images/site/about-studio.jpg"
                alt="SOFTGENZ engineering workspace"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080d]/80 via-transparent to-transparent" />
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-3 mb-20">
            {culture.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/[0.09] bg-[#07080d]/55 p-8 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)]"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#f97316]/30 bg-[#ea580c]/15 text-lg text-[#fb923c]">
                  {item.icon}
                </div>
                <h2 className="font-brand text-xl font-bold text-white mb-2">{item.title}</h2>
                <p className="text-sm leading-relaxed text-zinc-300">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="mb-8 rounded-2xl border border-white/[0.08] bg-[#07080d]/55 px-6 py-5 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)]">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#fb923c] mb-2">
              Open Positions
            </p>
            <h2 className="font-brand text-3xl md:text-4xl font-extrabold text-white">
              Current Opportunities
            </h2>
          </div>

          <div className="grid gap-5">
            {openings.map((role) => (
              <div
                key={role.title}
                className="flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-2xl border border-white/[0.09] bg-[#07080d]/55 p-8 backdrop-blur-sm shadow-[0_20px_60px_rgba(0,0,0,0.45),inset_0_1px_0_0_rgba(255,255,255,0.07)] hover:border-[#f97316]/50 transition-colors"
              >
                <div className="max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-widest text-[#fb923c] mb-2">
                    {role.department} · {role.type}
                  </p>
                  <h3 className="font-brand text-2xl font-bold text-white mb-2">{role.title}</h3>
                  <p className="text-sm text-zinc-300 mb-4">{role.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {role.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/[0.09] bg-white/[0.03] px-3.5 py-1 font-mono text-xs font-medium text-zinc-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href="mailto:softgenzservices@gmail.com?subject=Application%20for%20Role"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#ea580c] px-6 py-3.5 font-brand text-xs font-bold uppercase tracking-widest text-white shadow-[0_0_20px_rgba(234,88,12,0.3)] hover:bg-[#f97316] transition-colors shrink-0"
                >
                  Apply Now <FaArrowRight className="text-[10px]" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </SiteLayout>
  );
}
