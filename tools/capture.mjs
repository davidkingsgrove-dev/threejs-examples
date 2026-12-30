#!/usr/bin/env node
// Records an experience's ?demo attract mode to MP4 + GIF + poster, and reports health.
// Usage: node tools/capture.mjs <id> [--seconds 12] [--headed] [--query "a=1&b=2"]
// Outputs: media/<id>.mp4, media/<id>.jpg (committed), media/<id>.gif + tmp/review/<id>_N.jpg (local only)
import { chromium } from 'playwright-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';

const root = path.resolve(import.meta.dirname, '..');
const argv = process.argv.slice(2);
const id = argv.find(a => !a.startsWith('--') && !/^\d+$/.test(a));
const opt = (k, d) => { const i = argv.indexOf('--' + k); return i < 0 ? d : (argv[i + 1] ?? true); };
const secs = +opt('seconds', 12);
const headed = argv.includes('--headed');
const extraQuery = opt('query', '');
if (!id) { console.error('usage: node tools/capture.mjs <id> [--seconds 12] [--headed]'); process.exit(2); }
const dir = path.join(root, 'x', id);
if (!fs.existsSync(path.join(dir, 'index.html'))) { console.error('missing x/' + id + '/index.html'); process.exit(2); }
for (const d of ['media', 'tmp/review']) fs.mkdirSync(path.join(root, d), { recursive: true });

// --- static server
const types = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.wasm': 'application/wasm', '.glb': 'model/gltf-binary' };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p === '/favicon.ico') { res.writeHead(204).end(); return; }
  let f = path.join(root, p);
  if (!f.startsWith(root)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) { res.writeHead(404).end(); return; }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

// --- size report
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const files = walk(dir).filter(f => !f.endsWith('.md'));
const bytes = files.reduce((s, f) => s + fs.statSync(f).size, 0);
const html = fs.readFileSync(path.join(dir, 'index.html'));
const gz = zlib.gzipSync(html, { level: 9 }).length;

const browser = await chromium.launch({
  channel: 'chrome', headless: !headed,
  args: ['--ignore-gpu-blocklist', '--enable-gpu', '--use-angle=d3d11', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required', '--window-size=1300,800'],
});
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
const errors = [], warnings = [];
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); else if (m.type() === 'warning') warnings.push(m.text()); });
page.on('pageerror', e => errors.push('pageerror: ' + e.message));
page.on('requestfailed', r => errors.push('requestfailed: ' + r.url()));

const out = { id, ok: false, bytes, htmlGzip: gz, files: files.length, errors, warnings: [] };
try {
  const t0 = Date.now();
  await page.goto(`http://127.0.0.1:${port}/x/${id}/?demo${extraQuery ? '&' + extraQuery : ''}`, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__ready === true, null, { timeout: 30000 });
  out.readyMs = Date.now() - t0;
  out.gpu = await page.evaluate(() => { const gl = document.createElement('canvas').getContext('webgl2'); const e = gl && gl.getExtension('WEBGL_debug_renderer_info'); return e ? gl.getParameter(e.UNMASKED_RENDERER_WEBGL) : 'unknown'; });
  const chunks = [];
  await page.exposeFunction('__chunk', b64 => chunks.push(Buffer.from(b64, 'base64')));
  // poster at ~40% through the recording (includes HTML HUD)
  const posterAt = setTimeout(() => page.screenshot({ path: path.join(root, 'media', id + '.jpg'), type: 'jpeg', quality: 82 }).catch(() => {}), secs * 400);
  const rec = await page.evaluate(async secs => {
    const cs = [...document.querySelectorAll('canvas')].sort((a, b) => b.width * b.height - a.width * a.height);
    const c = cs[0];
    const stream = c.captureStream(60);
    const mime = ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/webm'].find(m => MediaRecorder.isTypeSupported(m));
    const mr = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 10e6 });
    const pending = [];
    mr.ondataavailable = e => { if (e.data.size) pending.push(e.data.arrayBuffer().then(b => { const u = new Uint8Array(b); let s = ''; for (let i = 0; i < u.length; i += 0x8000) s += String.fromCharCode.apply(null, u.subarray(i, i + 0x8000)); return window.__chunk(btoa(s)); })); };
    let frames = 0, worst = 0, last = performance.now(), run = true;
    const t0 = last;
    (function f(t) { if (!run) return; frames++; const dt = performance.now() - last; last = performance.now(); if (frames > 5) worst = Math.max(worst, dt); requestAnimationFrame(f); })();
    mr.start(); await new Promise(r => setTimeout(r, secs * 1000)); run = false;
    const stopped = new Promise(r => mr.onstop = r); mr.stop(); await stopped;
    // chunks must arrive in order
    for (const p of pending) await p;
    return { fps: +(frames / ((performance.now() - t0) / 1000)).toFixed(1), worstFrameMs: +worst.toFixed(1), w: c.width, h: c.height, mime };
  }, secs);
  clearTimeout(posterAt);
  Object.assign(out, rec);
  const webm = path.join(root, 'tmp', id + '.webm');
  fs.writeFileSync(webm, Buffer.concat(chunks));
  const mp4 = path.join(root, 'media', id + '.mp4');
  const ff = (...a) => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...a]);
  ff('-i', webm, '-vf', 'fps=30,scale=trunc(iw/2)*2:trunc(ih/2)*2', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '24', '-preset', 'slow', '-movflags', '+faststart', '-an', mp4);
  ff('-i', mp4, '-t', '8', '-vf', 'fps=12,scale=480:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=3', path.join(root, 'media', id + '.gif'));
  for (const f of fs.readdirSync(path.join(root, 'tmp/review')).filter(f => f.startsWith(id + '_'))) fs.rmSync(path.join(root, 'tmp/review', f));
  ff('-i', mp4, '-vf', `fps=4/${secs},scale=640:-1`, '-q:v', '4', path.join(root, 'tmp/review', id + '_%d.jpg'));
  if (!fs.existsSync(path.join(root, 'media', id + '.jpg'))) await page.screenshot({ path: path.join(root, 'media', id + '.jpg'), type: 'jpeg', quality: 82 });
  out.mp4Bytes = fs.statSync(mp4).size;
  out.gifBytes = fs.statSync(path.join(root, 'media', id + '.gif')).size;
  out.reviewFrames = fs.readdirSync(path.join(root, 'tmp/review')).filter(f => f.startsWith(id + '_')).map(f => 'tmp/review/' + f);
  out.ok = errors.length === 0;
} catch (e) {
  errors.push('capture: ' + e.message);
} finally {
  out.warnings = [...new Set(warnings)].slice(0, 10);
  await browser.close(); server.close();
}
fs.writeFileSync(path.join(root, 'tmp', id + '.capture.json'), JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
process.exit(out.ok ? 0 : 1);
