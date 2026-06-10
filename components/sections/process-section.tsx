import { ArrowRight } from "lucide-react";

import { MotionSection, StaggerGrid, StaggerItem } from "@/components/motion-section";
import { processSteps } from "@/lib/data";

import { SectionHeading } from "./section-heading";

export function ProcessSection() {
  return (
    <MotionSection className="section-space section-surface">
      <div className="container-shell">
        <SectionHeading title="3 步开始，今天注册今天看效果" />
        <StaggerGrid className="mt-10 grid gap-5 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:items-stretch">
          {processSteps.map((step, index) => (
            <div key={step.title} className="contents">
              <StaggerItem>
              <article className="premium-card h-full">
                <p className="text-sm font-medium text-[#C15F3C]">
                  {step.time}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-[#1F1E1B]">
                  {step.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-[#6B6862]">
                  {step.text}
                </p>
              </article>
              </StaggerItem>
              {index < processSteps.length - 1 ? (
                <div className="hidden items-center justify-center text-[#6B6862]/40 lg:flex">
                  <ArrowRight className="h-6 w-6" aria-hidden="true" />
                </div>
              ) : null}
            </div>
          ))}
        </StaggerGrid>
      </div>
    </MotionSection>
  );
}
