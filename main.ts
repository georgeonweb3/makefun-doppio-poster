// Doppio poster entry: this program hands the gate the address of the X post.
// The post itself is the entry — an original poster about Doppio, posted publicly
// on X with the caption the brief asks for. The script only checks POST.json and
// places a copy where the gate looks for it, at /output/POST.json.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const repoRoot = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(repoRoot, 'POST.json'), 'utf8');
let post: { url?: unknown };
try {
  post = JSON.parse(raw) as { url?: unknown };
} catch {
  console.error('POST.json is not valid JSON');
  process.exit(1);
}

if (typeof post.url !== 'string' || !post.url.startsWith('https://x.com/')) {
  console.error('POST.json does not name a public X post URL');
  process.exit(1);
}

if (!/\/status\/\d+/.test(post.url)) {
  console.error('POST.json URL is not an X status link');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'POST.json'), JSON.stringify({ url: post.url }) + '\n');
console.log(`Entry post: ${post.url}`);
