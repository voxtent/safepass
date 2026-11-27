#!/usr/bin/env node
// SafePass.pro – crawler's-eye check. Fetches every URL in the sitemap WITHOUT running JavaScript
// (exactly what Google/Bing/AI crawlers see first) and fails if a page ships the 404 template,
// has no real H1, a duplicate title, no JSON-LD, or a wrong status code.
//
// Usage:  node scripts/check-prerender.mjs [https://safepass.pro]
// Run it after every deploy (or in CI against a preview URL). Exit code 1 = something to fix.

const base = (process.argv[2] || "https://safepass.pro").replace(/\/$/, "");
const UA = "Mozilla/5.0 (compatible; SafePassPrerenderCheck/1.0)";

const text = async (url) => {
  const r = await fetch(url, { headers: { "user-agent": UA }, redirect: "manual" });
  return { status: r.status, body: await r.text() };
};

const pick = (re, s) => (s.match(re)?.[1] ?? "").replace(/<[^>]+>/g, "").trim();

const { body: sm } = await text(`${base}/sitemap.xml`);
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace("https://safepass.pro", base));
console.log(`Checking ${urls.length} URLs from ${base}/sitemap.xml\n`);

const titles = new Map();
let failures = 0;

for (const url of urls) {
  const { status, body } = await text(url);
  const title = pick(/<title[^>]*>([\s\S]*?)<\/title>/i, body);
  const h1 = pick(/<h1[^>]*>([\s\S]*?)<\/h1>/i, body);
  const words = body.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  const problems = [];
  if (status !== 200) problems.push(`status ${status}`);
  if (/404 Page Not Found|doesn['’]t exist or has been moved/i.test(body)) problems.push("ships the 404 template (soft 404)");
  if (!h1) problems.push("no <h1> in raw HTML");
  if (!/application\/ld\+json/i.test(body)) problems.push("no JSON-LD");
  if (words < 250) problems.push(`thin raw HTML (${words} words)`);
  if (titles.has(title)) problems.push(`duplicate title with ${titles.get(title)}`);
  titles.set(title, url);
  if (problems.length) failures++;
  console.log(`${problems.length ? "✗" : "✓"} ${url}\n    h1: ${h1 || "—"}\n    ${problems.join("; ") || "ok"}`);
}

// A made-up URL must return a real 404 status, not 200.
const junk = await text(`${base}/this-page-should-not-exist-${Date.now()}`);
if (junk.status !== 404) {
  failures++;
  console.log(`✗ unknown URLs return ${junk.status}, should be 404`);
} else console.log("✓ unknown URLs return 404");

console.log(`\n${failures ? `${failures} problem page(s)` : "All clear"}`);
process.exit(failures ? 1 : 0);
