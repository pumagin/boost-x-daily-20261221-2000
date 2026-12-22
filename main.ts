// Entry program for boost-x-daily-20261221-2000.
//
// The scored work is the set of X posts listed in POSTS.json; the house
// reads that file from the repository and reads the posts themselves.
// This program's only job is to validate the list's shape and copy it,
// byte-for-byte deterministic, into the output directory. It never
// deletes the output directory: the grader mounts it as a volume.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_POSTS = 4;
// Every post in this entry is published by the same X account.
const POST_URL = /^https:\/\/x\.com\/pumagin\/status\/(\d+)(?:[?#].*)?$/;

function fail(message: string): never {
  console.error(`POSTS.json: ${message}`);
  process.exit(1);
}

function loadPosts(botDir: string): string[] {
  const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    fail("file is not valid JSON");
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail('expected an object of the form {"posts": ["https://x.com/pumagin/status/<id>", ...]}');
  }
  const posts = (parsed as Record<string, unknown>).posts;
  if (!Array.isArray(posts)) {
    fail('"posts" must be an array of post URLs');
  }
  if (posts.length > MAX_POSTS) {
    fail(`at most ${MAX_POSTS} posts may be listed, got ${posts.length}`);
  }
  const seenIds = new Set<string>();
  for (const item of posts) {
    if (typeof item !== "string") {
      fail("every entry in \"posts\" must be a string URL");
    }
    const match = POST_URL.exec(item);
    if (!match) {
      fail(`"${item}" is not an https://x.com/pumagin/status/<id> address`);
    }
    if (seenIds.has(match[1])) {
      fail(`post ${match[1]} is listed more than once`);
    }
    seenIds.add(match[1]);
  }
  return posts as string[];
}

function main(): void {
  const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const posts = loadPosts(botDir);
  if (posts.length === 0) {
    // Placeholder state: the quotes are drafted but not posted yet, so
    // there are no real post addresses to list. This is not an error;
    // the list is filled in once the posts are live on X.
    console.error("POSTS.json is still a placeholder: no real X posts listed yet.");
  }
  mkdirSync(outputDir, { recursive: true });
  // Fixed key order and indentation: both grader runs write identical
  // bytes for the same POSTS.json, whatever its original formatting.
  const bytes = JSON.stringify({ posts }, null, 2) + "\n";
  writeFileSync(join(outputDir, "POSTS.json"), bytes);
  console.error(`wrote ${posts.length} post(s) to ${join(outputDir, "POSTS.json")}`);
}

main();
