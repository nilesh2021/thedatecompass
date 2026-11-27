// Checks that every sitemap URL renders and every hreflang target on those pages resolves.
// Usage: node scripts/verify-seo.mjs [baseUrl]
const base = process.argv[2] ?? "http://localhost:3000";
const SITE = "https://www.thedatecompass.com";
const local = (url) => url.replace(SITE, base);
// Middleware forces https; mimic the production proxy header.
const init = { redirect: "manual", headers: { "x-forwarded-proto": "https" } };

const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const failures = [];
const hreflangTargets = new Map();
const pageLang = new Map();

for (const url of urls) {
  const res = await fetch(local(url), init);
  if (res.status !== 200) {
    failures.push(`sitemap ${url} -> ${res.status}`);
    continue;
  }
  const html = await res.text();
  pageLang.set(url, html.match(/<html[^>]*lang="([^"]+)"/)?.[1]);
  for (const m of html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/g)) {
    if (!hreflangTargets.has(m[2])) hreflangTargets.set(m[2], new Set());
    hreflangTargets.get(m[2]).add(url);
  }
}

for (const [target, sources] of hreflangTargets) {
  const res = await fetch(local(target), init);
  if (res.status !== 200) failures.push(`hreflang ${target} -> ${res.status} (from ${[...sources][0]})`);
  if (!urls.includes(target) && !urls.includes(target.replace(/\/$/, ""))) {
    failures.push(`hreflang target not in sitemap: ${target}`);
  }
}

console.log(`sitemap URLs: ${urls.length}, hreflang targets: ${hreflangTargets.size}`);
for (const path of ["/de", "/fr", "/dk", "/germany", "/de/fremdgehen69"]) {
  console.log(`lang ${path}: ${pageLang.get(`${SITE}${path}`)}`);
}
console.log(failures.length ? failures.join("\n") : "all OK");
process.exit(failures.length ? 1 : 0);
