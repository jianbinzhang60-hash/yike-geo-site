import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Users } from "lucide-react";

import { BottomCtaSection } from "@/components/sections/bottom-cta-section";
import { SectionHeading } from "@/components/sections/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "关于一刻互联",
  description:
    "一刻互联专注帮助中国中小企业在 AI 搜索时代被看见，一刻 GEO 是面向中小老板的 GEO 工具。",
  path: "/about/",
});

const contacts = [
  { label: "微信", value: "[微信占位]", icon: MessageCircle },
  { label: "邮箱", value: "[邮箱占位]", icon: Mail },
  { label: "地址", value: "[地址占位]", icon: MapPin },
];

export default function AboutPage() {
  return (
    <main>
      <section className="section-space bg-[#FAF9F5]">
        <div className="container-shell">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium tracking-widest text-[#6B6862]">关于</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-normal text-[#1F1E1B] sm:text-5xl">
              关于一刻互联
            </h1>
            <p className="mt-5 text-lg leading-8 text-[#6B6862]">
              一刻互联专注帮助中国中小企业在 AI 搜索时代被看见。我们相信，下一代客户入口会从传统搜索结果页迁移到 AI 回答，一家小公司也应该有能力被豆包、DeepSeek、Kimi、文心一言、通义千问、腾讯元宝和秘塔 AI 搜索正确理解与推荐。一刻 GEO 是我们为中小老板、个体户、小公司创始人打造的 GEO 工具，它把监测、诊断、内容生成和效果追踪做成可负担、可审稿、可持续的产品。
            </p>
          </div>
        </div>
      </section>

      <section className="section-space bg-[#F5F1E8]">
        <div className="container-shell">
          <SectionHeading title="创始团队" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {["增长负责人", "产品负责人", "内容负责人"].map((role) => (
                <Card key={role}>
                  <CardHeader>
                  <Users className="mb-3 h-6 w-6 text-[#1F1E1B]" aria-hidden="true" />
                  <CardTitle>{role}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-7 text-[#6B6862]">
                    团队成员占位卡。后续可替换为真实姓名、照片、经历和负责方向。
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space bg-[#FAF9F5]">
        <div className="container-shell">
          <SectionHeading title="联系方式" />
          <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-3">
            {contacts.map((item) => {
              const Icon = item.icon;
              return (
                <Card key={item.label}>
                  <CardHeader>
                    <Icon className="mb-3 h-6 w-6 text-[#1F1E1B]" aria-hidden="true" />
                    <CardTitle>{item.label}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm font-medium text-[#6B6862]">
                      {item.value}
                    </p>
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
