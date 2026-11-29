import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { TextDecoder } from 'node:util';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const maxBytes = 16_384;
const postAddress = /^https:\/\/(?:(?:www|mobile)\.)?(?:x|twitter)\.com\/(?:[A-Za-z0-9_]{1,15}\/status|i\/web\/status)\/[0-9]+(?:[?#][^\s]*)?$/i;

function validate(bytes: Buffer): void {
  if (bytes.length > maxBytes) throw new Error('file exceeds 16384 bytes');
  const json: unknown = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
  if (json === null || typeof json !== 'object' || Array.isArray(json)) {
    throw new Error('expected a JSON object');
  }
  if (!Object.hasOwn(json, 'url') || typeof (json as {url?: unknown}).url !== 'string') {
    throw new Error('expected a string url');
  }
  const { url } = json as { url: string };
  if (url.trim() !== url || !postAddress.test(url)) {
    throw new Error('expected an HTTPS X or Twitter post URL with a numeric status ID');
  }
}

try {
  const source = join(sourceDir, 'POST.json');
  const info = statSync(source);
  if (!info.isFile()) throw new Error('expected a regular file');
  if (info.size > maxBytes) throw new Error('file exceeds 16384 bytes');
  const bytes = readFileSync(source);
  validate(bytes);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'POST.json'), bytes);
} catch (error) {
  console.error('POST.json:', error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
}
