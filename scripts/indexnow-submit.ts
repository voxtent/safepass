/**
 * Submit live sitemap URLs to IndexNow so participating search engines
 * (Bing, Yandex, Seznam, Naver, and increasingly Google) recrawl them quickly.
 *
 * Source of truth: the deployed sitemap at `${SITE_URL}/sitemap.xml`
 * (https://safepass.pro/sitemap.xml in production) — not the local checkout.
 * That way the Action always notifies engines about what is actually live.
 *
 * Run AFTER a successful deploy (the URLs and the key file must be reachable):
 *   npm run indexnow
 *
 * The key file must be reachable at INDEXNOW_KEY_LOCATION, otherwise the
 * endpoint returns 403.
 */
import {
  INDEXNOW_KEY,
  INDEXNOW_KEY_LOCATION,
  SITE_URL,
} from "../shared/site.ts";

const ENDPOINT = "https://api.indexnow.org/indexnow";
const SITEMAP_URL = `${SITE_URL}/sitemap.xml`;

const host = new URL(SITE_URL).host;

function parseSitemapLocs(xml: string): string[] {
  const locs: string[] = [];
  const re = /<loc>\s*([^<\s]+)\s*<\/loc>/gi;
  let match: RegExpExecArray | null;
  while ((match = re.exec(xml)) !== null) {
    locs.push(match[1].trim());
  }
  return [...new Set(locs)];
}

function assertSameHost(urls: string[]): void {
  for (const url of urls) {
    let parsed: URL;
    try {
      parsed = new URL(url);
    } catch {
      throw new Error(`Invalid sitemap URL: ${url}`);
    }
    if (parsed.host !== host) {
      throw new Error(
        `Sitemap URL host mismatch: ${url} (expected host ${host})`,
      );
    }
  }
}

async function fetchText(url: string): Promise<{ status: number; body: string }> {
  const response = await fetch(url, {
    headers: { Accept: "application/xml,text/xml,text/plain,*/*" },
    redirect: "follow",
  });
  return { status: response.status, body: await response.text() };
}

async function loadLiveUrlList(): Promise<string[]> {
  console.log(`IndexNow: fetching live sitemap ${SITEMAP_URL}`);
  const { status, body } = await fetchText(SITEMAP_URL);

  if (status !== 200) {
    throw new Error(
      `Live sitemap returned HTTP ${status}. Deploy the site before running IndexNow.`,
    );
  }

  if (!body.includes("<urlset") && !body.includes("<sitemapindex")) {
    throw new Error(
      "Live sitemap response does not look like XML (missing <urlset>). Is the deploy healthy?",
    );
  }

  if (body.includes("<sitemapindex")) {
    throw new Error(
      "Sitemap index detected. Flatten to a single urlset or extend this script to follow child sitemaps.",
    );
  }

  const urls = parseSitemapLocs(body);
  if (urls.length === 0) {
    throw new Error("Live sitemap contained no <loc> entries.");
  }

  assertSameHost(urls);
  return urls;
}

async function assertKeyFileReachable(): Promise<void> {
  const { status, body } = await fetchText(INDEXNOW_KEY_LOCATION);
  if (status !== 200) {
    throw new Error(
      `IndexNow key file not reachable at ${INDEXNOW_KEY_LOCATION} (HTTP ${status}).`,
    );
  }
  if (body.trim() !== INDEXNOW_KEY) {
    throw new Error(
      `IndexNow key file content mismatch at ${INDEXNOW_KEY_LOCATION}.`,
    );
  }
  console.log(`IndexNow: key file OK at ${INDEXNOW_KEY_LOCATION}`);
}

async function submit(): Promise<void> {
  await assertKeyFileReachable();
  const urlList = await loadLiveUrlList();

  const payload = {
    host,
    key: INDEXNOW_KEY,
    keyLocation: INDEXNOW_KEY_LOCATION,
    urlList,
  };

  console.log(`IndexNow: submitting ${urlList.length} live URL(s) for ${host}`);
  for (const url of urlList) {
    console.log(`  - ${url}`);
  }

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  const body = await response.text();
  console.log(
    `IndexNow: submitted ${urlList.length} URL(s) for ${host} → HTTP ${response.status} ${response.statusText}`,
  );
  if (body.trim()) console.log(body.trim());

  // 200 = OK, 202 = accepted (queued). Anything else is a failure.
  if (response.status !== 200 && response.status !== 202) {
    console.error(
      "IndexNow rejected the request. Common causes: 403 = key file not reachable; 422 = URLs/host mismatch.",
    );
    process.exitCode = 1;
  }
}

submit().catch((error) => {
  console.error("IndexNow submission failed:", error);
  process.exitCode = 1;
});
