// The World in One Day — Wednesday 25 November 2026.
// Validates assets/news.png and publishes it as the competition entry.
// Plain JavaScript, Node builtins only. No network, no deletion of the
// output directory. The asset path is resolved from this script's own
// location, so the grader may run it from any working directory.
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));
const SOURCE = resolve(SCRIPT_DIR, 'assets', 'news.png');

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || 'out';
const ENTRY = join(OUT_DIR, 'entry.png');
const MANIFEST = join(OUT_DIR, 'manifest.json');

const TITLE = 'The World in One Day — Wednesday 25 November 2026';
const STORIES = 33;
const REGIONS = 7;

// PNG file signature (8 bytes) and the IHDR layout we validate against.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const EXPECTED_BIT_DEPTH = 8;
const EXPECTED_COLOR_TYPE = 2; // truecolor RGB

function fail(message) {
  console.error('error: ' + message);
  process.exit(1);
}

if (!existsSync(SOURCE)) fail('missing assets/news.png at ' + SOURCE);

const data = readFileSync(SOURCE);
if (data.length < 33 || !data.subarray(0, 8).equals(PNG_SIGNATURE)) {
  fail('assets/news.png is not a valid PNG file');
}
if (data.toString('ascii', 12, 16) !== 'IHDR') fail('assets/news.png has no IHDR chunk');
const width = data.readUInt32BE(16);
const height = data.readUInt32BE(20);
const bitDepth = data[24];
const colorType = data[25];
if (width !== 1024 || height !== 1024) {
  fail('assets/news.png must be 1024x1024, got ' + width + 'x' + height);
}
if (bitDepth !== EXPECTED_BIT_DEPTH || colorType !== EXPECTED_COLOR_TYPE) {
  fail('assets/news.png must be 8-bit RGB, got bitDepth ' + bitDepth + ' colorType ' + colorType);
}

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SOURCE, ENTRY);

const copied = readFileSync(ENTRY);
if (!copied.equals(data)) fail('entry.png does not match assets/news.png');

const manifest = {
  title: TITLE,
  stories: STORIES,
  regions: REGIONS,
  image: 'entry.png',
  width,
  height,
  bytes: data.length,
};
writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');

console.log('wrote ' + ENTRY + ' (' + data.length + ' bytes, 1024x1024)');
console.log('wrote ' + MANIFEST);
