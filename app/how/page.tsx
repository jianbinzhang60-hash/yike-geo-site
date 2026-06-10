import type { Metadata } from "next";

import { BottomCtaSection } from "@/components/sections/bottom-cta-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VisualPlaceholder } from "@/components/visual-placeholder";
import { howSteps } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "工作原理",
  description:
    "3 分钟看懂一刻 GEO 如何通过监测、诊断、生成、发布和追踪，帮助品牌进入 AI 回答。",
  path: "/how/",
});

export default function HowPage() {
  return (
    <main>
      <section className="section-space bg-[#FAF9F5]">
        <div className="container-shell">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium tracking-widest text-[#6B6862]">工作原理</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-normal text-[#1F1E1B] sm:text-5xl">
              3 分钟看懂一刻 GEO 怎么帮你
            </h1>
            <p className="mt-5 text-lg leading-8 text-[#6B6862]">
              一刻 GEO 把 AI 推荐优化拆成 5 个清晰步骤。你不需要技术团队，也能当天开始监测品牌是否被 AI 提到。
            </p>
          </div>
        </div>
      </section>

      <section className="section-space bg-[#F5F1E8]">
        <div className="container-shell">
          <SectionHeading
            title="从监测到追踪，每一步都有明确动作"
            description="一刻 GEO 每天记录 AI 回答，每周把变化整理成报告。"
          />
          <div className="mt-10 grid gap-6">
            {howSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.title}
                  className="grid gap-6 rounded-2xl border border-[#E8E3D6] bg-white p-8 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:shadow-cardHover md:grid-cols-[1.1fr_1fr] md:items-center"
                >
                  <div>
                    <Icon className="mb-4 h-6 w-6 text-[#1F1E1B]" aria-hidden="true" />
                    <p className="text-sm font-medium text-[#C15F3C]">
                      0{index + 1}
                    </p>
                    <h2 className="mt-2 text-2xl font-bold text-[#1F1E1B]">
                      {step.title}
                    </h2>
                    <p className="mt-4 text-base leading-8 text-[#6B6862]">
                      {step.text}
                    </p>
                  </div>
                  <VisualPlaceholder
                    label={`${step.title}占位图`}
                    icon={Icon}
                    className="min-h-[220px]"
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-space bg-[#FAF9F5]">
        <div className="container-shell">
          <SectionHeading
            title="演示视频位"
            description="这里预留 3 分钟演示视频，后续可以替换成真实 iframe。"
          />
          <Card className="mx-auto mt-10 max-w-4xl overflow-hidden">
            <CardHeader>
              <CardTitle>一刻 GEO 演示视频</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative aspect-video">
                <iframe
                  title="一刻 GEO 演示视频占位"
                  className="absolute inset-0 h-full w-full opacity-0"
                  src="about:blank"
                />
                <VisualPlaceholder
                  label="一刻 GEO 演示视频占位"
                  className="h-full min-h-0"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <BottomCtaSection />
    </main>
  );
}
