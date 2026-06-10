import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MotionSection } from "@/components/motion-section";
import { faqItems } from "@/lib/data";

import { SectionHeading } from "./section-heading";

export function FaqSection() {
  return (
    <MotionSection className="section-space section-surface">
      <div className="container-shell">
        <SectionHeading title="常见问题" />
        <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[#E8E3D6] bg-white px-5 shadow-soft sm:px-7">
          <Accordion type="single" collapsible>
            {faqItems.map((item, index) => (
              <AccordionItem key={item.question} value={`item-${index}`}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </MotionSection>
  );
}
