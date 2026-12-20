import Link from "next/link";
import type { ReactNode } from "react";
import { seoLinkClass } from "@/components/seo/SeoArticleChrome";

const LINK_PATTERN = /\[([^\]]+)\]\((\/[^)]+)\)/g;

/** Renders paragraph text with optional `[label](/path)` internal links. */
export default function BlogRichText({ text }: { text: string }) {
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const pattern = new RegExp(LINK_PATTERN);

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    nodes.push(
      <Link key={`${match[2]}-${match.index}`} href={match[2]} className={seoLinkClass}>
        {match[1]}
      </Link>,
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return <>{nodes}</>;
}
