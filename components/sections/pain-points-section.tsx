import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MotionSection, StaggerGrid, StaggerItem } from "@/components/motion-section";
import { painPoints } from "@/lib/data";

import { SectionHeading } from "./section-heading";

export function PainPointsSection() {
  return (
    <MotionSection className="section-space section-surface">
      <div className="container-shell">
        <SectionHeading title="你是不是也遇到过这些情况？" />
        <StaggerGrid className="mt-10 grid gap-5 md:grid-cols-3">
          {painPoints.map((item) => {
            const Icon = item.icon;
            return (
            <StaggerItem key={item.title}>
              <Card className="h-full">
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
