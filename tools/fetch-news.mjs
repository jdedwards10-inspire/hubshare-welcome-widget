// Fetches the latest headlines from an RSS feed and writes news.json for the welcome page.
// Runs in GitHub Actions (see .github/workflows/news.yml); no dependencies.
// Usage: node tools/fetch-news.mjs [feedUrl] [outFile]
import { writeFileSync } from 'node:fs';

const FEED = process.argv[2] ?? 'https://www.accountingtoday.com/feed?rss=true';
const OUT = process.argv[3] ?? 'news.json';
const SOURCE = 'Accounting Today';
const MAX = 6;

const decode = (s) => s
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
  .replace(/\s+/g, ' ').trim();
const tag = (block, name) => { const m = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, 'i')); return m ? decode(m[1]) : ''; };

const res = await fetch(FEED, { headers: { 'User-Agent': 'Mozilla/5.0 (welcome-widget news fetcher)' } });
if (!res.ok) throw new Error(`Feed returned HTTP ${res.status}`);
const xml = await res.text();
const items = [...xml.matchAll(/<item[\s>][\s\S]*?<\/item>/gi)].slice(0, MAX).map(([block]) => {
  const date = new Date(tag(block, 'pubDate'));
  return { title: tag(block, 'title'), link: tag(block, 'link'), published: isNaN(date) ? null : date.toISOString() };
}).filter((i) => i.title && /^https?:\/\//.test(i.link));
if (!items.length) throw new Error('No headlines found in feed');

writeFileSync(OUT, JSON.stringify({ source: SOURCE, updated: new Date().toISOString(), items }, null, 2) + '\n');
console.log(`Wrote ${items.length} headlines to ${OUT}`);
