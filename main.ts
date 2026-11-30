// Entry program for boost-x-daily-20261129-2300 (Node 22, standard library only).
//
// The entry itself is four quote posts on X by @CepptyF, each quoting a
// different @makefunai pool post, listed in POSTS.json at the repo root.
// This program only validates that list and copies it to the output
// directory, then exits 0. Nothing it writes is scored: the house reads
// POSTS.json from the repository and the posts' counts from X directly.
//
// Quoted pool posts (for the record, all above the bounty floor
// 2126921423385944263):
//   1. 2127188623317664123 -> pool 2127165006102057234 (best game)
//   2. 2127189311363956853 -> pool 2127164702958498053 (Suika)
//   3. 2127454816855371963 -> pool 2127104272399556754 (TikTok ads)
//   4. 2127455674913448026 -> pool 2127104047454748981 (Fastlane)
// Play code carried in every post's own words: makefun-puffin-mulberry-robot
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// A post address as X shows it: https://x.com/<handle>/status/<id>
// (twitter.com, www./mobile. prefixes and /i/web/status/<id> read the same).
const STATUS_PATTERN =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([^/]+)\/status\/(\d+)$/;

function fail(message: string): never {
  console.error(`entry invalid: ${message}`);
  process.exit(1);
}

interface ParsedPost {
  url: string;
  handle: string;
  statusId: string;
}

function parsePost(raw: unknown): ParsedPost {
  if (typeof raw !== 'string') {
    fail('every entry in "posts" must be a string URL');
  }
  const match = STATUS_PATTERN.exec(raw);
  if (match === null) {
    fail(`not an X status URL: ${raw}`);
  }
  return { url: raw, handle: match[3], statusId: match[4] };
}

function loadPosts(): ParsedPost[] {
  let text: string;
  try {
    text = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
  } catch (err) {
    fail(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  }
  let data: unknown;
  try {
    data = JSON.parse(text!);
  } catch (err) {
    fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  }
  if (typeof data !== 'object' || data === null || !Array.isArray((data as { posts?: unknown }).posts)) {
    fail('POSTS.json must be an object of the list form {"posts": [...]}');
  }
  const rawPosts = (data as { posts: unknown[] }).posts;
  if (rawPosts.length < 1 || rawPosts.length > 4) {
    fail(`expected 1 to 4 posts, found ${rawPosts.length}`);
  }
  const posts = rawPosts.map(parsePost);
  const handles = new Set(posts.map((p) => p.handle.toLowerCase()));
  if (handles.size !== 1) {
    fail('all posts must come from one X account');
  }
  const ids = new Set(posts.map((p) => p.statusId));
  if (ids.size !== posts.length) {
    fail('each post must be listed once');
  }
  return posts;
}

const posts = loadPosts();

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  fail(`POSTS.json could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
}

// Deterministic summary: same input bytes always print this same line.
console.log(`posts: ${posts.length}, handle: ${posts[0].handle}`);
