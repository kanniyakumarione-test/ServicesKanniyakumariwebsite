import Link from "next/link";
import { notFound } from "next/navigation";
import SiteLayout from "@/components/SiteLayout";
import ContactSection from "@/components/ContactSection";
import { dynamicBlogPosts } from "@/data/blogData";

export function generateStaticParams() {
  return dynamicBlogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = dynamicBlogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.desc,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: `${post.title} | SOFTGENZ`,
      description: post.desc,
      url: `https://softgenz.kanniyakumarione.com/blog/${post.slug}`,
      type: "article",
    },
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const post = dynamicBlogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <SiteLayout>
      <article className="bg-transparent px-6 pt-24 pb-20 border-b border-white/[0.08]">
        <div className="mx-auto max-w-3xl">
          <div className="rounded-3xl border border-white/[0.09] bg-[#07080d]/55 p-8 sm:p-10 backdrop-blur-xl shadow-[0_24px_70px_rgba(0,0,0,0.5),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
            <Link
              href="/blog"
              className="inline-flex items-center text-xs font-bold uppercase tracking-[0.2em] text-[#fb923c] hover:text-white transition-colors mb-8"
            >
              ← Back to Insights
            </Link>

            <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-widest text-zinc-400 mb-4">
              <span className="font-bold text-[#fb923c]">{post.category}</span>
              <span>•</span>
              <span>{post.date}</span>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>

            <h1 className="font-brand text-3xl md:text-5xl font-extrabold leading-tight text-white">
              {post.title}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-zinc-300">
              {post.desc}
            </p>
            <p className="mt-4 text-xs font-bold uppercase tracking-widest text-zinc-400">
              By {post.author}
            </p>

            <div className="mt-10 space-y-10 border-t border-white/[0.08] pt-10">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-brand text-2xl font-bold text-white mb-3">
                    {section.heading}
                  </h2>
                  <p className="text-base leading-relaxed text-zinc-200">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>
          </div>
        </div>
      </article>
      <ContactSection />
    </SiteLayout>
  );
}
