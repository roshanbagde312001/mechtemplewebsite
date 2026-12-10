// IndexNow: tells Bing (and Yandex, Seznam, Naver) that URLs changed, so they recrawl sooner. Google does not use
// IndexNow; for Google submit the sitemap in Search Console (seo-reports/GOOGLE_SEARCH_CONSOLE_SETUP.md).
//
// The key file public/<key>.txt is deployed at https://www.primptech.com/<key>.txt, which proves ownership.
// Only notify after the changed pages are live, and only for pages that really changed.
//
// Usage:
//   npx tsx scripts/indexnow.ts /resources/new-guide /services        # dry run: checks the URLs, sends nothing
//   npx tsx scripts/indexnow.ts --all                                  # dry run for every sitemap URL
//   npx tsx scripts/indexnow.ts --submit /resources/new-guide          # really notifies IndexNow
import fs from 'node:fs';
import path from 'node:path';

const HOST = 'www.primptech.com';
const ORIGIN = `https://${HOST}`;
const args = process.argv.slice(2);
const submit = args.includes('--submit');

const keyFile = fs.readdirSync('public').find((file) => /^[a-f0-9]{32}\.txt$/.test(file));
if (!keyFile) { console.error('No IndexNow key file (public/<32 hex>.txt) found.'); process.exit(1); }
const key = fs.readFileSync(path.join('public', keyFile), 'utf8').trim();

const sitemapUrls = async () => [...(await (await fetch(`${ORIGIN}/sitemap.xml`)).text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const urls = args.includes('--all')
  ? await sitemapUrls()
  : args.filter((a) => !a.startsWith('--')).map((a) => (a.startsWith('http') ? a : ORIGIN + (a.startsWith('/') ? a : `/${a}`)));
if (!urls.length) { console.error('Give the changed paths, or --all.'); process.exit(1); }

let ok = true;
const live = await fetch(`${ORIGIN}/${keyFile}`);
if (!live.ok || (await live.text()).trim() !== key) { console.error(`Key file is not live at ${ORIGIN}/${keyFile}: deploy first.`); ok = false; }
for (const url of urls) {
  if (new URL(url).host !== HOST) { console.error(`Not on ${HOST}: ${url}`); ok = false; continue; }
  const response = await fetch(url, { redirect: 'manual' });
  if (response.status !== 200) { console.error(`${response.status} ${url} (only live 200 pages can be submitted)`); ok = false; }
  else console.log(`200 ${url}`);
}
if (!ok) process.exit(1);

if (!submit) { console.log(`\nDry run: ${urls.length} URL(s) checked, nothing sent. Add --submit to notify IndexNow.`); process.exit(0); }
const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation: `${ORIGIN}/${keyFile}`, urlList: urls }),
});
// 200 = received, 202 = received and key validation pending; 403 = key not valid; 422 = URLs do not match the host.
console.log(`IndexNow responded ${response.status} ${response.statusText}`);
process.exit(response.status === 200 || response.status === 202 ? 0 : 1);
