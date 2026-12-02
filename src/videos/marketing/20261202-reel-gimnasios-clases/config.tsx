import {ReelConfig} from '../../../core/pieza';
import {fuerzaGym} from '../../demos/fuerza-gym/config';

/**
 * Reel de 15 s: "Así se reserva una clase en 20 segundos" (gimnasios · clases).
 * Escenas del teléfono: el storefront de clases de la demo genérica Fuerza Gym (marca ficticia), en cortes.
 * Frames locales de classesStorefront: schedule 120 · tapDay 150 · tapClass 338 · sheetIn 352 · paySheet 792 · payOk 852.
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
  bloques: [
    // 0 · 0–3 s · gancho sobre la foto
    {tipo: 'foto', dur: 90, foto: A('estudio.png'), pos: '50% 60%', texto: ['Así se reserva una clase', 'en 20 segundos']},
    // 1 · 3–7.5 s · ven el horario (elige el día y aparecen las clases con sus lugares)
    {tipo: 'telefono', paso: {n: 1, texto: 'Ven el horario'}, cortes: [{escena: clases, desde: 120, hasta: 255}]},
    // 2 · 7.5–12 s · eligen la clase y pagan (Apple Pay → pagado)
    {
      tipo: 'telefono',
      paso: {n: 2, texto: 'Reservan y pagan'},
      cortes: [
        {escena: clases, desde: 338, hasta: 378},
        {escena: clases, desde: 785, hasta: 880},
      ],
    },
    // 3 · 12–15 s · cierre
    {tipo: 'cierre', dur: 90, frase: ['El mostrador digital', 'de tu negocio'], cta: 'Pide una demo'},
  ],
  voz: [
    {src: V(1), bloque: 0, at: 0.1},
    {src: V(2), bloque: 1, at: 0.2},
    {src: V(3), bloque: 2, at: 0.1},
    {src: V(4), bloque: 3, at: 0.6},
  ],
  subtitulos: [
    {bloque: 1, at: 0.2, texto: 'Tus alumnos ven el horario de la semana'},
    {bloque: 2, at: 0.1, texto: 'Reservan su lugar y pagan ahí mismo'},
  ],
  efectos: [
    {src: A('whoosh.mp3'), bloque: 1, at: 0, volume: 0.5},
    // payOk: 40 frames del primer corte + (852 - 785)
    {src: A('ding.mp3'), bloque: 2, at: (40 + 852 - 785) / 30, volume: 0.6},
  ],
};
