import type { LucideIcon } from "lucide-react";
import { ImageIcon } from "lucide-react";

import { cn } from "@/lib/utils";

type VisualPlaceholderProps = {
  label: string;
  icon?: LucideIcon;
  className?: string;
};

export function VisualPlaceholder({
  label,
  icon: Icon = ImageIcon,
  className,
}: VisualPlaceholderProps) {
  return (
    <div
      className={cn(
        "flex min-h-[180px] flex-col items-center justify-center rounded-2xl border border-[#E8E3D6] bg-[#F5F1E8] p-6 text-center",
        className,
      )}
    >
      <div className="mb-3 text-[#C15F3C]">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <p className="text-sm font-medium text-[#1F1E1B]">{label}</p>
    </div>
  );
}
