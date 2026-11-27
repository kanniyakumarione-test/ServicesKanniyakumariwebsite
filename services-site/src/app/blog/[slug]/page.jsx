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
      <article className="relative px-6 pt-36 pb-20 lg:pt-44 bg-[#050505]">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/blog"
            className="inline-flex items-center text-xs font-bold uppercase tracking-[0.25em] text-amber-500 hover:text-amber-400 transition-colors mb-8"
          >
            ← Back to Insights
          </Link>

          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-widest text-gray-400 mb-4">
            <span className="text-amber-400 font-semibold">{post.category}</span>
            <span>•</span>
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="font-display text-3xl md:text-5xl font-bold leading-tight text-white">
            {post.title}
          </h1>
          <p className="mt-6 text-lg font-light leading-relaxed text-gray-300">
            {post.desc}
          </p>
          <p className="mt-4 text-xs font-medium uppercase tracking-widest text-gray-500">
            By {post.author}
          </p>

          <div className="mt-12 space-y-10 border-t border-white/10 pt-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-bold text-white mb-3">
                  {section.heading}
                </h2>
                <p className="text-base font-light leading-relaxed text-gray-300">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </article>
      <ContactSection />
    </SiteLayout>
  );
}

