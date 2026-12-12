// The Funniest One-Line Thing Your Laptop Said Before Dying.
// A dramatic farewell to the charger and the unsaved document.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });

const line =
  'Tell my charger I waited. Tell the unsaved document I tried. I am going to sleep now, forever, dramatically.';

writeFileSync(outDir + '/entry.txt', line);

// Under 120 characters, punchline in the last word: dramatically.
