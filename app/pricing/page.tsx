import type { Metadata } from "next";

import { BottomCtaSection } from "@/components/sections/bottom-cta-section";
import { SectionHeading } from "@/components/sections/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  priceFaqItems,
  pricingComparison,
  pricingPlans,
} from "@/lib/data";
import { JsonLd } from "@/lib/json-ld";
import { absoluteUrl, createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "价格详情",
  description:
    "一刻 GEO 提供体验版、标准版、旗舰版三档套餐，199 元/月起，所有套餐免费试用 7 天。",
  path: "/pricing/",
});

const offerSchema = {
  "@context": "https://schema.org",
  "@type": "AggregateOffer",
  offerCount: pricingPlans.length,
  lowPrice: "199",
  highPrice: "1999",
  priceCurrency: "CNY",
  url: absoluteUrl("/pricing/"),
  offers: pricingPlans.map((plan) => ({
    "@type": "Offer",
    name: plan.name,
    price: plan.price.replace(/[^\d]/g, ""),
    priceCurrency: "CNY",
    availability: "https://schema.org/InStock",
  })),
};

export default function PricingPage() {
  return (
    <main>
      <JsonLd data={offerSchema} />
      <section className="section-space bg-[#FAF9F5]">
        <div className="container-shell">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-medium tracking-widest text-[#6B6862]">价格详情</p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-normal text-[#1F1E1B] sm:text-5xl">
              透明定价，无套路
            </h1>
            <p className="mt-5 text-lg leading-8 text-[#6B6862]">
              一刻 GEO 从 199 元/月起。所有套餐免费试用 7 天，不满意全额退款。
            </p>
          </div>
        </div>
      </section>

      <section className="section-space bg-[#F5F1E8]">
        <div className="container-shell">
          <SectionHeading title="三档套餐对比" />
          <div className="mt-10 overflow-hidden rounded-2xl border border-[#E8E3D6] bg-white shadow-soft">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[860px] border-collapse text-left">
                <thead className="bg-[#1F1E1B] text-white">
                  <tr>
                    <th className="px-5 py-4 text-sm font-semibold">对比维度</th>
                    {pricingPlans.map((plan) => (
                      <th
                        key={plan.name}
                        className="px-5 py-4 text-sm font-semibold"
                      >
                        <span className="inline-flex items-center gap-2">
                          {plan.name}
                          {plan.highlighted ? <Badge>主推</Badge> : null}
                        </span>
                        <span className="mt-1 block text-white/70">
                          {plan.price}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {pricingComparison.map((row) => (
                    <tr key={row[0]} className="border-t border-[#E8E3D6]">
                      {row.map((cell, index) => (
                        <td
                          key={`${row[0]}-${cell}`}
                          className={
                            index === 0
                              ? "px-5 py-4 text-sm font-semibold text-[#1F1E1B]"
                              : "px-5 py-4 text-sm text-[#6B6862]"
                          }
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="section-space bg-[#FAF9F5]">
        <div className="container-shell">
          <SectionHeading title="我该选哪个？" />
          <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-[#E8E3D6] bg-white p-8 text-sm leading-8 text-[#6B6862] shadow-soft">
            <p>
              if 你只是想验证 GEO 是否有效，并且关键词不超过 5 个：
              选择体验版。
            </p>
            <p className="mt-3">
              else if 你已经有官网、公众号或小红书账号，并且希望每月稳定产出内容：
              选择标准版。
            </p>
            <p className="mt-3">
              else if 你有多个业务线、多个城市或需要专属顾问跟进：
              选择旗舰版。
            </p>
            <p className="mt-3 font-semibold text-[#1F1E1B]">
              默认建议：大多数中小企业先选标准版，7 天内看首轮监测和内容质量。
            </p>
            <Button className="mt-6">免费试用 7 天</Button>
          </div>
        </div>
      </section>

      <section className="section-space bg-[#F5F1E8]">
        <div className="container-shell">
          <SectionHeading title="价格 FAQ" />
          <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[#E8E3D6] bg-white px-5 shadow-soft sm:px-7">
            <Accordion type="single" collapsible>
              {priceFaqItems.map((item, index) => (
                <AccordionItem key={item.question} value={`pricing-${index}`}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <BottomCtaSection />
    </main>
  );
}
