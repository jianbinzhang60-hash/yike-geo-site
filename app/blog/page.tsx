import type { Metadata } from "next";
import Link from "next/link";
import { CalendarDays, Tag } from "lucide-react";

import { SectionHeading } from "@/components/sections/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getAllPosts } from "@/lib/blog";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "博客",
  description:
    "阅读一刻 GEO 博客，了解 GEO、AI 推荐机制、SEO 与 GEO 差异和中小企业预算策略。",
  path: "/blog/",
});

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main>
      <section className="section-space bg-[#FAF9F5]">
        <div className="container-shell">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium tracking-widest text-[#6B6862]">博客</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-normal text-[#1F1E1B] sm:text-5xl">
              一刻 GEO 博客
            </h1>
            <p className="mt-5 text-lg leading-8 text-[#6B6862]">
              用中小企业能执行的方式，理解 GEO、AI 推荐和内容增长。
            </p>
          </div>
        </div>
      </section>

      <section className="section-space bg-[#F5F1E8]">
        <div className="container-shell">
          <SectionHeading title="最新文章" />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}/`}>
                <Card className="h-full">
                  <CardHeader>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#6B6862]">
                      <span className="inline-flex items-center gap-1">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {post.date}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Tag className="h-3.5 w-3.5" />
                        {post.tag}
                      </span>
                    </div>
                    <CardTitle>{post.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-7 text-[#6B6862]">
                      {post.excerpt}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
