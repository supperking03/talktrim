// Commits what a publish changed (guides, home pages, sitemap, llms.txt, drafts) and pushes.
//   node scripts/commit-topic-publish.mjs [--push] [--message "seo: …"]
import { spawnSync } from 'node:child_process';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const args = process.argv.slice(2);
const mi = args.indexOf('--message');
const message = mi >= 0 ? args[mi + 1] : 'seo: publish talking-video guide';

function git(gitArgs) {
  const r = spawnSync('git', ['-C', root, ...gitArgs], { encoding: 'utf8' });
  if (r.stdout) process.stdout.write(r.stdout);
  if (r.stderr) process.stderr.write(r.stderr);
  return r.status ?? 1;
}

let s = git(['add', '--all', '--', 'data', 'en', 'es', 'vi', 'index.html', 'sitemap.xml', 'llms.txt', 'robots.txt', 'site.webmanifest']);
if (s !== 0) process.exit(s);
s = git(['diff', '--cached', '--quiet']);
if (s === 0) {
  console.log('No staged changes after publish.');
  process.exit(0);
}
s = git(['commit', '-m', message]);
if (s !== 0) process.exit(s);
if (args.includes('--push')) process.exit(git(['push']));
