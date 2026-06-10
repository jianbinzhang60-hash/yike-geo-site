# 一刻 GEO 官网

一刻 GEO 是一个面向中国中小企业的 AI 搜索可见度官网项目，核心目标是介绍品牌如何被豆包、DeepSeek、Kimi、文心、通义、元宝、秘塔等主流 AI 正确理解与推荐。

这个仓库包含官网首页、价格页、案例页、博客页、关于页和基础 SEO 文件。当前版本采用暖米奶油色视觉系统，强调克制、温暖、留白和企业级可信感。项目使用 Next.js 14 App Router、TypeScript、Tailwind CSS、shadcn/ui 风格组件和 Lucide Icons 搭建，静态导出友好，不依赖数据库或后端服务，适合部署到 Vercel。

## 本地运行

1. 安装 pnpm。如果电脑没有 pnpm，可以先安装 Node.js，再在终端运行 `npm install -g pnpm`。
2. 进入项目文件夹：`cd yike-geo-site`。
3. 安装依赖：`pnpm install`。
4. 启动预览：`pnpm dev`。
5. 浏览器打开终端里显示的网址，通常是 `http://localhost:3000`。

## 构建检查

上线前运行：

```bash
pnpm build
```

如果没有报错，说明项目可以正常生成静态页面。

## 部署到 Vercel

1. 打开 Vercel 官网并登录账号。
2. 点击「Add New Project」。
3. 选择这个项目所在的 Git 仓库。
4. Framework Preset 选择 Next.js。
5. Build Command 保持 `pnpm build`。
6. Install Command 保持 `pnpm install`。
7. 点击 Deploy，等待部署完成。
8. 部署成功后，把域名 `yikegeo.com` 绑定到该项目。

## 常见修改位置

- 首页区块：`components/sections/`
- 顶部导航：`components/nav.tsx`
- 页脚：`components/footer.tsx`
- 价格套餐：`lib/data.ts` 里的 `pricingPlans` 和 `pricingComparison`
- FAQ：`lib/data.ts` 里的 `faqItems` 和 `priceFaqItems`
- 博客文章：`content/blog/`
- SEO 基础信息：`lib/seo.ts`
- llms.txt：`public/llms.txt`
- robots 和 sitemap：`app/robots.ts`、`app/sitemap.ts`
- 产品截图、二维码等占位图：搜索灰色占位块文案，后续替换为真实图片组件即可。

## 占位符

所有需要替换的微信、邮箱、备案号、二维码和地址占位信息，已经整理在 `占位符替换清单.md`。
