import { MotionSection } from "@/components/motion-section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { industries } from "@/lib/data";

import { SectionHeading } from "./section-heading";

export function IndustrySection() {
  return (
    <MotionSection className="section-space">
      <div className="container-shell">
        <SectionHeading
          title="不管你做哪行，AI 都该推荐你"
          description="我们的客户来自这些行业"
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="h-full">
                <CardHeader>
                  <Icon className="mb-2 h-6 w-6 text-[#1F1E1B]" aria-hidden="true" />
                  <CardTitle>{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-base leading-relaxed text-[#6B6862]">
                    {item.detail}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <p className="mt-8 text-center text-sm font-medium text-[#1F1E1B]">
          没找到你的行业？所有行业通用，直接试用看看 →
        </p>
      </div>
    </MotionSection>
  );
}
