import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POST_URL_PATTERN =
  /^https:\/\/(?:x\.com|twitter\.com)\/[A-Za-z0-9_]{1,15}\/status\/(\d+)\/?(?:[?#].*)?$/;

function fail(reason: string): never {
  console.error(`main.ts: ${reason}`);
  process.exit(1);
}

function directoryFromEnv(name: string, fallback: string): string {
  const value = process.env[name]?.trim();
  return value ? value : fallback;
}

function main(): void {
  const botDir = directoryFromEnv("MAKEFUN_BOT_DIR", "/bot");
  const outputDir = directoryFromEnv("MAKEFUN_OUTPUT_DIR", "/output");
  const sourcePath = join(botDir, "POSTS.json");
  const destinationPath = join(outputDir, "POSTS.json");

  let raw: Buffer;
  try {
    raw = readFileSync(sourcePath);
  } catch {
    fail(`cannot read POSTS.json from ${botDir}`);
  }

  if (raw.length === 0 || raw.toString("utf8").trim() === "") {
    fail("POSTS.json is empty");
  }

  let parsed: unknown;
  try {
    // Tolerate a UTF-8 BOM when validating; the copy below still
    // writes the original bytes unchanged.
    parsed = JSON.parse(raw.toString("utf8").replace(/^\uFEFF/, ""));
  } catch {
    fail("POSTS.json is not valid JSON");
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    fail("POSTS.json must contain a JSON object");
  }

  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail("POSTS.json must contain a posts array");
  }
  if (posts.length < 1 || posts.length > 4) {
    fail("posts must contain between 1 and 4 entries");
  }

  const seenStatusIds = new Set<string>();
  for (const post of posts) {
    if (typeof post !== "string") {
      fail("every entry in posts must be a string URL");
    }
    const match = POST_URL_PATTERN.exec(post.trim());
    if (match === null) {
      fail(`invalid X post URL: ${post}`);
    }
    const statusId = match[1];
    if (seenStatusIds.has(statusId)) {
      fail(`duplicate status id: ${statusId}`);
    }
    seenStatusIds.add(statusId);
  }

  try {
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(destinationPath, raw);
  } catch {
    fail(`cannot write POSTS.json to ${outputDir}`);
  }
}

main();
