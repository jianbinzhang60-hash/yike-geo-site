import { MotionSection } from "@/components/motion-section";

import { SectionHeading } from "./section-heading";

const platforms = [
  { name: "豆包", detail: "适合本地消费决策" },
  { name: "DeepSeek", detail: "适合深度问答推荐" },
  { name: "Kimi", detail: "适合长文本比较" },
  { name: "文心一言", detail: "覆盖百度生态提问" },
  { name: "通义千问", detail: "覆盖阿里生态场景" },
  { name: "腾讯元宝", detail: "覆盖微信内容入口" },
  { name: "秘塔 AI 搜索", detail: "覆盖 AI 搜索结果" },
];

export function AiPlatformsSection() {
  return (
    <MotionSection className="section-space">
      <div className="container-shell">
        <SectionHeading
          title="覆盖国内全部主流 AI 大模型"
          description="每天替你监测，AI 提没提你、提的是什么"
        />
        <div className="mt-10 overflow-hidden rounded-2xl border border-[#E8E3D6] bg-white">
          <div className="grid sm:grid-cols-2 lg:grid-cols-7">
            {platforms.map((platform) => (
              <div
                key={platform.name}
                className="border-b border-[#E8E3D6] p-6 last:border-b-0 sm:[&:nth-last-child(-n+1)]:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0"
              >
                <p className="text-lg font-medium text-[#1F1E1B]">
                  {platform.name}
                </p>
                <p className="mt-2 text-sm leading-6 text-[#6B6862]">
                  {platform.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
