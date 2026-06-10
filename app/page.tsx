import type { Metadata } from "next";

import { AiPlatformsSection } from "@/components/sections/ai-platforms-section";
import { BottomCtaSection } from "@/components/sections/bottom-cta-section";
import { ComparisonSection } from "@/components/sections/comparison-section";
import { FaqSection } from "@/components/sections/faq-section";
import { HeroSection } from "@/components/sections/hero-section";
import { IndustrySection } from "@/components/sections/industry-section";
import { PainPointsSection } from "@/components/sections/pain-points-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { ProcessSection } from "@/components/sections/process-section";
import { SolutionSection } from "@/components/sections/solution-section";
import { StatsSection } from "@/components/sections/stats-section";
import { faqItems, pricingPlans } from "@/lib/data";
import { JsonLd } from "@/lib/json-ld";
import { absoluteUrl, createMetadata, siteConfig } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "一刻 GEO｜让 AI 一刻就推荐你的品牌",
  description:
    "一刻 GEO 每天监测豆包、DeepSeek、Kimi、文心一言、通义千问、腾讯元宝、秘塔 AI 搜索等 7 个国内主流 AI 平台。",
});

const productSchema = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: siteConfig.name,
  brand: {
    "@type": "Brand",
    name: siteConfig.company,
  },
  description: siteConfig.description,
  url: siteConfig.domain,
  offers: pricingPlans.map((plan) => ({
    "@type": "Offer",
    name: plan.name,
    priceCurrency: "CNY",
    price: plan.price.replace(/[^\d]/g, ""),
    availability: "https://schema.org/InStock",
    url: absoluteUrl("/pricing/"),
  })),
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function HomePage() {
  return (
    <main>
      <JsonLd data={productSchema} />
      <JsonLd data={faqSchema} />
      <HeroSection />
      <PainPointsSection />
      <SolutionSection />
      <ComparisonSection />
      <IndustrySection />
      <ProcessSection />
      <StatsSection />
      <PricingSection />
      <AiPlatformsSection />
      <FaqSection />
      <BottomCtaSection />
    </main>
  );
}
