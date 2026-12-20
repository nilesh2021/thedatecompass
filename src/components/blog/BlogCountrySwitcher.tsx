import Link from "next/link";
import { blogPosts } from "@/data/blog/posts";
import type { BlogUiCopy } from "@/data/blog/types";
import { seoLinkClass } from "@/components/seo/SeoArticleChrome";

export default function BlogCountrySwitcher({ copy }: { copy: BlogUiCopy }) {
  const guides = blogPosts.filter((post) => !post.showCountrySwitcher);

  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
      <h2 className="font-serif text-2xl font-bold text-white">
        {copy.switcherHeading}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-white/65">
        {copy.switcherIntro}
      </p>
      <ul className="mt-4 space-y-2 text-sm">
        {guides.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/blog/${post.slug}`}
              hrefLang={post.locale}
              className={seoLinkClass}
            >
              {post.h1}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
