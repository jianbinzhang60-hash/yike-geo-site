import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mx-auto max-w-3xl",
        align === "center" ? "text-center" : "text-left",
      )}
    >
      {eyebrow ? (
        <p className="mb-3 text-sm font-medium text-[#C15F3C]">{eyebrow}</p>
      ) : null}
      <h2 className="text-4xl font-bold tracking-normal text-[#1F1E1B] md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[#6B6862] sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
