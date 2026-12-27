import { join } from "path";
import matter from "gray-matter";
import fs from "fs";
import { remark } from "remark";
import html from "remark-html";

export type ProjectCase = {
  id: string;
  title: string;
  label: string;
  paragraphs: string[];
  result?: string;
};

export type Project = {
  slug?: string;
  title?: string;
  headline?: string;
  imageCaption?: string;
  date?: string;
  description?: string;
  site?: string;
  period?: string;
  skill?: { backend?: string; frontend?: string; operation?: string };
  images?: string[];
  link?: string;
  content?: string;
  cases?: ProjectCase[];
};

const postsDirectory = join(process.cwd(), "_projects");

export function getPostBySlug(slug: string, fields: string[] = []): Project {
  const realSlug = slug.replace(/\.md$/, "");
  const fullPath = join(postsDirectory, `${realSlug}.md`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  const items: Record<string, unknown> = {};

  // Ensure only the minimal needed data is exposed
  fields.forEach((field) => {
    if (field === "slug") {
      items[field] = realSlug;
    }
    if (field === "content") {
      items[field] = content;
    }

    if (data[field]) {
      items[field] = data[field];
    }
  });
  return items;
}

export async function markdownToHtml(markdown: string) {
  const result = await remark().use(html).process(markdown);
  return result.toString();
}

export function getProjectSlugs() {
  return fs.readdirSync(postsDirectory);
}

export function getAllProjects(fields: string[] = []) {
  const slugs = getProjectSlugs();
  return (
    slugs
      .map((slug) => getPostBySlug(slug, fields))
      // sort posts by date in descending order
      .sort((post1, post2) => ((post1.date ?? "") > (post2.date ?? "") ? -1 : 1))
  );
}
