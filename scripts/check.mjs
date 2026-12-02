// Uso: npm run check -- <Composicion | --all> [--sheet]
//
// Revisa un video ANTES de renderizarlo:
//  · cada archivo que usa la configuración existe en public/ (fotos, logo, narración, música);
//  · las frases de la narración no se enciman, no empiezan antes del video ni terminan después;
//  · huecos largos sin voz (aviso);
//  · subtítulos demasiado largos para el teléfono (aviso);
//  · con --sheet, renderiza una hoja de cuadros (out/<Id>-hoja.png) con el inicio de cada escena y momentos clave.
// Sale con código 1 si hay errores.
import {build} from 'esbuild';
import {execFileSync} from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';

const args = process.argv.slice(2);
const all = args.includes('--all');
const sheet = args.includes('--sheet');
const only = args.filter((a) => !a.startsWith('--'));
if (!all && !only.length) {
  console.error('Uso: npm run check -- <Composicion | --all> [--sheet]');
  process.exit(1);
}
const MAX_GAP = 4.5; // s sin voz que ya merecen aviso
const MAX_SUB = 58; // caracteres por subtítulo (≈2 líneas)
const FPS = 30;

// 1) Evaluar las configuraciones (TypeScript) con esbuild
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'aelika-check-'));
const entry = path.join(tmp, 'entry.ts');
fs.writeFileSync(entry, `
import {VIDEOS, PIEZAS, REELS} from '${path.resolve('src/videos/index.ts')}';
import {buildTimeline, flowStart, narrationAnchorFrame} from '${path.resolve('src/core/Composer.tsx')}';
export const data = VIDEOS.map((cfg) => {
  const tl = buildTimeline(cfg);
  return {
    id: cfg.id,
    total: tl.total,
    lead: (cfg.cover ? 18 : 0) + flowStart(cfg),
    scenes: tl.scenes.map((s) => ({id: s.id, start: s.start, duration: s.duration, marks: s.marks ?? {}})),
    subs: tl.subs.map((s) => s.text),
    narration: (cfg.narration?.clips ?? []).map((c) => {
      let at = null, err = null;
      try { at = narrationAnchorFrame(cfg, c.anchor) + Math.round((c.offset ?? 0) * 30); } catch (e) { err = e.message; }
      return {src: c.src, at, err};
    }),
    music: cfg.music?.src ?? null,
    cfg,
  };
});
import {anclaFrame, reelDur, bloqueInicios, bloqueDur} from '${path.resolve('src/core/pieza.ts')}';
export const reels = REELS.map((r) => ({id: r.id, feed: !!r.feed, total: reelDur(r),
  bloques: r.bloques.map((b, i) => ({tipo: b.tipo, start: bloqueInicios(r)[i], dur: bloqueDur(b)})),
  fotos: r.bloques.flatMap((b) => (b.tipo === 'foto' ? [b.foto] : [])),
  voz: (r.voz ?? []).map((v) => ({src: v.src, at: anclaFrame(r, v)})),
  efectos: (r.efectos ?? []).map((v) => ({src: v.src, at: anclaFrame(r, v)})),
  musica: r.musica?.src ?? null,
  subs: (r.subtitulos ?? []).map((x) => x.texto)}));
export const piezas = PIEZAS.map((p) => ({id: p.id, nombre: p.nombre, formato: p.formato, archivos: p.archivos ?? [],
  laminas: p.laminas.map((l) => ({id: l.id, textos: l.textos ?? []}))}));`);
const outFile = path.join(tmp, 'bundle.cjs');
await build({entryPoints: [entry], bundle: true, platform: 'node', format: 'cjs', outfile: outFile, logLevel: 'error', loader: {'.css': 'empty', '.woff': 'empty', '.woff2': 'empty'}, jsx: 'automatic'});
const {data, piezas, reels} = await import(outFile);

const dur = (f) => Number(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());
const files = (obj, acc = new Set()) => {
  if (typeof obj === 'string' && /\.(png|jpe?g|webp|mp3|wav|mp4)$/i.test(obj)) acc.add(obj);
  else if (obj && typeof obj === 'object') for (const v of Object.values(obj)) files(v, acc);
  return acc;
};

let errors = 0;
for (const v of data.filter((d) => all || only.includes(d.id))) {
  const E = [], W = [];
  console.log(`\n■ ${v.id} · ${(v.total / FPS).toFixed(1)} s · escenas: ${v.scenes.map((s) => `${s.id} @${((v.lead + s.start) / FPS).toFixed(1)}s`).join(', ')}`);

  // archivos
  for (const f of files(v.cfg)) {
    if (fs.existsSync(path.join('public', f))) continue;
    if (f === v.music) W.push(`falta la música public/${f} (no va en el repo: descárgala de nuevo)`);
    else E.push(`falta public/${f}`);
  }

  // narración
  const clips = v.narration
    .map((c) => {
      if (c.err) { E.push(`${c.src}: ${c.err}`); return null; }
      const p = path.join('public', c.src);
      if (!fs.existsSync(p)) return null;
      return {...c, s: c.at / FPS, e: c.at / FPS + dur(p)};
    })
    .filter(Boolean)
    .sort((a, b) => a.s - b.s);
  for (const [i, c] of clips.entries()) {
    const name = path.basename(c.src);
    if (c.s < 0) E.push(`${name} empieza antes del video`);
    if (c.e > v.total / FPS) E.push(`${name} termina ${(c.e - v.total / FPS).toFixed(2)} s después del final`);
    const prev = clips[i - 1];
    if (prev && c.s < prev.e - 0.02) E.push(`${name} se encima ${(prev.e - c.s).toFixed(2)} s con ${path.basename(prev.src)}`);
    if (prev && c.s - prev.e > MAX_GAP) W.push(`${(c.s - prev.e).toFixed(1)} s sin voz antes de ${name} (${prev.e.toFixed(1)}–${c.s.toFixed(1)} s)`);
  }
  if (clips.length) console.log('  voz: ' + clips.map((c) => `${path.basename(c.src, '.mp3')} ${c.s.toFixed(1)}–${c.e.toFixed(1)}`).join(' · '));

  // subtítulos
  for (const t of v.subs) if (t.length > MAX_SUB) W.push(`subtítulo largo (${t.length} car.): "${t}"`);

  for (const e of E) console.log('  ✗ ' + e);
  for (const w of W) console.log('  ⚠ ' + w);
  if (!E.length && !W.length) console.log('  ✓ sin problemas');
  errors += E.length;

  // hoja de cuadros
  if (sheet) {
    const frames = new Set([v.lead + 60]);
    for (const s of v.scenes) {
      frames.add(v.lead + s.start + 20);
      for (const m of Object.values(s.marks)) frames.add(v.lead + s.start + m + 12);
    }
    frames.add(v.total - 40);
    const list = [...frames].filter((f) => f < v.total).sort((a, b) => a - b);
    const dir = path.join(tmp, v.id);
    execFileSync('node', ['scripts/stills.mjs', v.id, dir, ...list.map(String)], {stdio: 'ignore'});
    const pngs = fs.readdirSync(dir).filter((f) => f.endsWith('.png')).sort().map((f) => path.join(dir, f));
    fs.mkdirSync('out', {recursive: true});
    const cols = Math.min(8, pngs.length);
    const rows = Math.ceil(pngs.length / cols);
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...pngs.flatMap((p) => ['-i', p]), '-filter_complex',
      pngs.map((_, i) => `[${i}:v]scale=270:480,drawtext=text='${Math.round(list[i] / FPS * 10) / 10}s':x=8:y=8:fontsize=22:fontcolor=white:box=1:boxcolor=black@0.6[v${i}]`).join(';') + ';' +
      pngs.map((_, i) => `[v${i}]`).join('') + `xstack=inputs=${pngs.length}:layout=${pngs.map((_, i) => `${(i % cols) * 270}_${Math.floor(i / cols) * 480}`).join('|')}:fill=white`,
      path.join('out', `${v.id}-hoja.png`)]);
    console.log(`  hoja de cuadros: out/${v.id}-hoja.png (${pngs.length} cuadros, ${cols}×${rows})`);
  }
}
// Reels (plantilla de reel)
const MAX_SUB_REEL = 42; // ~6–7 palabras: 2 líneas de pieza-subtitulo
for (const r of reels.filter((d) => all || only.includes(d.id))) {
  const E = [], W = [];
  console.log(`\n■ ${r.id} · reel · ${(r.total / FPS).toFixed(1)} s${r.feed ? ' (+ 4:5)' : ''} · bloques: ${r.bloques.map((b) => `${b.tipo} @${(b.start / FPS).toFixed(1)}s`).join(', ')}`);
  for (const f of [...r.fotos, ...r.voz.map((v) => v.src), ...r.efectos.map((v) => v.src)]) if (!fs.existsSync(path.join('public', f))) E.push(`falta public/${f}`);
  if (r.musica && !fs.existsSync(path.join('public', r.musica))) W.push(`falta la música public/${r.musica}`);
  if (r.bloques[0]?.tipo !== 'foto') W.push('el reel no abre con el gancho sobre foto (la guía pide el gancho desde el primer cuadro)');
  if (r.total / FPS > 30) W.push(`dura ${(r.total / FPS).toFixed(1)} s (un reel de Aelika va de 15 a 30 s)`);
  const clips = r.voz.filter((v) => fs.existsSync(path.join('public', v.src))).map((v) => ({...v, s: v.at / FPS, e: v.at / FPS + dur(path.join('public', v.src))})).sort((a, b) => a.s - b.s);
  for (const [i, c] of clips.entries()) {
    const name = path.basename(c.src);
    if (c.e > r.total / FPS) E.push(`${name} termina ${(c.e - r.total / FPS).toFixed(2)} s después del final`);
    if (clips[i - 1] && c.s < clips[i - 1].e - 0.02) E.push(`${name} se encima ${(clips[i - 1].e - c.s).toFixed(2)} s con ${path.basename(clips[i - 1].src)}`);
  }
  if (clips.length) console.log('  voz: ' + clips.map((c) => `${path.basename(c.src, '.mp3')} ${c.s.toFixed(1)}–${c.e.toFixed(1)}`).join(' · '));
  for (const t of r.subs) if (t.length > MAX_SUB_REEL) W.push(`subtítulo largo (${t.length} car.): "${t}"`);
  for (const e of E) console.log('  ✗ ' + e);
  for (const w of W) console.log('  ⚠ ' + w);
  if (!E.length && !W.length) console.log('  ✓ sin problemas');
  errors += E.length;
  if (sheet && !E.length) {
    const frames = [...new Set([0, ...r.bloques.flatMap((b) => [b.start + 12, b.start + Math.floor(b.dur * 0.7)]), r.total - 2])].sort((a, b) => a - b);
    for (const [comp, w, h, name] of [[r.id, 270, 480, `${r.id}-hoja.png`], ...(r.feed ? [[`${r.id}-4x5`, 288, 360, `${r.id}-4x5-hoja.png`]] : [])]) {
      const dir = path.join(tmp, comp);
      execFileSync('node', ['scripts/stills.mjs', comp, dir, ...frames.map(String)], {stdio: 'ignore'});
      const pngs = fs.readdirSync(dir).filter((f) => f.endsWith('.png')).sort().map((f) => path.join(dir, f));
      const cols = Math.min(6, pngs.length);
      // zonas seguras del reel en rojo (arriba 250, abajo 420, derecha 120)
      const zones = h === 480 ? `,drawbox=x=0:y=0:w=iw:h=${250 / 4}:color=red@0.25:t=fill,drawbox=x=0:y=ih-${420 / 4}:w=iw:h=${420 / 4}:color=red@0.25:t=fill,drawbox=x=iw-${120 / 4}:y=0:w=${120 / 4}:h=ih:color=red@0.25:t=fill` : '';
      fs.mkdirSync('out', {recursive: true});
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...pngs.flatMap((p) => ['-i', p]), '-filter_complex',
        pngs.map((_, i) => `[${i}:v]scale=${w}:${h}${zones},drawtext=text='${Math.round(frames[i] / FPS * 10) / 10}s':x=8:y=8:fontsize=22:fontcolor=white:box=1:boxcolor=black@0.6[v${i}]`).join(';') + ';' +
        pngs.map((_, i) => `[v${i}]`).join('') + `xstack=inputs=${pngs.length}:layout=${pngs.map((_, i) => `${(i % cols) * w}_${Math.floor(i / cols) * h}`).join('|')}:fill=white`,
        path.join('out', name)]);
      console.log(`  hoja de cuadros: out/${name} (${pngs.length} cuadros${h === 480 ? '; en rojo, las zonas seguras de Instagram' : ''})`);
    }
  }
}

// Piezas fijas (posts, carruseles, historias fijas)
const MAX_PALABRAS = 8; // por texto en pantalla (guía Aelika Redes)
for (const p of piezas.filter((d) => all || only.includes(d.id))) {
  const E = [], W = [];
  console.log(`\n■ ${p.id} · ${p.formato} · ${p.laminas.length} lámina(s): ${p.laminas.map((l) => l.id).join(', ')}`);
  for (const f of p.archivos) if (!fs.existsSync(path.join('public', f))) E.push(`falta public/${f}`);
  if (p.formato === 'carrusel' && (p.laminas.length < 3 || p.laminas.length > 10)) W.push(`un carrusel lleva de 3 a 10 láminas (tiene ${p.laminas.length})`);
  for (const l of p.laminas) {
    for (const t of l.textos) {
      const n = t.split(/\s+/).filter(Boolean).length;
      if (n > MAX_PALABRAS) W.push(`${l.id}: texto de ${n} palabras (máx. ${MAX_PALABRAS}): "${t}"`);
    }
  }
  for (const e of E) console.log('  ✗ ' + e);
  for (const w of W) console.log('  ⚠ ' + w);
  if (!E.length && !W.length) console.log('  ✓ sin problemas');
  errors += E.length;
  if (sheet && !E.length) {
    const dir = path.join(tmp, p.id);
    execFileSync('node', ['scripts/stills.mjs', p.id, dir, ...p.laminas.map((_, i) => String(i))], {stdio: 'ignore'});
    const pngs = fs.readdirSync(dir).filter((f) => f.endsWith('.png')).sort().map((f) => path.join(dir, f));
    const [w, h] = p.formato === 'historia' ? [270, 480] : [432, 540];
    // Hoja: cada lámina con el recorte 3:4 del perfil marcado (posts y carruseles) para revisar que nada importante quede fuera.
    const guide = p.formato === 'historia' ? '' : `,drawbox=x=0:y=0:w=iw:h=${Math.round(h * 45 / 1350)}:color=red@0.35:t=fill,drawbox=x=0:y=ih-${Math.round(h * 45 / 1350)}:w=iw:h=${Math.round(h * 45 / 1350)}:color=red@0.35:t=fill`;
    fs.mkdirSync('out', {recursive: true});
    const filter = pngs.length === 1
      ? `[0:v]scale=${w}:${h}${guide}`
      : pngs.map((_, i) => `[${i}:v]scale=${w}:${h}${guide}[v${i}]`).join(';') + ';' + pngs.map((_, i) => `[v${i}]`).join('') + `hstack=inputs=${pngs.length}`;
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...pngs.flatMap((f) => ['-i', f]), '-filter_complex', filter, path.join('out', `${p.id}-hoja.png`)]);
    console.log(`  hoja de láminas: out/${p.id}-hoja.png (${pngs.length}; en rojo, lo que el recorte 3:4 del perfil oculta)`);
  }
}

fs.rmSync(tmp, {recursive: true, force: true});
process.exit(errors ? 1 : 0);
