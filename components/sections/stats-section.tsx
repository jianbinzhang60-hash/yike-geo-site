import { CountUpNumber } from "@/components/count-up-number";
import { MotionSection } from "@/components/motion-section";

const stats = [
  {
    value: 7,
    suffix: "个",
    label: "监测 AI 平台",
    note: "国内全覆盖",
  },
  {
    value: 24,
    suffix: "小时",
    label: "监测频率",
    note: "比人工快 100 倍",
  },
  {
    value: 100,
    suffix: "%",
    label: "退款承诺",
    note: "不满意全额退",
  },
];

export function StatsSection() {
  return (
    <MotionSection className="section-space">
      <div className="container-shell">
        <div className="grid gap-5 md:grid-cols-3">
          {stats.map((stat) => (
            <article key={stat.label} className="premium-card h-full">
              <p className="tabular-number text-6xl font-extrabold tracking-normal text-[#1F1E1B]">
                <CountUpNumber end={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-5 text-xl font-semibold text-[#1F1E1B]">
                {stat.label}
              </p>
              <p className="mt-2 text-sm font-medium text-[#6B6862]">
                {stat.note}
              </p>
            </article>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
