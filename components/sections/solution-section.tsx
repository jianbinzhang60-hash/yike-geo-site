import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MotionSection, StaggerGrid, StaggerItem } from "@/components/motion-section";
import { solutionCards } from "@/lib/data";

import { SectionHeading } from "./section-heading";

export function SolutionSection() {
  return (
    <MotionSection className="section-space">
      <div className="container-shell">
        <SectionHeading title="一刻 GEO：你的 AI 时代获客系统" />
        <StaggerGrid className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {solutionCards.map((item) => {
            const Icon = item.icon;
            return (
              <StaggerItem key={item.title}>
              <Card
                className="h-full"
              >
                <CardHeader>
                  <Icon className="mb-2 h-6 w-6 text-[#1F1E1B]" aria-hidden="true" />
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-base leading-relaxed text-[#6B6862]">
                    {item.text}
                  </p>
                </CardContent>
              </Card>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </MotionSection>
  );
}
