// Research pass: what do people search for around editing talking videos?
// Google Suggest + YouTube search per market → intent × tool topics → scored drafts.
//   node scripts/run-topic-bot.mjs [--limit=12] [--languages=en,vi]
import fs from 'node:fs';
import path from 'node:path';

import { classify, guideTitle, plain, slugify, TOOLS } from './lib/content.mjs';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const botDir = path.join(root, 'data', 'topic-bot');
const draftsDir = path.join(botDir, 'drafts');
const args = process.argv.slice(2);
const arg = (name, fallback) => args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? fallback;
const limit = Number(arg('limit', 12));
const languages = arg('languages', 'en,vi').split(',').map((s) => s.trim()).filter(Boolean);

const { markets } = JSON.parse(fs.readFileSync(path.join(botDir, 'seeds.json'), 'utf8'));
const topics = JSON.parse(fs.readFileSync(path.join(root, 'data', 'topics.json'), 'utf8'));
const published = new Set(topics.map((t) => `${t.lang}:${t.slug}`));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function fetchText(url, timeout = 10000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeout);
  try {
    const res = await fetch(url, { signal: ctrl.signal, headers: { 'user-agent': 'Mozilla/5.0 TalkTrimTopicBot/1.0' } });
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

async function suggest(q, market) {
  const url = `https://suggestqueries.google.com/complete/search?client=firefox&hl=${encodeURIComponent(market.hl)}&gl=${encodeURIComponent(market.gl)}&q=${encodeURIComponent(q)}`;
  const payload = JSON.parse(await fetchText(url));
  return (payload[1] || []).map(String);
}

async function youtube(q) {
  const html = await fetchText(`https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`, 12000);
  const titles = new Set();
  for (const m of html.matchAll(/"title":\{"runs":\[\{"text":"([^"]{8,160})"\}\]/g)) titles.add(m[1]);
  return [...titles].slice(0, 30);
}

const candidates = new Map();
let asked = 0;
let failed = 0;

function add(lang, text, source) {
  const hit = classify(text);
  if (!hit) return;
  const key = `${lang}:${hit.intent}:${hit.tool ?? ''}`;
  const c = candidates.get(key) ?? { lang, ...hit, google: 0, youtube: 0, queries: new Set() };
  if (source === 'google') c.google += 1;
  else c.youtube += 1;
  if (source === 'google') c.queries.add(text);
  candidates.set(key, c);
}

for (const lang of languages) {
  const market = markets[lang];
  if (!market?.enabled) continue;
  const seen = new Set();
  for (const q of market.queries) {
    for (const tpl of market.suggestTemplates) {
      const query = tpl.replace('{query}', q);
      asked += 1;
      try {
        for (const s of await suggest(query, market)) {
          const p = plain(s);
          if (seen.has(p)) continue;
          seen.add(p);
          add(lang, s, 'google');
        }
      } catch (e) {
        failed += 1;
      }
      await sleep(150);
    }
  }
  for (const q of market.youtubeQueries ?? []) {
    try {
      for (const title of await youtube(q)) add(lang, title, 'youtube');
    } catch (e) {
      failed += 1;
    }
    await sleep(400);
  }
}

// Demand: how many distinct suggestions land on the topic. A named editor or platform is a
// sharper long-tail page than a bare intent, so it scores a little more once it has demand.
const scored = [...candidates.values()].map((c) => {
  const title = guideTitle(c.lang, c.intent, c.tool);
  const slug = slugify(title);
  const demand = Math.min(c.google, 8) * 6;
  const signal = Math.min(c.youtube, 5) * 3;
  const specific = c.tool && !['ai', 'free', 'online'].includes(c.tool) ? 8 : 0;
  const score = Math.min(100, 30 + demand + signal + specific);
  const queries = [...c.queries];
  return {
    lang: c.lang,
    intent: c.intent,
    tool: c.tool,
    title,
    slug,
    // the most common phrasing doubles as the page's keyword
    keyword: queries.sort((a, b) => a.length - b.length)[0] ?? title,
    score,
    google: c.google,
    youtube: c.youtube,
    queries: queries.slice(0, 8),
  };
});

const fresh = scored.filter((c) => !published.has(`${c.lang}:${c.slug}`)).sort((a, b) => b.score - a.score);
const top = fresh.slice(0, limit);

const date = new Date().toISOString().slice(0, 10);
fs.mkdirSync(draftsDir, { recursive: true });
const jsonPath = path.join(draftsDir, `${date}.json`);
const mdPath = path.join(draftsDir, `${date}.md`);
fs.writeFileSync(jsonPath, `${JSON.stringify({ date, asked, failed, candidates: top }, null, 2)}\n`);
fs.writeFileSync(
  mdPath,
  [
    `# Topic drafts ${date}`,
    '',
    `Suggest queries: ${asked} (${failed} failed). Topics found: ${scored.length}, new: ${fresh.length}.`,
    '',
    ...top.map((c) =>
      [
        `## [${c.lang}] ${c.title}`,
        `- Slug: ${c.slug}`,
        `- Score: ${c.score} (google ${c.google}, youtube ${c.youtube})`,
        `- Intent / tool: ${c.intent} / ${c.tool ? TOOLS[c.tool].name : '-'}`,
        `- Searches: ${c.queries.join(' · ') || '-'}`,
        '',
      ].join('\n'),
    ),
  ].join('\n'),
);

console.log(`Asked ${asked} suggest queries (${failed} failed); ${scored.length} topics, ${fresh.length} new.`);
console.log(`Drafts: ${mdPath}`);
for (const c of top) console.log(`- [${c.lang}] ${c.title} (${c.score})`);
if (top.length) console.log(`Top candidate: [${top[0].lang}] ${top[0].title} (${top[0].score})`);
if (asked && failed === asked) process.exit(2);
