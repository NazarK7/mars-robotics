// scripts/indexnow.mjs — submit every URL in the live sitemap to IndexNow (Bing, Yandex, Seznam, Naver...).
// Run from your PC after a deploy that changes content:  node scripts/indexnow.mjs
// Requires Node 18+ (global fetch) and public/337af91dc6f71be09eb22abc697da93c.txt already deployed.

const HOST = "marsroboticsystems.com"; // dominio canonico (www fa redirect 308 qui)
const KEY = "337af91dc6f71be09eb22abc697da93c";
const SITEMAP = `https://${HOST}/sitemap-index.xml`;

const locs = (xml) =>
  [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);

async function collect(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Sitemap ${url}: HTTP ${res.status}`);
  const xml = await res.text();
  if (xml.includes("<sitemapindex")) {
    const nested = await Promise.all(locs(xml).map(collect));
    return nested.flat();
  }
  return locs(xml);
}

// Fail fast if the key file is not live yet: IndexNow would reject the batch (403).
const keyRes = await fetch(`https://${HOST}/${KEY}.txt`);
if (!keyRes.ok || (await keyRes.text()).trim() !== KEY) {
  console.error("Key file missing or wrong on the live site: deploy public/<key>.txt first.");
  process.exit(1);
}

const urlList = [...new Set(await collect(SITEMAP))].filter((u) =>
  u.startsWith(`https://${HOST}/`),
);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList,
  }),
});

// 200/202 = accepted; 400 bad format; 403 key not valid; 422 URLs not matching host; 429 too many requests
console.log(`IndexNow: HTTP ${res.status} — ${urlList.length} URL inviati`);
if (!res.ok && res.status !== 202) process.exit(1);
