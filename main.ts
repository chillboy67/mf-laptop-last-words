// Entry for make.fun bounty u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658.
// One line, at most 120 characters. The line is written verbatim
// to entry.txt in the output directory; no trailing newline, so the
// judged text is exactly the line below.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "Tell my charger I waited. Tell the unsaved document I tried. I am going to sleep now, forever, dramatically.");

// 108 characters. Written as a single literal so the output
// is byte-for-byte deterministic across runs.
