"use client";

import Link from "next/link";
import { useState } from "react";
import { BLOG_FILTERS } from "@/data/blog/ui";
import type { BlogFilterId, BlogPost } from "@/data/blog/types";

export default function BlogIndexFilter({
  posts,
}: {
  posts: Pick<
    BlogPost,
    "slug" | "h1" | "excerpt" | "kicker" | "filters" | "locale" | "lastUpdated"
  >[];
}) {
  const [active, setActive] = useState<BlogFilterId>("all");
  const visible =
    active === "all"
      ? posts
      : posts.filter((post) => post.filters.includes(active));

  return (
    <div>
      <div
        role="group"
        aria-label="Filter articles by region or topic"
        className="flex flex-wrap gap-2"
      >
        {BLOG_FILTERS.map((filter) => {
          const pressed = filter.id === active;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={pressed}
              onClick={() => setActive(filter.id)}
              className={`min-h-11 rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff2d87] ${
                pressed
                  ? "border-[#ff2d87] bg-[#ff2d87] text-white"
                  : "border-white/15 bg-white/5 text-white/70 hover:border-white/30 hover:text-white"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-sm text-white/50">
        {visible.length} {visible.length === 1 ? "article" : "articles"}
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {visible.map((post) => (
          <article
            key={post.slug}
            className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6"
          >
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.18em] text-[#d4af87]">
              {post.kicker}
            </p>
            <h2 className="mt-3 font-serif text-2xl font-bold text-white">
              <Link
                href={`/blog/${post.slug}`}
                hrefLang={post.locale}
                className="hover:text-[#ff8aa8]"
              >
                {post.h1}
              </Link>
            </h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-white/65">
              {post.excerpt}
            </p>
            <p className="mt-4 text-xs text-white/45">
              Updated {post.lastUpdated.label}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
