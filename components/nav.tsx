"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { CtaButton } from "@/components/cta-button";
import { Button } from "@/components/ui/button";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-transparent backdrop-blur-md transition-colors duration-200",
        scrolled && "bg-[#FAF9F5]/80",
      )}
    >
      <nav
        className="container-shell flex h-16 items-center justify-between"
        aria-label="主导航"
      >
        <Link
          href="/"
          className="text-lg font-medium text-[#1F1E1B]"
          onClick={() => setOpen(false)}
        >
          一刻 GEO
        </Link>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-medium text-[#6B6862] transition-colors hover:text-[#1F1E1B]",
                  active && "text-[#1F1E1B]",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden md:block">
          <CtaButton label="免费试用" size="sm" />
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={open ? "关闭菜单" : "打开菜单"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </nav>

      {open ? (
        <div className="border-t border-[#E8E3D6] bg-[#FAF9F5]/95 md:hidden">
          <div className="container-shell flex flex-col gap-2 py-4">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-3 text-sm font-medium text-[#1F1E1B] hover:bg-[#1F1E1B]/[0.04]"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <CtaButton label="免费试用" className="mt-2 w-full" />
          </div>
        </div>
      ) : null}
    </header>
  );
}
