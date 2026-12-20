import "../globals.css";
import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import RootDocument from "@/components/layout/RootDocument";
import { rootMetadata, rootViewport } from "@/lib/rootMetadata";

export const metadata: Metadata = rootMetadata;
export const viewport: Viewport = rootViewport;

const BLOG_LANGS = new Set(["en", "de", "fr", "it", "nl", "cs", "pl", "hu", "pt"]);

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const headerLang = headers().get("x-tdc-html-lang") ?? "en";
  const lang = BLOG_LANGS.has(headerLang)
    ? (headerLang as "en" | "de" | "fr" | "it" | "nl" | "cs" | "pl" | "hu" | "pt")
    : "en";

  return <RootDocument lang={lang}>{children}</RootDocument>;
}
