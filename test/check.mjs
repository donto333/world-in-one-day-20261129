import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, rmdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = fileURLToPath(new URL('../', import.meta.url));
execFileSync(process.execPath, [join(repo, 'art', 'build.mjs')], { cwd: repo, stdio: 'inherit' });

const out = join(repo, 'out');
const entry = readFileSync(join(repo, 'entry.png'));
const signature = Buffer.from('89504e470d0a1a0a', 'hex');

assert.ok(entry.length >= 33 && entry.length <= 1048576, 'PNG size is outside the allowed range');
assert.ok(entry.subarray(0, signature.length).equals(signature), 'Invalid PNG signature');
assert.equal(entry.readUInt32BE(8), 13, 'Invalid IHDR length');
assert.equal(entry.toString('ascii', 12, 16), 'IHDR', 'Missing PNG header');
assert.equal(entry.readUInt32BE(16), 1024, 'PNG width');
assert.equal(entry.readUInt32BE(20), 1024, 'PNG height');
const page = readFileSync(join(repo, 'art', 'page.html'), 'utf8');
assert.ok(page.includes('Sunday 29 November 2026'), 'Generated page is missing the edition date');
const storyNumbers = [...page.matchAll(/data-story="(\d+)"/g)].map(([, number]) => Number(number));
assert.deepEqual(storyNumbers, Array.from({ length: 39 }, (_, i) => i + 1), 'Story numbering');
const regionCounts = [...page.matchAll(/class="region" data-text>[^<]+<b>(\d+)<\/b>/g)]
  .map(([, count]) => Number(count));
assert.equal(regionCounts.length, 7, 'Region strip length');
assert.equal(regionCounts.reduce((total, count) => total + count, 0), 39, 'Region strip total');

mkdirSync(out, { recursive: true });
const directories = [];
try {
  const outputs = Array.from({ length: 2 }, () => {
    const dir = mkdtempSync(join(out, 'check-'));
    directories.push(dir);
    execFileSync(process.execPath, [join(repo, 'main.ts')], {
      cwd: repo,
      env: { ...process.env, MAKEFUN_OUTPUT_DIR: dir },
      stdio: 'inherit',
    });
    return readFileSync(join(dir, 'entry.png'));
  });
  assert.ok(outputs[0].equals(outputs[1]), 'The two runs produced different files');
  assert.ok(outputs.every(png => png.equals(entry)), 'A run produced a file different from entry.png');
  console.log(`Both runs copied the same 1024×1024 PNG (${entry.length} bytes).`);
} finally {
  for (const dir of directories) {
    rmSync(join(dir, 'entry.png'), { force: true });
    rmdirSync(dir);
  }
}
