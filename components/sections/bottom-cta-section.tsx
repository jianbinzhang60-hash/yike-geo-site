import { QrCode } from "lucide-react";

import { CtaButton } from "@/components/cta-button";
import { MotionSection } from "@/components/motion-section";

type BottomCtaSectionProps = {
  title?: string;
};

export function BottomCtaSection({
  title = "今天开始，让 AI 一刻就推荐你",
}: BottomCtaSectionProps) {
  return (
    <MotionSection className="py-16 sm:py-20">
      <div className="container-shell">
        <div className="mx-auto max-w-5xl rounded-2xl bg-[#1F1E1B] px-6 py-10 text-center text-[#FAF9F5] sm:px-10 sm:py-12">
          <div>
            <h2 className="text-3xl font-bold tracking-normal sm:text-4xl md:text-5xl">
              {title}
            </h2>
            <div className="mt-7 flex justify-center">
              <CtaButton
                href="/pricing/"
                label="免费试用 7 天，无需信用卡"
                size="lg"
                className="w-full sm:w-auto"
              />
            </div>
            <p className="mt-7 text-sm text-[#B7B2AA]">或扫码加微信咨询：</p>
            <div className="mx-auto mt-4 flex h-[150px] w-[150px] flex-col items-center justify-center rounded-2xl border border-[#E8E3D6]/20 bg-[#FAF9F5] text-sm font-medium text-[#1F1E1B]">
              <QrCode className="mb-2 h-8 w-8 text-[#C15F3C]" />
              <span>[二维码占位]</span>
            </div>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
