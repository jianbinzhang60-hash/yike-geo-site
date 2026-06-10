import { Check, XCircle } from "lucide-react";

import { MotionSection } from "@/components/motion-section";
import { comparisonRows } from "@/lib/data";

import { SectionHeading } from "./section-heading";

export function ComparisonSection() {
  return (
    <MotionSection className="section-space section-surface">
      <div className="container-shell">
        <SectionHeading title="为什么选一刻 GEO？" />
        <div className="mt-10 overflow-hidden rounded-2xl border border-[#E8E3D6] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead className="bg-[#1F1E1B] text-white">
                <tr>
                  <th className="px-5 py-4 text-sm font-semibold">维度</th>
                  <th className="px-5 py-4 text-sm font-semibold">
                    大厂 GEO 公司
                  </th>
                  <th className="px-5 py-4 text-sm font-semibold">
                    <span className="inline-flex items-center gap-2">
                      一刻 GEO
                      <span className="rounded-full bg-white/15 px-2 py-1 text-[11px]">
                        主推
                      </span>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonRows.map((row) => (
                  <tr
                    key={row[0]}
                    className="border-t border-[#E8E3D6] transition-colors hover:bg-[#F5F1E8]/60"
                  >
                    <td className="px-5 py-4 text-sm font-semibold text-primary">
                      {row[0]}
                    </td>
                    <td className="px-5 py-4 text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-2">
                        <XCircle className="h-4 w-4 text-[#B7B2AA]" aria-hidden="true" />
                        {row[1]}
                      </span>
                    </td>
                    <td className="bg-[#F5F1E8] px-5 py-4 text-sm font-semibold text-[#1F1E1B]">
                      <span className="inline-flex items-center gap-2">
                        <Check
                          className="h-4 w-4 text-[#C15F3C]"
                          aria-hidden="true"
                        />
                        {row[2]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
