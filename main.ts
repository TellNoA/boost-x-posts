// Checks the list of X posts in POSTS.json, then hands it over to the output directory.
// Directories default to /bot and /output; override them with MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR.

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const FILE_NAME = 'POSTS.json';
const POST_COUNT = 4;
const URL_PREFIX = 'https://x.com/';

// Returns what is wrong with the parsed list, or null when it is fine.
function findProblem(posts: unknown): string | null {
  if (!Array.isArray(posts)) return 'expected a JSON array';
  if (posts.length !== POST_COUNT) return `expected ${POST_COUNT} URLs, found ${posts.length}`;
  const bad = posts.findIndex((post) => typeof post !== 'string' || !post.startsWith(URL_PREFIX) || !URL.canParse(post));
  return bad === -1 ? null : `entry ${bad + 1} is not a URL starting with ${URL_PREFIX}`;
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
