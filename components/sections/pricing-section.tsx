import { CheckCircle2 } from "lucide-react";

import { CtaButton } from "@/components/cta-button";
import { MotionSection, StaggerGrid, StaggerItem } from "@/components/motion-section";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { pricingPlans } from "@/lib/data";
import { cn } from "@/lib/utils";

import { SectionHeading } from "./section-heading";

export function PricingSection() {
  return (
    <MotionSection className="section-space section-surface">
      <div className="container-shell">
        <SectionHeading title="透明定价，无套路" />
        <StaggerGrid className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-center">
          {pricingPlans.map((plan) => {
            const priceNumber = plan.price.replace("¥", "").replace("/月", "");
            return (
              <StaggerItem key={plan.name}>
                <Card
                  className={cn(
                    "relative flex h-full flex-col",
                    plan.highlighted && "border-2 border-[#C15F3C]",
                  )}
                >
                  {plan.highlighted ? (
                    <div className="absolute right-5 top-5 rounded-full bg-[#C15F3C] px-3 py-1 text-xs font-medium text-white">
                      主推
                    </div>
                  ) : null}
                  <CardHeader>
                    <CardTitle>{plan.name}</CardTitle>
                    <p className="text-base leading-relaxed text-[#6B6862]">
                      {plan.summary}
                    </p>
                    <p className="pt-3 text-[#1F1E1B]">
                      <span className="align-top text-2xl font-bold">¥</span>
                      <span className="text-5xl font-extrabold tracking-normal">
                        {priceNumber}
                      </span>
                      <span className="ml-1 text-base font-medium text-[#6B6862]">
                        /月
                      </span>
                    </p>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <ul className="space-y-3">
                      {plan.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-3 text-sm font-medium text-[#6B6862]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C15F3C]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter>
                    <CtaButton
                      label={plan.cta}
                      href={plan.name === "旗舰版" ? "/about/" : "/pricing/"}
                      className="w-full"
                      variant={plan.highlighted ? "default" : "outline"}
                    />
                  </CardFooter>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
        <p className="mt-9 text-center text-sm font-medium text-[#1F1E1B]">
          所有套餐免费试用 7 天，不满意全额退款
        </p>
      </div>
    </MotionSection>
  );
}
