export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  rawDate: string;
  category: string;
  draft: boolean;
  body: string;
  content: string[];
}

function formatDisplayDate(raw: string): string {
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return raw;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

function parseMarkdownPost(slug: string, rawFile: string): BlogPost {
  const match = rawFile.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  const frontmatter: Record<string, string> = {};
  const body = (match ? match[2] : rawFile).trim();

  if (match) {
    for (const line of match[1].split(/\r?\n/)) {
      const colonIdx = line.indexOf(":");
      if (colonIdx === -1) continue;
      const key = line.slice(0, colonIdx).trim();
      const val = line
        .slice(colonIdx + 1)
        .trim()
        .replace(/^["']|["']$/g, "");
      frontmatter[key] = val;
    }
  }

  const rawDate = frontmatter.date || "";
  const paragraphs = body
    .split(/\r?\n\r?\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  return {
    slug,
    title: frontmatter.title || slug,
    excerpt: frontmatter.excerpt || paragraphs[0] || "",
    date: formatDisplayDate(rawDate),
    rawDate,
    category: frontmatter.category || "Design",
    draft: frontmatter.draft === "true",
    body,
    content: paragraphs,
  };
}

const markdownModules = import.meta.glob("../content/blog/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export const posts: BlogPost[] = Object.entries(markdownModules)
  .map(([filePath, rawFile]) => {
    const slug = filePath.split("/").pop()?.replace(/\.md$/, "") || "";
    return parseMarkdownPost(slug, rawFile);
  })
  .filter((post) => !post.draft)
  .sort((a, b) => (b.rawDate || "").localeCompare(a.rawDate || ""));
