import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, renameSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repo = fileURLToPath(new URL('../', import.meta.url));
const chrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const profile = join(repo, 'out', 'chrome');
const screenshot = join(repo, 'out', 'entry-preview.png');
const page = pathToFileURL(join(repo, 'art', 'page.html')).href;
const flags = [
  '--headless', '--window-size=1024,1024', '--force-device-scale-factor=1',
  '--hide-scrollbars', `--user-data-dir=${profile}`,
  '--disable-background-networking', '--disable-component-update', '--disable-sync',
  '--no-first-run', '--no-default-browser-check', '--host-resolver-rules=MAP * ~NOTFOUND',
];
const limit = 1048576;

try {
  execFileSync(process.execPath, [join(repo, 'art', 'build.mjs')], { stdio: 'inherit' });
  mkdirSync(profile, { recursive: true });
  rmSync(screenshot, { force: true });
  const runChrome = (...args) => execFileSync(chrome, [...flags, ...args, page], {
    cwd: repo, encoding: 'utf8', timeout: 45000, stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 4 * 1024 * 1024,
  });
  const dom = runChrome('--dump-dom');
  const result = dom.match(/<output id="layout-result" hidden="">([^<]+)<\/output>/);
  if (!result) throw new Error('Chrome returned no layout-check result.');
  const issues = JSON.parse(decodeURIComponent(result[1]));
  if (issues.length) throw new Error('Layout check failed:\n' + issues.map(issue => '  ' + issue).join('\n'));

  runChrome(`--screenshot=${screenshot}`);
  const png = readFileSync(screenshot);
  if (png.length < 24 || png.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a' ||
      png.toString('ascii', 12, 16) !== 'IHDR' || png.readUInt32BE(16) !== 1024 ||
      png.readUInt32BE(20) !== 1024) {
    throw new Error('Chrome did not produce a 1024×1024 PNG.');
  }
  if (png.length > limit) throw new Error(`PNG uses ${png.length} bytes, exceeding ${limit}.`);
  renameSync(screenshot, join(repo, 'entry.png'));
  console.log(`entry.png · 1024×1024 · ${png.length} bytes · layout check passed`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  rmSync(screenshot, { force: true });
}


