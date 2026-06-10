import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { BottomCtaSection } from "@/components/sections/bottom-cta-section";
import { getAllPosts, getBlogSlugs, getPostBySlug, markdownToHtml } from "@/lib/blog";
import { JsonLd } from "@/lib/json-ld";
import { absoluteUrl, createMetadata } from "@/lib/seo";

type BlogDetailPageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({
  params,
}: BlogDetailPageProps): Metadata {
  const post = getPostBySlug(params.slug);

  return createMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}/`,
  });
}

export default async function BlogDetailPage({
  params,
}: BlogDetailPageProps) {
  const slugs = getBlogSlugs();
  if (!slugs.includes(params.slug)) {
    notFound();
  }

  const post = getPostBySlug(params.slug);
  const htmlContent = await markdownToHtml(post.content);
  const relatedPosts = getAllPosts()
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: {
      "@type": "Organization",
      name: post.author,
    },
    datePublished: post.date,
    mainEntityOfPage: absoluteUrl(`/blog/${post.slug}/`),
  };

  return (
    <main>
      <JsonLd data={articleSchema} />
      <article className="section-space bg-[#FAF9F5]">
        <div className="container-shell">
          <div className="mx-auto max-w-3xl">
            <Link
              href="/blog/"
              className="text-sm font-medium text-[#C15F3C] hover:text-[#A84D2E]"
            >
              返回博客
            </Link>
            <p className="mt-6 text-sm font-medium tracking-widest text-[#6B6862]">
              {post.tag}
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-normal text-[#1F1E1B] sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 text-sm text-[#6B6862]">
              {post.author} · {post.date}
            </p>
            <div
              className="mt-10 text-base leading-8 text-[#6B6862] [&_h2]:mb-4 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-[#1F1E1B] [&_p]:mb-5"
              dangerouslySetInnerHTML={{ __html: htmlContent }}
            />
          </div>
        </div>
      </article>

      <section className="section-space bg-[#F5F1E8]">
        <div className="container-shell">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold text-[#1F1E1B]">相关推荐</h2>
            <div className="mt-5 grid gap-4">
              {relatedPosts.map((item) => (
                <Link
                  key={item.slug}
                  href={`/blog/${item.slug}/`}
                  className="rounded-2xl border border-[#E8E3D6] bg-white p-6 text-[#1F1E1B] shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-cardHover"
                >
                  <span className="text-sm font-medium text-[#C15F3C]">
                    {item.tag}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#6B6862]">
                    {item.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <BottomCtaSection />
    </main>
  );
}
