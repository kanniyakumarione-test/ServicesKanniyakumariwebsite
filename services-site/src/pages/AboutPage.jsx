"use client";
import Link from "next/link";
import SiteLayout from "../components/SiteLayout";
import PageHero from "../components/PageHero";
import MetricsStrip from "../components/MetricsStrip";
import WorkflowShowcase from "../components/WorkflowShowcase";
import ClientTrustStrip from "../components/ClientTrustStrip";
import ContactSection from "../components/ContactSection";
import Reveal from "../components/Reveal";
import { FaGlobeAmericas, FaLaptopCode, FaHandshake } from "react-icons/fa";

export default function AboutPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="About SOFTGENZ"
        title="We Build High-Performance"
        highlight="Digital Systems"
        description="SOFTGENZ is a software and technology company delivering fast, reliable websites, custom software, AI automation, and digital growth systems to organizations worldwide."
      />

      <MetricsStrip />

      <Reveal>
      <section className="bg-transparent py-20 border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 overflow-hidden rounded-3xl border border-white/[0.09] bg-[#07080d]/55 shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
            <div className="relative aspect-[21/8] w-full overflow-hidden">
              <img
                src="/images/site/about-studio.jpg"
                alt="SOFTGENZ software engineering studio workspace"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080d]/80 via-transparent to-transparent" />
            </div>
          </div>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="rounded-3xl border border-white/[0.09] bg-[#07080d]/55 p-8 sm:p-10 backdrop-blur-sm shadow-[0_24px_70px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
              <h2 className="font-brand text-3xl md:text-5xl font-extrabold tracking-tight text-white">
                Global Ambition,{" "}
                <span className="font-editorial font-normal italic text-[#f97316]">
                  Rooted in Engineering.
                </span>
              </h2>
              <p className="mt-6 text-base md:text-lg text-zinc-300 leading-relaxed">
                We started with a simple belief: growing businesses shouldn&apos;t have to hire three different companies to get a website, custom software, and marketing setup. They need one reliable partner who understands how it all connects.
              </p>
              <p className="mt-4 text-base md:text-lg text-zinc-300 leading-relaxed">
                Operating out of Nagercoil, Tamil Nadu, we leverage modern technology stacks to build digital solutions that rival top-tier tech companies while remaining practical and ROI-focused.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {[
                { icon: <FaGlobeAmericas />, title: "Worldwide Clients", desc: "Serving organizations across multiple continents." },
                { icon: <FaLaptopCode />, title: "Modern Stacks", desc: "Next.js, React, AI pipelines, and resilient cloud infrastructure." },
                { icon: <FaHandshake />, title: "Partner Approach", desc: "We don't just ship code - we advise, optimize, and support long-term." },
              ].map((item, index) => (
                <div key={item.title} className={`rounded-2xl border border-white/[0.09] bg-[#07080d]/55 p-6 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] hover:border-[#f97316]/45 transition-colors ${index === 2 ? "sm:col-span-2" : ""}`}>
                  <div className="mb-4 text-2xl text-[#fb923c]">{item.icon}</div>
                  <h3 className="mb-2 font-brand text-lg font-bold uppercase tracking-wider text-white">{item.title}</h3>
                  <p className="text-sm text-zinc-300">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      </Reveal>

      <Reveal><ClientTrustStrip /></Reveal>
      <Reveal><WorkflowShowcase /></Reveal>

      <Reveal>
      <section className="bg-transparent py-20 border-b border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center max-w-3xl mx-auto mb-12 rounded-3xl border border-white/[0.08] bg-[#07080d]/55 p-8 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)]">
            <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[#fb923c] mb-3">
              Organization
            </p>
            <h2 className="font-brand text-3xl md:text-5xl font-extrabold text-white">
              Core Engineering &amp;{" "}
              <span className="font-editorial font-normal italic text-[#f97316]">Delivery Teams</span>
            </h2>
            <p className="mt-4 text-sm md:text-base text-zinc-300">
              Every engagement is backed by specialized teams across software architecture, AI automation, and growth engineering.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                role: "Platform & Web Engineering",
                lead: "Solutions Architecture",
                desc: "Next.js, React, cloud APIs, database design, and high-availability production deployments.",
              },
              {
                role: "AI & Workflow Automation",
                lead: "Applied AI Systems",
                desc: "Custom chatbots, CRM/WhatsApp routing, automated reporting, and intelligent operations tooling.",
              },
              {
                role: "Growth & Search Engineering",
                lead: "Performance & SEO",
                desc: "Technical SEO, Google Business optimization, conversion tracking, and paid acquisition systems.",
              },
            ].map((team) => (
              <div
                key={team.role}
                className="rounded-2xl border border-white/[0.09] bg-[#07080d]/55 p-8 backdrop-blur-sm shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)] hover:border-[#f97316]/45 transition-colors"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-[#fb923c] mb-2">
                  {team.lead}
                </p>
                <h3 className="font-brand text-xl font-bold text-white mb-3">{team.role}</h3>
                <p className="text-sm leading-relaxed text-zinc-300">{team.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      </Reveal>

      <Reveal>
      <section className="bg-transparent text-[#f4f1ea] py-20 border-b border-white/[0.08]">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="rounded-3xl border border-white/[0.09] bg-[#07080d]/55 p-10 md:p-14 backdrop-blur-sm shadow-[0_24px_70px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
            <h2 className="font-brand text-3xl font-extrabold tracking-tight md:text-5xl text-white">
              Ready to Upgrade Your{" "}
              <span className="font-editorial font-normal italic text-[#f97316]">Digital Presence?</span>
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-zinc-300 text-base">
              Whether you need a brand new website, a custom internal tool, or a team to manage your growth systems, we have the expertise to deliver.
            </p>
            <Link
              href="/contact"
              className="mt-8 inline-flex rounded-full bg-[#ea580c] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-[0_0_24px_rgba(234,88,12,0.35)] transition-colors hover:bg-[#f97316]"
            >
              Discuss Your Project
            </Link>
          </div>
        </div>
      </section>
      </Reveal>

      <Reveal><ContactSection /></Reveal>
    </SiteLayout>
  );
}
