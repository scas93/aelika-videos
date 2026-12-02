// Uso: NODE_USE_ENV_PROXY=1 node scripts/imagen.mjs "<prompt>" <salida.png> [--aspect 4:5] [--ref foto.jpg ...] [--model <modelo>]
// Genera (o edita, con --ref) una imagen con Gemini. La llave la inyecta el proxy del entorno
// (network secret para generativelanguage.googleapis.com, encabezado x-goog-api-key);
// en tu computadora, defínela en GEMINI_API_KEY.
// --aspect: 1:1, 4:5, 3:4, 9:16, 16:9… · --ref: fotos de referencia para editar o mantener el estilo.
import fs from 'fs';
import path from 'path';

const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : def;
};
const refs = args.flatMap((a, i) => (a === '--ref' ? [args[i + 1]] : []));
const positional = args.filter((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'));
const [prompt, out] = positional;
if (!prompt || !out) {
  console.error('Uso: node scripts/imagen.mjs "<prompt>" <salida.png> [--aspect 4:5] [--ref foto.jpg] [--model gemini-2.5-flash-image]');
  process.exit(1);
}
const model = opt('--model', process.env.GEMINI_IMAGE_MODEL ?? 'gemini-2.5-flash-image');
const aspect = opt('--aspect', '4:5');
const mime = (f) => ({'.png': 'image/png', '.webp': 'image/webp'})[path.extname(f).toLowerCase()] ?? 'image/jpeg';

const parts = [
  ...refs.map((f) => ({inlineData: {mimeType: mime(f), data: fs.readFileSync(f).toString('base64')}})),
  {text: prompt},
];
const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
  method: 'POST',
  headers: {'x-goog-api-key': process.env.GEMINI_API_KEY ?? 'proxy-injected', 'Content-Type': 'application/json'},
  body: JSON.stringify({
    contents: [{parts}],
    generationConfig: {responseModalities: ['IMAGE'], imageConfig: {aspectRatio: aspect}},
  }),
});
if (!res.ok) {
  const body = await res.text();
  if (res.status === 403) console.error('403: falta la llave de Gemini en el entorno (ver src/videos/marketing/TIPO.md).');
  throw new Error(`${res.status} ${body}`);
}
const data = await res.json();
const img = data.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)?.inlineData;
if (!img) throw new Error(`Gemini no devolvió imagen: ${JSON.stringify(data).slice(0, 500)}`);
fs.mkdirSync(path.dirname(out), {recursive: true});
fs.writeFileSync(out, Buffer.from(img.data, 'base64'));
console.log(`${out}  (${model}, ${aspect})`);
