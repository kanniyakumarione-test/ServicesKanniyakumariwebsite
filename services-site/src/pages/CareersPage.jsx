"use client";
import Link from "next/link";
import { motion } from "framer-motion";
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
    desc: "Work directly with Next.js, React 19, Three.js/WebGL, cloud infrastructure, and production AI workflows.",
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
        title="Build the Future of"
        highlight="Digital Systems at SOFTGENZ"
        description="Join an engineering-driven software and technology company building platforms, AI automation, and digital infrastructure for organizations worldwide."
      />

      <section className="relative py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-6 md:grid-cols-3 mb-20">
            {culture.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="rounded-3xl border border-white/10 bg-[#0a0a0a]/80 p-8"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-xl text-amber-400">
                  {item.icon}
                </div>
                <h2 className="font-display text-xl font-bold text-white mb-2">{item.title}</h2>
                <p className="text-sm font-light leading-relaxed text-gray-400">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="mb-10">
            <p className="font-display text-xs font-bold uppercase tracking-[0.35em] text-amber-500 mb-3">
              Open Positions
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
              Current Opportunities
            </h2>
          </div>

          <div className="grid gap-6">
            {openings.map((role) => (
              <div
                key={role.title}
                className="flex flex-col md:flex-row md:items-center justify-between gap-6 rounded-3xl border border-white/10 bg-[#0a0a0a]/80 p-8 hover:border-amber-500/35 transition-colors"
              >
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-2">
                    {role.department} · {role.type}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-white mb-2">{role.title}</h3>
                  <p className="text-sm font-light text-gray-400 mb-4">{role.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {role.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-gray-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href="mailto:softgenzservices@gmail.com?subject=Application%20for%20Role"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-xs font-bold uppercase tracking-widest text-black hover:bg-amber-400 transition-colors shrink-0"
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

