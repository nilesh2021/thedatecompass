/** Preview bots, crawlers, scrapers, and HTTP clients that must not count as affiliate clicks. */
const BOT_UA =
  /bot|crawl|spider|slurp|mediapartners|adsbot|bingpreview|facebookexternalhit|facebot|twitterbot|linkedinbot|pinterest|whatsapp|telegrambot|discordbot|slackbot|applebot|duckduckbot|yandex|baidu|semrush|ahrefs|mj12bot|dotbot|petalbot|bytespider|gptbot|claudebot|anthropic|headlesschrome|phantomjs|playwright|puppeteer|selenium|python-requests|httpx|aiohttp|curl|wget|go-http-client|axios|node-fetch|java\/|libwww-perl|okhttp/i;

const PREFETCH_HEADER_CHECKS: ReadonlyArray<{
  name: string;
  matches: (value: string) => boolean;
}> = [
  { name: "purpose", matches: (value) => value.includes("prefetch") },
  { name: "sec-purpose", matches: (value) => value.includes("prefetch") },
  { name: "x-purpose", matches: (value) => value.includes("preview") },
  { name: "x-moz", matches: (value) => value.includes("prefetch") },
];

export function isGoBotUserAgent(userAgent: string | null | undefined): boolean {
  const ua = userAgent?.trim() ?? "";
  return ua.length > 0 && BOT_UA.test(ua);
}

export function isMissingGoUserAgent(
  userAgent: string | null | undefined,
): boolean {
  return (userAgent?.trim() ?? "").length === 0;
}

export function isGoPrefetchRequest(headers: Headers): boolean {
  return PREFETCH_HEADER_CHECKS.some(({ name, matches }) => {
    const value = headers.get(name)?.trim().toLowerCase() ?? "";
    return value.length > 0 && matches(value);
  });
}

/** HEAD, prefetch, and empty User-Agent requests should not redirect. */
export function shouldSkipGoRedirect(request: Request): boolean {
  if (request.method.toUpperCase() === "HEAD") return true;
  if (isMissingGoUserAgent(request.headers.get("user-agent"))) return true;
  return isGoPrefetchRequest(request.headers);
}
