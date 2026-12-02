// Uso: NODE_USE_ENV_PROXY=1 node scripts/musica.mjs "<prompt>" <salida.mp3> [--seconds 30]
//      NODE_USE_ENV_PROXY=1 node scripts/musica.mjs --sfx "<descripción>" <salida.mp3> [--seconds 2]
// Música instrumental (ElevenLabs Music) o un efecto de sonido corto (--sfx). Gasta créditos de ElevenLabs:
// genera solo lo necesario. La llave la inyecta el proxy (o ELEVENLABS_API_KEY en tu computadora).
import fs from 'fs';
import path from 'path';
import {execSync} from 'child_process';

const args = process.argv.slice(2);
const sfx = args.includes('--sfx');
const si = args.indexOf('--seconds');
const seconds = si >= 0 ? Number(args[si + 1]) : sfx ? 2 : 30;
const [prompt, out] = args.filter((a, i) => !a.startsWith('--') && i !== si + 1);
if (!prompt || !out) {
  console.error('Uso: node scripts/musica.mjs [--sfx] "<prompt>" <salida.mp3> [--seconds N]');
  process.exit(1);
}
const key = process.env.ELEVENLABS_API_KEY ?? 'proxy-injected';
const [url, body] = sfx
  ? ['https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128', {text: prompt, duration_seconds: seconds}]
  : ['https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128', {prompt, music_length_ms: Math.round(seconds * 1000), force_instrumental: true}];
const res = await fetch(url, {method: 'POST', headers: {'xi-api-key': key, 'Content-Type': 'application/json'}, body: JSON.stringify(body)});
if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
fs.mkdirSync(path.dirname(out), {recursive: true});
fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
const dur = execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 "${out}"`).toString().trim();
console.log(`${out}  ${Number(dur).toFixed(2)} s  ${prompt}`);
