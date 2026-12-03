// Uso: npm run render -- <Composicion> [--completo] [--formats 9x16,4x5,16x9] [--no-norm]
//
// POR DEFECTO saca solo la versión LIGERA de los videos (720×1280, out/<Id>-ver.mp4) para revisarla en el chat:
// el usuario pidió ver siempre la ligera hasta que diga que ya. Con --completo, la de calidad completa (y formatos).
//
// 1. Renderiza el video vertical con Remotion.
// 2. Normaliza el audio a -14 LUFS (el nivel que esperan Instagram, TikTok y YouTube).
// 3. Saca la miniatura (primer frame = portada) como PNG.
// 4. Opcional: versiones 4:5 (feed) y 16:9 (web, presentaciones), con el video vertical
//    centrado sobre el mismo fondo de la plantilla, extendido a lo ancho.
//
// Salidas en out/: <Id>.mp4, <Id>.png, <Id>-4x5.mp4, <Id>-16x9.mp4
import {execFileSync, spawnSync} from 'child_process';
import fs from 'fs';
import path from 'path';

const args = process.argv.slice(2);
const id = args.find((a) => !a.startsWith('--'));
if (!id) {
  console.error('Uso: npm run render -- <Composicion> [--formats 9x16,4x5,16x9] [--no-norm]');
  process.exit(1);
}
const fi = args.indexOf('--formats');
const formats = fi >= 0 ? args[fi + 1].split(',') : ['9x16'];
const norm = !args.includes('--no-norm');
const completo = args.includes('--completo') || fi >= 0;
const SCALE_ARGS = completo ? [] : ['--scale=0.6666666666666666'];

fs.mkdirSync('out', {recursive: true});

// Pieza fija (post, carrusel, historia fija): un PNG por lámina en out/marketing/<nombre>/, a tamaño completo.
{
  const {build} = await import('esbuild');
  const os = await import('os');
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'aelika-render-'));
  fs.writeFileSync(path.join(tmp, 'e.ts'), `import {PIEZAS} from '${path.resolve('src/videos/index.ts')}';
export const p = PIEZAS.map((x) => ({id: x.id, nombre: x.nombre, laminas: x.laminas.map((l) => l.id)}));
import {REELS} from '${path.resolve('src/videos/index.ts')}';
export const r = REELS.map((x) => ({id: x.id, nombre: x.nombre, feed: !!x.feed}));`);
  await build({entryPoints: [path.join(tmp, 'e.ts')], bundle: true, platform: 'node', format: 'cjs', outfile: path.join(tmp, 'b.cjs'), logLevel: 'error', loader: {'.css': 'empty', '.woff': 'empty', '.woff2': 'empty'}, jsx: 'automatic'});
  const mod = await import(path.join(tmp, 'b.cjs'));
  const pieza = mod.p.find((x) => x.id === id);
  var reel = mod.r.find((x) => x.id === id);
  fs.rmSync(tmp, {recursive: true, force: true});
  if (pieza) {
    const dir = path.join('out', 'marketing', pieza.nombre);
    execFileSync('node', ['scripts/stills.mjs', id, dir, ...pieza.laminas.map((_, i) => String(i)), '--scale', '1'], {stdio: 'inherit'});
    const names = pieza.laminas.map((l, i) => {
      const name = pieza.laminas.length === 1 ? `${pieza.nombre}.png` : `${pieza.nombre}-${String(i + 1).padStart(2, '0')}-${l}.png`;
      fs.renameSync(path.join(dir, `f${String(i).padStart(4, '0')}.png`), path.join(dir, name));
      return path.join(dir, name);
    });
    console.log(`listo: ${names.join(', ')}`);
    process.exit(0);
  }
}

const ff = (...a) => execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', ...a], {stdio: 'inherit'});

// Reel de Instagram (plantilla de reel): MP4 9:16 + portada PNG y, con `feed`, MP4 4:5 renderizado de su
// propia composición (<Id>-4x5, contenido acomodado al lienzo, no el vertical estirado). Todo en out/marketing/<nombre>/.
if (reel) {
  const dir = path.join('out', 'marketing', reel.nombre);
  fs.mkdirSync(dir, {recursive: true});
  const outs = [];
  for (const [comp, file] of [[id, `${reel.nombre}.mp4`], ...(reel.feed ? [[`${id}-4x5`, `${reel.nombre}-4x5.mp4`]] : [])]) {
    const o = path.join(dir, file);
    renderNorm(comp, o);
    outs.push(o);
  }
  const cover = path.join(dir, `${reel.nombre}-portada.png`);
  execFileSync('node', ['scripts/stills.mjs', id, dir, '0', '--scale', '1'], {stdio: 'inherit'});
  fs.renameSync(path.join(dir, 'f0000.png'), cover);
  console.log(`listo: ${[...outs, cover].join(', ')}`);
  process.exit(0);
}

const out = path.join('out', completo ? `${id}.mp4` : `${id}-ver.mp4`);
renderNorm(id, out, SCALE_ARGS);
if (!completo) {
  console.log(`listo (ligero, 720×1280): ${out} · para la versión completa: npm run render -- ${id} --completo`);
  process.exit(0);
}

/** 1. Renderiza con Remotion y 2. normaliza el audio a -14 LUFS (dos pasadas de loudnorm; el video se recodifica a yuv420p para que se vea en cualquier reproductor). */
function renderNorm(comp, out, extra = []) {
  const raw = out.replace(/\.mp4$/, '.raw.mp4');
  execFileSync('npx', ['remotion', 'render', 'src/index.ts', comp, norm ? raw : out, '--codec=h264', '--crf=18', ...extra], {stdio: 'inherit'});

  // 2. audio a -14 LUFS (dos pasadas de loudnorm; el video pasa a yuv420p estándar: Remotion lo deja en yuvj420p y algunos reproductores no lo abren)
  const hasAudio = norm && execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0', raw]).toString().trim() !== '';
  if (norm && !hasAudio) {
    fs.renameSync(raw, out);
    console.log('audio: el video no tiene audio, no se normaliza');
  }
  if (hasAudio) {
    const target = 'I=-14:TP=-1.5:LRA=11';
    const probe = spawnSync('ffmpeg', ['-hide_banner', '-i', raw, '-af', `loudnorm=${target}:print_format=json`, '-vn', '-f', 'null', '-'], {encoding: 'utf8'});
    const m = JSON.parse(probe.stderr.slice(probe.stderr.lastIndexOf('{')));
    const af = `loudnorm=${target}:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true`;
    ff('-i', raw, '-c:v', 'libx264', '-crf', extra.length ? '26' : '18', '-preset', 'medium', '-pix_fmt', 'yuv420p', '-color_range', 'tv', '-af', af, '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out);
    fs.rmSync(raw);
    console.log(`audio: ${Number(m.input_i).toFixed(1)} LUFS → -14 LUFS`);
  }
}

// 3. miniatura
ff('-ss', '0.1', '-i', out, '-frames:v', '1', path.join('out', `${id}.png`));

// 4. otros formatos
const SIZES = {'4x5': [1080, 1350], '16x9': [1920, 1080]};
for (const f of formats.filter((x) => SIZES[x])) {
  const [w, h] = SIZES[f];
  // el fondo de la plantilla es un degradado vertical: se estira el borde izquierdo a todo el ancho
  const vf = `[0:v]split[a][b];[a]crop=6:ih:0:0,scale=${w}:${h},setsar=1[bg];[b]scale=-2:${h}[fg];[bg][fg]overlay=(W-w)/2:0,format=yuv420p`;
  ff('-i', out, '-filter_complex', vf, '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-c:a', 'copy', '-movflags', '+faststart', path.join('out', `${id}-${f}.mp4`));
}
console.log(`listo: ${['out/' + id + '.mp4', 'out/' + id + '.png', ...formats.filter((x) => SIZES[x]).map((x) => `out/${id}-${x}.mp4`)].join(', ')}`);
