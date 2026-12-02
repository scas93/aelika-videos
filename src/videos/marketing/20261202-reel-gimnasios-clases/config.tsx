import {ReelConfig} from '../../../core/pieza';
import {fuerzaGym} from '../../demos/fuerza-gym/config';

/**
 * Reel de 25 s (la reserva en sí, ~17.5 s): "Así se reserva una clase en 20 segundos" (gimnasios · clases).
 * Escenas del teléfono: el storefront de clases de la demo genérica Fuerza Gym (marca ficticia), en cortes.
 * Frames locales de classesStorefront: schedule 120 · tapDay 150 · tapClass 338 · sheetIn 352 · tapApplePay 782 · paySheet 792 · payOk 852 · done 900.
 */
const NOMBRE = '20261202-reel-gimnasios-clases';
const A = (f: string) => `marketing/${NOMBRE}/${f}`;
const V = (n: number) => `narracion/${NOMBRE}/${String(n).padStart(2, '0')}.mp3`;
const clases = fuerzaGym.scenes.find((s) => s.id === 'storefront-clases')!;

export const igReelGimnasiosClases: ReelConfig = {
  id: 'IgReelGimnasiosClases',
  nombre: NOMBRE,
  brand: fuerzaGym.brand,
  feed: true,
  musica: {src: A('musica.mp3'), volume: 0.15},
  bloques: [
    // 0 · 0–3 s · gancho sobre la foto; a los 1.6 s se asoma el teléfono con el horario
    {tipo: 'foto', dur: 90, foto: A('estudio.png'), pos: '50% 60%', texto: ['Así se reserva una clase', 'en 20 segundos'], asoma: 1.6},
    // 1 · 3–7.7 s · ven el horario y tocan la clase (se abre su detalle)
    {
      tipo: 'telefono',
      paso: {n: 1, texto: 'Eligen su clase'},
      cortes: [
        {escena: clases, desde: 120, hasta: 210, zoom: {k: 1.45, y: 0.4}},
        {escena: clases, desde: 338, hasta: 390, zoom: {k: 1.35, y: 0.45}},
      ],
    },
    // 2 · 7.7–12.2 s · apartan su lugar: nombre, WhatsApp y código
    {tipo: 'telefono', paso: {n: 2, texto: 'Apartan su lugar'}, cortes: [{escena: clases, desde: 508, hasta: 643, zoom: {k: 1.3, y: 0.42}}]},
    // 3 · 12.2–15.6 s · eligen cómo pagar → Apple Pay → Listo (sin la hoja gris)
    {
      tipo: 'telefono',
      paso: {n: 3, texto: 'Pagan ahí mismo'},
      cortes: [
        {escena: clases, desde: 720, hasta: 792, zoom: {k: 1.3, y: 0.58}},
        {escena: clases, desde: 852, hasta: 882, zoom: {k: 1.5, y: 0.74}},
      ],
    },
    // 4 · 15.6–20.6 s · lugar apartado y confirmación; el argumento: tú no contestas ni un mensaje
    {tipo: 'telefono', paso: {n: 4, texto: 'Les llega su confirmación'}, cortes: [{escena: clases, desde: 900, hasta: 1050, zoom: {k: 1.3, y: 0.45}}]},
    // 5 · 20.6–25.1 s · cierre: la voz dice la frase de marca y el CTA; medio segundo de aire al final
    {tipo: 'cierre', dur: 135, frase: ['El mostrador digital', 'de tu negocio'], cta: 'Pide una demo'},
  ],
  voz: [
    {src: V(1), bloque: 0, at: 0.1},
    {src: V(2), bloque: 1, at: 0.2},
    {src: V(3), bloque: 2, at: 0.1},
    {src: V(4), bloque: 3, at: 0.1},
    {src: V(5), bloque: 4, at: 0.0},
    {src: V(6), bloque: 5, at: 0.3},
  ],
  subtitulos: [
    {bloque: 1, at: 0.2, voz: 1.7, texto: 'Tus alumnos ven el horario'},
    {bloque: 1, at: 1.9, voz: 1.25, texto: 'y eligen su clase'},
    {bloque: 2, at: 0.1, voz: 1.9, texto: 'Apartan su lugar con su nombre'},
    {bloque: 2, at: 2.0, voz: 2.2, texto: 'y su WhatsApp, sin descargar nada'},
    {bloque: 3, at: 0.1, voz: 1.3, texto: 'Pagan ahí mismo,'},
    {bloque: 3, at: 1.4, voz: 1.7, texto: 'con Apple Pay o tarjeta'},
    {bloque: 4, at: 0.0, voz: 2.7, texto: 'Y les llega su confirmación por WhatsApp'},
    {bloque: 4, at: 2.75, voz: 2.2, texto: 'Tú no contestas ni un mensaje'},
  ],
  efectos: [
    {src: A('whoosh.mp3'), bloque: 0, at: 1.6, volume: 0.5},
    // payOk: empieza el segundo corte del paso 3 (72 frames)
    {src: A('ding.mp3'), bloque: 3, at: 72 / 30, volume: 0.6},
    {src: A('notificacion.mp3'), bloque: 4, at: 0.4, volume: 0.55},
  ],
};
