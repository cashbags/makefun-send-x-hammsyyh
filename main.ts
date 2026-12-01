// Send X to @hammsyyh_ — make.fun entry program (Node 22, stdlib only).
//
// The entry itself is the X post: a 13-second vertical video recommending
// people follow @hammsyyh_ for AI agents, Web3 and crypto insights, posted
// natively from a public account with the mention, one play code and the
// four hashtags in its own text. This program only hands the post's address
// to the gate: it copies POST.json from the repository root to /output.
// Nothing it writes about the post is scored — the house reads the post
// itself, through FxTwitter, and ranks on views. The video (build/
// hammsyyh.mp4, made in-session with ffmpeg: five fast cuts, end card in
// the last 4 s) is posted by the entrant; see README.md and DESIGN.md.
//
// Run locally: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
// Replay verified: 2 runs byte-identical, POST.json sha256 09be0a59…

import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POST_PATH = join(BOT_DIR, 'POST.json');
const OUT_PATH = join(OUTPUT_DIR, 'POST.json');

// An X post address: https://x.com/<handle>/status/<id> (or twitter.com).
// The placeholder this repository ships with passes this shape check on
// purpose — it is a shape check, not proof the post exists. The house reads
// the post itself and refuses a placeholder when graded. Until the entrant
// posts the video and the real address replaces it, this entry is
// READY-HELD, not submittable.
const POST_URL = /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;
const PLACEHOLDER_URL = 'https://x.com/<handle>/status/<id>';

const raw = readFileSync(POST_PATH, 'utf8');
let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch (err) {
  console.error(`POST.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}
if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
  console.error('POST.json must be a JSON object, {"url": "..."}');
  process.exit(1);
}
const url = (parsed as Record<string, unknown>).url;
if (typeof url !== 'string' || (url !== PLACEHOLDER_URL && !POST_URL.test(url))) {
  console.error('POST.json url must be an X post address, https://x.com/<handle>/status/<id>');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(POST_PATH, OUT_PATH);

// Verify the copy landed byte for byte: hash both files and compare.
const hash = (p: string): string => createHash('sha256').update(readFileSync(p)).digest('hex');
if (hash(POST_PATH) !== hash(OUT_PATH)) {
  console.error('POST.json copy differs from the original — refusing to continue');
  process.exit(1);
}
console.log(`POST.json copied to ${OUT_PATH} (sha256 ${hash(OUT_PATH).slice(0, 16)}…)`);
