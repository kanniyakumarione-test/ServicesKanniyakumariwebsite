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
    title: `${study.title} — Case Study`,
    description: study.result,
    alternates: { canonical: `/portfolio/${study.slug}` },
    openGraph: {
      title: `${study.title} — Case Study | SOFTGENZ`,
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
      <section className="relative px-6 pt-36 pb-20 lg:pt-44 bg-[#050505]">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/portfolio"
            className="inline-flex items-center text-xs font-bold uppercase tracking-[0.25em] text-amber-500 hover:text-amber-400 transition-colors mb-8"
          >
            ← Back to Case Studies
          </Link>

          <p className="text-xs font-bold uppercase tracking-[0.25em] text-amber-400 mb-3">
            {study.clientSector}
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white leading-tight">
            {study.title}
          </h1>

          <div className="mt-8 rounded-3xl border border-amber-500/30 bg-amber-500/10 p-6 md:p-8">
            <p className="font-display text-3xl md:text-4xl font-bold text-amber-400">
              {study.metric}
            </p>
            <p className="mt-1 text-sm uppercase tracking-widest text-gray-300">
              {study.metricSub}
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-8">
              <h2 className="font-display text-xl font-bold text-white mb-3">The Challenge</h2>
              <p className="text-sm font-light leading-relaxed text-gray-300">{study.challenge}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.02] p-8">
              <h2 className="font-display text-xl font-bold text-white mb-3">The Solution</h2>
              <p className="text-sm font-light leading-relaxed text-gray-300">{study.solution}</p>
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.02] p-8">
            <h2 className="font-display text-xl font-bold text-white mb-3">Outcome &amp; Impact</h2>
            <p className="text-base font-light leading-relaxed text-gray-300">{study.details}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {study.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-black/50 px-4 py-1.5 text-xs font-medium text-amber-300"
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

