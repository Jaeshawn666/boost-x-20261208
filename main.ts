// Boost X Daily entry — make.fun (Node 22, standard library only).
//
// The entry is the four X posts themselves, not this program: four quotes
// from @SJW1250610, each answering a different @makefunai pool post and
// each carrying the make.fun play code. This program only hands in the
// list of those posts: it copies POSTS.json from the repository root to
// the output directory and exits 0. The house reads POSTS.json from the
// repository and the posts' counts from X; nothing written here is scored.
// POSTS.json lists the four quote posts in the order they were made.
//
// Run outside the grader's container with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
} catch (error) {
  console.error(`Could not copy POSTS.json out of ${botDir}: ${(error as Error).message}`);
  process.exit(1);
}
