import {ReelConfig} from '../../../core/pieza';
import {fuerzaGym} from '../../demos/fuerza-gym/config';

/**
 * Reel de 13 s: "Así se reserva una clase en 20 segundos" (gimnasios · clases).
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
    // 1 · 3–6.5 s · ven el horario (elige el día y aparecen las clases con sus lugares), con zoom a los días y la lista
    {tipo: 'telefono', paso: {n: 1, texto: 'Ven el horario'}, cortes: [{escena: clases, desde: 120, hasta: 225, zoom: {k: 1.45, y: 0.4}}]},
    // 2 · 6.5–10.7 s · toca la clase → Apple Pay → Listo → reservada (sin el fondo gris de la hoja de pago)
    {
      tipo: 'telefono',
      paso: {n: 2, texto: 'Reservan y pagan'},
      cortes: [
        {escena: clases, desde: 338, hasta: 378, zoom: {k: 1.4, y: 0.4}},
        {escena: clases, desde: 772, hasta: 792, zoom: {k: 1.4, y: 0.66}},
        {escena: clases, desde: 852, hasta: 872, zoom: {k: 1.5, y: 0.74}},
        {escena: clases, desde: 905, hasta: 950, zoom: {k: 1.3, y: 0.45}},
      ],
    },
    // 3 · 10.7–13.2 s · cierre (t-cierre)
    {tipo: 'cierre', dur: 75, frase: ['El mostrador digital', 'de tu negocio'], cta: 'Pide una demo'},
  ],
  voz: [
    {src: V(1), bloque: 0, at: 0.1},
    {src: V(2), bloque: 1, at: 0.2},
    {src: V(3), bloque: 2, at: 0.1},
    {src: V(4), bloque: 3, at: 0.3},
  ],
  subtitulos: [
    {bloque: 1, at: 0.2, voz: 2.4, texto: 'Tus alumnos ven el horario de la semana'},
    {bloque: 2, at: 0.1, voz: 3.2, texto: 'Reservan su lugar y pagan ahí mismo'},
  ],
  efectos: [
    {src: A('whoosh.mp3'), bloque: 0, at: 1.6, volume: 0.5},
    // payOk: empieza el tercer corte (40 + 20 frames)
    {src: A('ding.mp3'), bloque: 2, at: 60 / 30, volume: 0.6},
  ],
};
