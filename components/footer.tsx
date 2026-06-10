import Link from "next/link";

import { footerGroups } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-[#1F1E1B] text-[#FAF9F5]">
      <div className="container-shell py-16 sm:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Link href="/" className="text-xl font-medium">
              一刻 GEO
            </Link>
            <p className="mt-4 text-sm leading-7 text-[#B7B2AA]">
              一刻 GEO 每天监测 7 个国内主流 AI 平台，帮助中小企业在 AI 搜索时代被看见。
            </p>
          </div>

          {footerGroups.map((group) => (
            <div key={group.title}>
              <h2 className="text-sm font-medium text-[#FAF9F5]">
                {group.title}
              </h2>
              <ul className="mt-4 space-y-3">
                {group.links.map((item) => (
                  <li key={`${group.title}-${item.label}`}>
                    <Link
                      href={item.href}
                      className="text-sm text-[#B7B2AA] transition-colors hover:text-[#FAF9F5]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 text-sm text-[#8E8981]">
          © 2026 一刻互联 | ICP 备案号：[备案号占位]
        </div>
      </div>
    </footer>
  );
}
