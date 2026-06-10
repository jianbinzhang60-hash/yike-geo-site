import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  Check,
  FileText,
  PlayCircle,
  SearchCheck,
  Sparkles,
} from "lucide-react";

import { CtaButton } from "@/components/cta-button";
import { MotionSection } from "@/components/motion-section";
import { Button } from "@/components/ui/button";

const trustMarks = ["无需技术", "当天上线", "不满意全额退"];

const kpiCards: Array<{
  label: string;
  value: string;
  icon: LucideIcon;
}> = [
  { label: "本周提及", value: "142 次", icon: FileText },
  { label: "引用源", value: "18 个", icon: Sparkles },
  { label: "待优化问题", value: "9 条", icon: ArrowUpRight },
];

function ProductDashboardMockup() {
  const chartPoints =
    "M18 142 C58 120 82 126 116 96 C152 64 182 78 218 50 C250 24 282 34 318 18";

  return (
    <div
      data-dashboard-mockup
      className="mx-auto w-full max-w-[620px] rounded-2xl border border-[#E8E3D6] bg-white p-3 shadow-dashboard"
    >
      <div className="rounded-2xl border border-[#E8E3D6] bg-white p-4 sm:p-5">
        <div className="flex items-center justify-between border-b border-[#E8E3D6] pb-4">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#C15F3C]" />
            <span className="h-3 w-3 rounded-full bg-[#E8E3D6]" />
            <span className="h-3 w-3 rounded-full bg-[#1F1E1B]" />
          </div>
          <div className="hidden items-center gap-2 text-xs font-medium text-[#6B6862] sm:flex">
            {["AI 监测", "内容生成", "周报"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#E8E3D6] px-3 py-1"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-3 pt-5 lg:grid-cols-[92px_minmax(0,1fr)_112px]">
          <aside className="hidden space-y-3 lg:block">
            {["品牌监测", "推荐问题", "内容库", "效果报告"].map((item, index) => (
              <div
                key={item}
                className={
                  index === 0
                    ? "rounded-lg bg-[#1F1E1B] px-3 py-2 text-xs font-medium text-white"
                    : "rounded-lg border border-[#E8E3D6] bg-white px-3 py-2 text-xs font-medium text-[#6B6862]"
                }
              >
                {item}
              </div>
            ))}
          </aside>

          <div className="rounded-2xl border border-[#E8E3D6] bg-white p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#6B6862]">
                  品牌 AI 可见度
                </p>
                <p className="tabular-number mt-2 text-4xl font-extrabold text-[#1F1E1B]">
                  32%
                  <span className="ml-2 text-sm font-medium text-[#C15F3C]">
                    +12%
                  </span>
                </p>
              </div>
              <SearchCheck className="h-5 w-5 text-[#1F1E1B]" aria-hidden="true" />
            </div>
            <svg
              className="mt-6 h-36 w-full"
              viewBox="0 0 340 160"
              role="img"
              aria-label="品牌可见度上升趋势图"
            >
              {[36, 72, 108, 144].map((y) => (
                <line
                  key={y}
                  x1="0"
                  x2="340"
                  y1={y}
                  y2={y}
                  stroke="#E8E3D6"
                  strokeWidth="1"
                />
              ))}
              <path
                d={chartPoints}
                fill="none"
                stroke="#C15F3C"
                strokeLinecap="round"
                strokeWidth="4"
              />
              <circle cx="318" cy="18" r="5" fill="#C15F3C" />
            </svg>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {kpiCards.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="rounded-2xl border border-[#E8E3D6] bg-white p-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-medium text-[#6B6862]">{label}</p>
                  <Icon className="h-5 w-5 text-[#1F1E1B]" aria-hidden="true" />
                </div>
                <p className="tabular-number mt-3 text-xl font-extrabold text-[#1F1E1B]">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <MotionSection className="pb-24 pt-16 md:pb-32 md:pt-24">
      <div className="container-shell">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(500px,0.85fr)]">
          <div>
            <p className="mb-6 text-sm font-medium uppercase tracking-widest text-[#6B6862]">
              一种新的方式
            </p>
            <h1 className="max-w-4xl text-6xl font-extrabold leading-[1.02] tracking-normal text-[#1F1E1B] sm:text-7xl lg:text-[5.5rem] 2xl:text-8xl">
              <span className="block lg:whitespace-nowrap">让 AI 一刻就</span>
              <span className="block lg:whitespace-nowrap">
                推荐你的品牌<span className="text-[#C15F3C]">。</span>
              </span>
            </h1>
            <p className="mt-8 max-w-2xl text-xl leading-relaxed text-[#6B6862] md:text-2xl">
              豆包、DeepSeek、Kimi、文心、通义、元宝、秘塔 —— 七个国内主流 AI，每天替你监测一次。
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <CtaButton
                href="/pricing/"
                label="免费试用 7 天"
                size="lg"
                className="w-full sm:w-auto"
              />
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto"
              >
                <Link href="/how/">
                  <PlayCircle className="h-5 w-5" aria-hidden="true" />
                  看 3 分钟演示视频
                </Link>
              </Button>
            </div>
            <div className="mt-7 flex flex-wrap gap-4 text-sm font-medium text-[#6B6862]">
              {trustMarks.map((mark) => (
                <span key={mark} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#C15F3C]" />
                  {mark}
                </span>
              ))}
            </div>
          </div>

          <ProductDashboardMockup />
        </div>
      </div>
    </MotionSection>
  );
}
