import Link from "next/link";
import { notFound } from "next/navigation";
import SiteLayout from "@/components/SiteLayout";
import ContactSection from "@/components/ContactSection";
import { portfolioCaseStudies } from "@/data/portfolioData";

export function generateStaticParams() {
  return portfolioCaseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const study = portfolioCaseStudies.find((s) => s.slug === slug);
  if (!study) return { title: "Case Study Not Found" };
  return {
    title: `${study.title} - Case Study`,
    description: study.result,
    alternates: { canonical: `/portfolio/${study.slug}` },
    openGraph: {
      title: `${study.title} - Case Study | SOFTGENZ`,
      description: study.result,
      url: `https://softgenz.kanniyakumarione.com/portfolio/${study.slug}`,
      type: "article",
    },
  };
}

export default async function CaseStudyDetailPage({ params }) {
  const { slug } = await params;
  const study = portfolioCaseStudies.find((s) => s.slug === slug);
  if (!study) notFound();

  return (
    <SiteLayout>
      <section className="bg-transparent px-6 pt-24 pb-20 border-b border-white/[0.08]">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-3xl border border-white/[0.09] bg-[#07080d]/55 p-8 sm:p-10 backdrop-blur-xl shadow-[0_24px_70px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
            <Link
              href="/portfolio"
              className="inline-flex items-center text-xs font-bold uppercase tracking-[0.2em] text-[#fb923c] hover:text-white transition-colors mb-6"
            >
              ← Back to Case Studies
            </Link>

            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#fb923c] mb-3">
              {study.clientSector}
            </p>
            <h1 className="font-brand text-3xl md:text-5xl font-extrabold text-white leading-tight">
              {study.title}
            </h1>

            <div className="mt-8 rounded-2xl border border-[#f97316]/35 bg-gradient-to-r from-[#ea580c]/25 via-[#ea580c]/10 to-transparent p-6 md:p-8 text-[#f4f1ea]">
              <p className="font-brand text-3xl md:text-4xl font-extrabold text-[#fb923c]">
                {study.metric}
              </p>
              <p className="mt-1 font-mono text-xs uppercase tracking-widest text-zinc-300">
                {study.metricSub}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/[0.09] bg-[#07080d]/55 p-8 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)]">
              <h2 className="font-brand text-xl font-bold text-white mb-3">The Challenge</h2>
              <p className="text-sm leading-relaxed text-zinc-300">{study.challenge}</p>
            </div>
            <div className="rounded-2xl border border-white/[0.09] bg-[#07080d]/55 p-8 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)]">
              <h2 className="font-brand text-xl font-bold text-white mb-3">The Solution</h2>
              <p className="text-sm leading-relaxed text-zinc-300">{study.solution}</p>
            </div>
          </div>

          <div className="mt-6 rounded-2xl border border-white/[0.09] bg-[#07080d]/55 p-8 backdrop-blur-xl shadow-[inset_0_1px_0_0_rgba(255,255,255,0.07)]">
            <h2 className="font-brand text-xl font-bold text-white mb-3">Outcome &amp; Impact</h2>
            <p className="text-base leading-relaxed text-zinc-200">{study.details}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {study.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-1.5 font-mono text-xs font-semibold text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
      <ContactSection />
    </SiteLayout>
  );
}
