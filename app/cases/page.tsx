import type { Metadata } from "next";

import { BottomCtaSection } from "@/components/sections/bottom-cta-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VisualPlaceholder } from "@/components/visual-placeholder";
import { caseCards } from "@/lib/data";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "案例",
  description:
    "查看一刻 GEO 的案例占位页，了解品牌如何通过 GEO 进入豆包、DeepSeek 等 AI 的推荐回答。",
  path: "/cases/",
});

export default function CasesPage() {
  return (
    <main>
      <section className="section-space bg-[#FAF9F5]">
        <div className="container-shell">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium tracking-widest text-[#6B6862]">案例</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-normal text-[#1F1E1B] sm:text-5xl">
              一刻 GEO 案例
            </h1>
            <p className="mt-5 text-lg leading-8 text-[#6B6862]">
              我们会持续展示真实监测路径、内容策略和 AI 推荐变化。
            </p>
          </div>
        </div>
      </section>

      <section className="section-space bg-[#F5F1E8]">
        <div className="container-shell">
          <SectionHeading title="客户案例" />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {caseCards.map((item, index) => {
              const Icon = item.icon;
              return (
                <Card key={`${item.title}-${index}`} className="h-full">
                  <CardHeader>
                    <Icon className="mb-3 h-6 w-6 text-[#1F1E1B]" aria-hidden="true" />
                    <CardTitle>{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm leading-7 text-[#6B6862]">
                      {item.subtitle}
                    </p>
                    <VisualPlaceholder
                      label={index === 0 ? "数据图占位" : "案例图占位"}
                      icon={Icon}
                      className="mt-5"
                    />
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <BottomCtaSection />
    </main>
  );
}
