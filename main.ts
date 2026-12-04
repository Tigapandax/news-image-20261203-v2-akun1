// news-image-20261203 entry, second edition (Node 22, standard library only).
//
// The entry is the broadsheet front page held in entry.png: "THE WORLD IN
// ONE DAY — Thursday 3 December 2026". Thirty-one sourced stories are
// summed up on one 1024x1024 page: three lead panels (the Kyiv mall
// strike, November's first month past 2°C, Kim Jong Un's Beijing visit
// ending), ten further illustrated panels, a pinned world map, eighteen
// one-line briefs, and a "Thursday in numbers" strip. The four largest
// scenes are AI-generated editorial illustrations; the nine smaller
// scenes and the map are drawn programmatically, and all type is set in
// code. The composed page is saved as entry.png (about 390 KB).
//
// This program copies entry.png to /output/entry.png. The copy is
// byte-for-byte, so repeated runs hand in identical output. No network.
//
// Local run outside the grader:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, renameSync, statSync } from 'node:fs';
import { join } from 'node:path';

const LIMITS = { bytes: 1_048_576, width: 1024, height: 1024 };

const sourceUrl = new URL('./entry.png', import.meta.url);
// An empty MAKEFUN_OUTPUT_DIR counts as unset: some runners export the
// variable blank, and joining '' would silently write into the cwd.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const destination = join(outDir, 'entry.png');

// Write atomically: copy to a temp file in the same directory, then
// rename over the destination. A reader (or a second run) therefore
// only ever sees either the old complete file or the new complete
// file, never a half-copied PNG.
mkdirSync(outDir, { recursive: true });
const staging = join(outDir, `.entry.png.tmp-${process.pid}`);
copyFileSync(sourceUrl, staging);
renameSync(staging, destination);

const facts = describePicture(sourceUrl);
console.log(
  facts.size
    ? `entry.png -> ${destination} (${facts.bytes} bytes, ${facts.size.width}x${facts.size.height})`
    : `entry.png -> ${destination} (${facts.bytes} bytes, size unreadable)`,
);

// Mirror the sealed scorer's picture gate on stderr. The copy above runs
// either way; these warnings exist so a refused picture is caught in a
// local run instead of after submission.
for (const problem of gateProblems(facts)) {
  console.error(`gate warning: ${problem}`);
}

interface PictureFacts {
  bytes: number;
  size: { width: number; height: number } | null;
}

function describePicture(file: URL): PictureFacts {
  const bytes = statSync(file).size;
  const head = readFileSync(file).subarray(0, 65_536);
  return { bytes, size: readPictureSize(head) };
}

function gateProblems(facts: PictureFacts): string[] {
  const problems: string[] = [];
  if (facts.bytes > LIMITS.bytes) {
    problems.push(`entry.png is ${facts.bytes} bytes, over the ${LIMITS.bytes}-byte cap`);
  }
  if (facts.size === null) {
    problems.push('entry.png is not a PNG or JPEG whose dimensions can be read');
  } else {
    if (facts.size.width > LIMITS.width) {
      problems.push(`entry.png is ${facts.size.width}px wide, over the ${LIMITS.width}px cap`);
    }
    if (facts.size.height > LIMITS.height) {
      problems.push(`entry.png is ${facts.size.height}px tall, over the ${LIMITS.height}px cap`);
    }
  }
  return problems;
}

// Read pixel dimensions from a PNG IHDR chunk or a JPEG start-of-frame
// segment. Returns null for anything else.
function readPictureSize(b: Uint8Array): { width: number; height: number } | null {
  const u16 = (at: number): number => (b[at]! << 8) | b[at + 1]!;
  const u32 = (at: number): number =>
    ((b[at]! << 24) | (b[at + 1]! << 16) | (b[at + 2]! << 8) | b[at + 3]!) >>> 0;

  const pngSignature = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  const isPng = b.length >= 24 && pngSignature.every((v, i) => b[i] === v);
  if (isPng && String.fromCharCode(...b.subarray(12, 16)) === 'IHDR') {
    return { width: u32(16), height: u32(20) };
  }

  const isJpeg = b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff;
  if (!isJpeg) return null;

  let at = 2;
  while (at + 9 <= b.length && b[at] === 0xff) {
    const marker = b[at + 1]!;
    if (marker === 0xff) {
      at += 1; // padding byte before a marker
    } else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) {
      at += 2; // standalone markers carry no segment
    } else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: u16(at + 7), height: u16(at + 5) }; // start of frame
    } else if (marker === 0xd9 || marker === 0xda) {
      return null; // end of image / start of scan reached without a frame header
    } else {
      at += 2 + u16(at + 2); // skip this segment
    }
  }
  return null;
}
