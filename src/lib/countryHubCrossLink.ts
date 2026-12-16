/** Crawlable hub targets for “Compare more …” blocks and breadcrumbs. */

export type HubCrossLinkConfig = {
  hubPath: `/${string}`;
  navLabel: string;
  compareRegion: string;
  anchorText: string;
};

export const HUB_CROSS_LINKS = {
  usa: {
    hubPath: "/usa",
    navLabel: "USA",
    compareRegion: "USA",
    anchorText: "adult dating sites in the USA",
  },
  uk: {
    hubPath: "/uk",
    navLabel: "UK",
    compareRegion: "UK",
    anchorText: "adult dating sites in the UK",
  },
  canada: {
    hubPath: "/canada",
    navLabel: "Canada",
    compareRegion: "Canada",
    anchorText: "adult dating sites in Canada",
  },
  australia: {
    hubPath: "/australia",
    navLabel: "Australia",
    compareRegion: "Australia",
    anchorText: "adult dating sites in Australia",
  },
  germany: {
    hubPath: "/germany",
    navLabel: "Germany",
    compareRegion: "Germany",
    anchorText: "adult dating sites in Germany",
  },
  france: {
    hubPath: "/france",
    navLabel: "France",
    compareRegion: "France",
    anchorText: "adult dating sites in France",
  },
  denmark: {
    hubPath: "/denmark",
    navLabel: "Denmark",
    compareRegion: "Denmark",
    anchorText: "adult dating sites in Denmark",
  },
} as const satisfies Record<string, HubCrossLinkConfig>;

const HUB_PATH_TO_KEY: Record<string, keyof typeof HUB_CROSS_LINKS> = {
  "/usa": "usa",
  "/uk": "uk",
  "/canada": "canada",
  "/australia": "australia",
  "/germany": "germany",
  "/france": "france",
  "/denmark": "denmark",
};

const PREFIX_TO_HUB_KEY: Record<string, keyof typeof HUB_CROSS_LINKS> = {
  usa: "usa",
  uk: "uk",
  canada: "canada",
  australia: "australia",
  germany: "germany",
  france: "france",
  denmark: "denmark",
};

export function getHubCrossLink(hubPath: string): HubCrossLinkConfig | null {
  const key = HUB_PATH_TO_KEY[hubPath];
  return key ? HUB_CROSS_LINKS[key] : null;
}

export function resolveHubCrossLink(input: {
  hubHref?: string | null;
  path?: string;
}): HubCrossLinkConfig | null {
  if (input.hubHref) {
    const fromHref = getHubCrossLink(input.hubHref);
    if (fromHref) return fromHref;
  }
  if (input.path) {
    const segment = input.path.replace(/^\//, "").split("/")[0]?.toLowerCase();
    if (segment && segment in PREFIX_TO_HUB_KEY) {
      return HUB_CROSS_LINKS[PREFIX_TO_HUB_KEY[segment]];
    }
  }
  return null;
}