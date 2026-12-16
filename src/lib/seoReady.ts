import type { Metadata } from "next";

export type SeoReadyFlag = { ready: boolean };

/** Robots for SEO template pages: ready=false → noindex,follow. */
export function seoRobots(ready: boolean): Metadata["robots"] {
  return {
    index: ready,
    follow: true,
    googleBot: {
      index: ready,
      follow: true,
    },
  };
}

export function filterReady<T extends SeoReadyFlag>(items: readonly T[]): T[] {
  return items.filter((item) => item.ready);
}
