import { englishBlogPosts } from "@/data/blog/postsEn";
import { europeanBlogPosts } from "@/data/blog/postsEurope";
import { localizedBlogPosts } from "@/data/blog/postsLocalized";
import type { BlogPost } from "@/data/blog/types";

export const blogPosts: BlogPost[] = [
  ...englishBlogPosts,
  ...localizedBlogPosts,
  ...europeanBlogPosts,
];

export const BLOG_POST_SLUGS = blogPosts.map((post) => post.slug);

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function blogSitemapRoutes(): string[] {
  return ["/blog", ...blogPosts.map((post) => `/blog/${post.slug}`)];
}
