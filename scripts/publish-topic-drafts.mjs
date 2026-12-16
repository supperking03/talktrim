// Moves the best drafts into data/topics.json (the site's list of guides) and rebuilds.
//   node scripts/publish-topic-drafts.mjs [--min-score=65] [--max=2] [--max-per-language=1]
//        [--languages=en,vi] [--draft=data/topic-bot/drafts/DATE.json] [--build] [--dry-run]
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const draftsDir = path.join(root, 'data', 'topic-bot', 'drafts');
const topicsPath = path.join(root, 'data', 'topics.json');
const args = process.argv.slice(2);
const arg = (name, fallback) => args.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? fallback;
const minScore = Number(arg('min-score', 65));
const max = Number(arg('max', 2));
const maxPerLang = Number(arg('max-per-language', max));
const langs = new Set(arg('languages', 'en,vi').split(','));
const dryRun = args.includes('--dry-run');

const draftFile = arg('draft')
  ? path.resolve(root, arg('draft'))
  : path.join(draftsDir, fs.readdirSync(draftsDir).filter((f) => f.endsWith('.json')).sort().at(-1) ?? 'missing.json');
if (!fs.existsSync(draftFile)) {
  console.log(`No draft file found in ${draftsDir}`);
  process.exit(0);
}
const draft = JSON.parse(fs.readFileSync(draftFile, 'utf8'));
const topics = JSON.parse(fs.readFileSync(topicsPath, 'utf8'));
const taken = new Set(topics.map((t) => `${t.lang}:${t.slug}`));

const perLang = new Map();
const picked = [];
for (const c of [...draft.candidates].sort((a, b) => b.score - a.score)) {
  if (c.score < minScore || !langs.has(c.lang) || taken.has(`${c.lang}:${c.slug}`)) continue;
  if ((perLang.get(c.lang) ?? 0) >= maxPerLang) continue;
  picked.push(c);
  perLang.set(c.lang, (perLang.get(c.lang) ?? 0) + 1);
  taken.add(`${c.lang}:${c.slug}`);
  if (picked.length >= max) break;
}

if (!picked.length) {
  console.log(`No publishable drafts. minScore=${minScore} max=${max} languages=${[...langs].join(',')} draft=${draftFile}`);
  process.exit(0);
}

console.log(`Publishable drafts: ${picked.length}`);
for (const c of picked) console.log(`- [${c.lang}] ${c.title} (${c.score}) -> ${c.slug}`);
if (dryRun) process.exit(0);

const date = new Date().toISOString().slice(0, 10);
for (const c of picked) {
  topics.push({ lang: c.lang, slug: c.slug, intent: c.intent, tool: c.tool, title: c.title, keyword: c.keyword, score: c.score, date });
}
fs.writeFileSync(topicsPath, `${JSON.stringify(topics, null, 2)}\n`);

if (args.includes('--build')) {
  const r = spawnSync(process.execPath, ['scripts/build-site.mjs'], { cwd: root, stdio: 'inherit' });
  process.exit(r.status ?? 1);
}
