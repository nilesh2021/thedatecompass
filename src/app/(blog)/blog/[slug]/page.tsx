import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogPostPage from "@/components/blog/BlogPostPage";
import { blogPosts, getBlogPost } from "@/data/blog/posts";
import { SITE_URL } from "@/lib/sitemap";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getBlogPost(params.slug);
  if (!post) return {};
  const url = `${SITE_URL}/blog/${post.slug}`;
  return {
    title: { absolute: post.title },
    description: post.description,
    alternates: {
      canonical: url,
      languages: {
        [post.locale]: url,
      },
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      siteName: "TheDateCompass",
      type: "article",
      locale:
        post.locale === "de"
          ? "de_DE"
          : post.locale === "fr"
            ? "fr_FR"
            : post.locale === "it"
              ? "it_IT"
              : post.locale === "nl"
                ? "nl_NL"
                : post.locale === "cs"
                  ? "cs_CZ"
                  : post.locale === "pl"
                    ? "pl_PL"
                    : post.locale === "hu"
                      ? "hu_HU"
                      : post.locale === "pt"
                        ? "pt_PT"
                        : "en_US",
    },
  };
}

export default function BlogSlugPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getBlogPost(params.slug);
  if (!post) notFound();
  return <BlogPostPage post={post} />;
}
