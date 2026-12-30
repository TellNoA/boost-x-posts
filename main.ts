// Checks the list of X posts in POSTS.json, then hands it over to the output directory.
// Directories default to /bot and /output; override them with MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR.

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const FILE_NAME = 'POSTS.json';
const MAX_POSTS = 4;
const URL_PREFIX = 'https://x.com/';

// Expects {"posts": [url, ...]}. Returns what is wrong with the parsed file, or null when it is fine.
function findProblem(data: unknown): string | null {
  if (typeof data !== 'object' || data === null || Array.isArray(data)) return 'expected a JSON object with a "posts" list';
  const posts = (data as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) return '"posts" must be a list of URLs';
  if (posts.length < 1 || posts.length > MAX_POSTS) return `expected 1 to ${MAX_POSTS} URLs in "posts", found ${posts.length}`;
  const bad = posts.findIndex((post) => typeof post !== 'string' || !post.startsWith(URL_PREFIX) || !URL.canParse(post));
  return bad === -1 ? null : `"posts" entry ${bad + 1} is not a URL starting with ${URL_PREFIX}`;
}

async function main(): Promise<void> {
  const source = join(process.env.MAKEFUN_BOT_DIR ?? '/bot', FILE_NAME);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

  const text = await readFile(source, 'utf8');
  const problem = findProblem(JSON.parse(text));
  if (problem) throw new Error(problem);

  // Write the original text back, so the output matches the input.
  await mkdir(outputDir, { recursive: true });
  await writeFile(join(outputDir, FILE_NAME), text);
}

try {
  await main();
} catch (err) {
  console.error(`${FILE_NAME}: ${err instanceof Error ? err.message : String(err)}`);
  process.exitCode = 1;
}
