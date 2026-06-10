import fs from "node:fs";
import path from "node:path";
import { remark } from "remark";
import html from "remark-html";

const blogDirectory = path.join(process.cwd(), "content", "blog");

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tag: string;
  author: string;
  content: string;
};

function parseFrontmatter(fileContents: string) {
  if (!fileContents.startsWith("---")) {
    return { data: {}, content: fileContents };
  }

  const closingIndex = fileContents.indexOf("\n---", 3);
  if (closingIndex === -1) {
    return { data: {}, content: fileContents };
  }

  const frontmatter = fileContents.slice(3, closingIndex).trim();
  const content = fileContents.slice(closingIndex + 4).trimStart();
  const data = Object.fromEntries(
    frontmatter
      .split(/\r?\n/)
      .map((line) => {
        const separatorIndex = line.indexOf(":");
        if (separatorIndex === -1) {
          return ["", ""];
        }

        const key = line.slice(0, separatorIndex).trim();
        const value = line
          .slice(separatorIndex + 1)
          .trim()
          .replace(/^["']|["']$/g, "");
        return [key, value];
      })
      .filter(([key]) => key),
  ) as Record<string, string>;

  return { data, content };
}

// 博客内容放在 content/blog，方便后续非技术同事直接替换文案。
export function getBlogSlugs() {
  return fs
    .readdirSync(blogDirectory)
    .filter((fileName) => fileName.endsWith(".md"))
    .map((fileName) => fileName.replace(/\.md$/, ""));
}

export function getPostBySlug(slug: string): BlogPost {
  const realSlug = slug.replace(/\.md$/, "");
  const fullPath = path.join(blogDirectory, `${realSlug}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = parseFrontmatter(fileContents);

  return {
    slug: realSlug,
    title: String(data.title),
    excerpt: String(data.excerpt),
    date: String(data.date),
    tag: String(data.tag),
    author: String(data.author || "一刻 GEO 团队"),
    content,
  };
}

export function getAllPosts() {
  return getBlogSlugs()
    .map((slug) => getPostBySlug(slug))
    .sort((a, b) => (a.date > b.date ? -1 : 1));
}

export async function markdownToHtml(markdown: string) {
  const result = await remark().use(html).process(markdown);
  return result.toString();
}
