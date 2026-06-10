import type { Metadata } from "next";

export const siteConfig = {
  name: "一刻 GEO",
  company: "一刻互联",
  domain: "https://yikegeo.com",
  slogan: "让 AI 一刻就推荐你的品牌",
  description:
    "一刻 GEO 每天监测豆包、DeepSeek、Kimi、文心一言、通义千问、腾讯元宝、秘塔 AI 搜索等国内主流 AI 平台，帮助中小企业在 AI 搜索时代被看见。",
  email: "[邮箱占位]",
  wechat: "[微信占位]",
};

type MetadataInput = {
  title: string;
  description: string;
  path?: string;
};

export function createMetadata({
  title,
  description,
  path = "/",
}: MetadataInput): Metadata {
  const url = new URL(path, siteConfig.domain).toString();

  return {
    metadataBase: new URL(siteConfig.domain),
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: "zh_CN",
      type: "website",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: "一刻 GEO 官网预览图",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
  };
}

export function absoluteUrl(path: string) {
  return new URL(path, siteConfig.domain).toString();
}
