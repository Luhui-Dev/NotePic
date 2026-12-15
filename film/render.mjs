import { readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';
import { bundle } from '@remotion/bundler';
import { selectComposition, renderStill, renderMedia } from '@remotion/renderer';
import { score } from './score.mjs';

const chapters = JSON.parse(readFileSync('src/chapters.json', 'utf8'));
const ffmpeg = (...args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args], { stdio: 'inherit' });
const preview = process.argv.includes('--proof');
const en = process.argv.includes('--en');
const output = '../docs/films' + (en ? '/en' : '');
const work = en ? 'out/en' : 'out';
mkdirSync(work, { recursive: true });
mkdirSync(output, { recursive: true });
const serveUrl = await bundle({
  entryPoint: resolve('src/index.tsx'),
  publicDir: resolve('../docs/media'),
});
const browserExecutable = process.env.CHROME_PATH;
const only = process.argv.slice(2).find((arg) => !arg.startsWith('--'));
if (only && !Object.hasOwn(chapters, only)) throw new Error('Expected Concept, Obsidian or CLI');
const files = [];
for (const [id, shots] of Object.entries(chapters)) {
  if (only && only !== id) continue;
  const composition = await selectComposition({ serveUrl, id: id + (en ? '-en' : ''), browserExecutable });
  const settings = { composition, serveUrl, browserExecutable };
  const name = id.toLowerCase();
  if (preview) {
    let t = 0;
    for (const [i, d] of shots.entries()) {
      await renderStill({
        ...settings,
        scale: 0.375,
        frame: (t + d) * 30 - 17,
        output: work + '/' + id + i + '.png',
      });
      t += d;
    }
    continue;
  }
  const duration = composition.durationInFrames / composition.fps;
  let milestone = -1;
  const raw = work + '/' + name + '.mp4';
  await renderMedia({
    ...settings,
    codec: 'h264',
    outputLocation: raw,
    muted: true,
    crf: 17,
    concurrency: 4,
    onProgress: ({ progress }) => {
      const m = Math.floor(progress * 10);
      if (m > milestone) console.log(id, (milestone = m) * 10 + '%');
    },
  });
  const track = work + '/' + name + '.pcm';
  writeFileSync(track, score(duration, shots, Object.keys(chapters).indexOf(id)));
  const file = output + '/' + name + '.mp4';
  ffmpeg(
    '-i',
    raw,
    '-f',
    's16le',
    '-ar',
    '48000',
    '-ac',
    '2',
    '-i',
    track,
    '-map',
    '0:v',
    '-map',
    '1:a',
    '-c:v',
    'copy',
    '-c:a',
    'aac',
    '-b:a',
    '160k',
    '-movflags',
    '+faststart',
    file,
  );
  files.push(file);
}
if (files.length === 3) {
  writeFileSync(
    work + '/score.pcm',
    Buffer.concat(Object.keys(chapters).map((id) => readFileSync(work + '/' + id.toLowerCase() + '.pcm'))),
  );
  writeFileSync(
    work + '/concat.txt',
    Object.keys(chapters)
      .map(
        (id) =>
          "file '" + id.toLowerCase() + ".mp4'" + '\nduration ' + chapters[id].reduce((a, b) => a + b, 0),
      )
      .join('\n'),
  );
  ffmpeg(
    '-f',
    'concat',
    '-i',
    work + '/concat.txt',
    '-f',
    's16le',
    '-ar',
    '48000',
    '-ac',
    '2',
    '-i',
    work + '/score.pcm',
    '-map',
    '0:v',
    '-map',
    '1:a',
    '-c:v',
    'copy',
    '-c:a',
    'aac',
    '-b:a',
    '192k',
    '-movflags',
    '+faststart',
    '-shortest',
    work + '/NotePic.mp4',
  );
}
