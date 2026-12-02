// Uso: node scripts/stills.mjs <Composicion> <carpeta> <frame> [frame...]
// Renderiza capturas a 50% para revisar antes de exportar el video.
// --scale 1: tamaño completo (posts, carruseles e historias fijas de Instagram).
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'fs';
import path from 'path';
import {findBrowser} from './browser.mjs';

const argv = process.argv.slice(2);
const si = argv.indexOf('--scale');
const scale = si >= 0 ? Number(argv[si + 1]) : 0.5;
const [id, out, ...rest] = argv.filter((_, i) => si < 0 || (i !== si && i !== si + 1));
if (!id || !out || rest.length === 0) {
  console.error('Uso: node scripts/stills.mjs <Composicion> <carpeta> <frame> [frame...] [--scale 1]');
  process.exit(1);
}
fs.mkdirSync(out, {recursive: true});
const browserExecutable = findBrowser();
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const composition = await selectComposition({serveUrl, id, browserExecutable});
for (const frame of rest.map(Number)) {
  await renderStill({composition, serveUrl, frame, output: `${out}/f${String(frame).padStart(4, '0')}.png`, scale, browserExecutable});
}
console.log(`ok · ${composition.durationInFrames} frames`);
