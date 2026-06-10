import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button, type ButtonProps } from "@/components/ui/button";

type CtaButtonProps = ButtonProps & {
  href?: string;
  label?: string;
};

export function CtaButton({
  href = "/pricing/",
  label = "免费试用",
  variant = "default",
  size = "default",
  className,
  ...props
}: CtaButtonProps) {
  return (
    <Button
      asChild
      variant={variant}
      size={size}
      className={className}
      {...props}
    >
      <Link href={href}>
        {label}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </Button>
  );
}
