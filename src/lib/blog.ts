import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { z } from 'zod';

const blogDirectory = path.join(process.cwd(), 'content/blog');

const blogFrontmatterSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  date: z.string().min(1),
  updatedAt: z.string().min(1).optional(),
  slug: z.string().min(1),
  published: z.boolean().default(false),
  tags: z.array(z.string().min(1)).default([]),
});

export type BlogFrontmatter = z.infer<typeof blogFrontmatterSchema>;

export type BlogPost = BlogFrontmatter & {
  content: string;
  readingTimeMinutes: number;
};

export type BlogPostListItem = Omit<BlogPost, 'content'>;

function getMarkdownFiles(): string[] {
  if (!fs.existsSync(blogDirectory)) {
    return [];
  }

  return fs
    .readdirSync(blogDirectory)
    .filter((file) => file.endsWith('.md') && !file.startsWith('_'));
}

function calculateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

function parseBlogPost(fileName: string): BlogPost {
  const filePath = path.join(blogDirectory, fileName);
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const { data, content } = matter(fileContents);
  const frontmatter = blogFrontmatterSchema.parse(data);

  return {
    ...frontmatter,
    content,
    readingTimeMinutes: calculateReadingTime(content),
  };
}

function sortPosts<T extends { date: string }>(posts: T[]): T[] {
  return [...posts].sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}

export function getAllBlogPosts(): BlogPost[] {
  const posts = getMarkdownFiles().map(parseBlogPost);
  return sortPosts(posts);
}

export function getPublishedBlogPosts(): BlogPost[] {
  return getAllBlogPosts().filter((post) => post.published);
}

export function getPublishedBlogPostListItems(): BlogPostListItem[] {
  return getPublishedBlogPosts().map((post) => ({
    title: post.title,
    description: post.description,
    date: post.date,
    updatedAt: post.updatedAt,
    slug: post.slug,
    published: post.published,
    tags: post.tags,
    readingTimeMinutes: post.readingTimeMinutes,
  }));
}

export function getPublishedBlogPostBySlug(slug: string): BlogPost | null {
  return getPublishedBlogPosts().find((post) => post.slug === slug) ?? null;
}
