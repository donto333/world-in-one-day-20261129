import { Buffer } from 'node:buffer';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const pngSignature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const maxBytes = 1048576;
const maxDimension = 1024;

try {
  const png = await readFile(join(import.meta.dirname, 'entry.png'));

  if (png.length > maxBytes) {
    throw new Error(`file exceeds ${maxBytes} bytes`);
  }
  if (!png.subarray(0, pngSignature.length).equals(pngSignature)) {
    throw new Error('invalid PNG signature');
  }
  if (png.length < 33 || png.readUInt32BE(8) !== 13 || png.toString('latin1', 12, 16) !== 'IHDR') {
    throw new Error('missing or invalid PNG IHDR chunk');
  }

  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  if (width === 0 || height === 0 || width > maxDimension || height > maxDimension) {
    throw new Error(`PNG dimensions must be between 1 and ${maxDimension} pixels (got ${width}x${height})`);
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  await mkdir(outputDir, { recursive: true });
  await writeFile(join(outputDir, 'entry.png'), png);
} catch (error) {
  console.error(`entry.png: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
