import {ReelConfig} from '../../../core/pieza';
import {fuerzaGym} from '../../demos/fuerza-gym/config';
import {whatsappChat} from '../../../scenes/whatsapp';

/**
 * Reel de ~29 s: WhatsApp con el asistente y la reserva completa: "Así se reserva una clase en 20 segundos" (gimnasios · clases).
 * Escenas del teléfono: el storefront de clases de la demo genérica Fuerza Gym (marca ficticia), en cortes.
 * Frames locales de classesStorefront: schedule 120 · tapDay 150 · tapClass 338 · sheetIn 352 · tapApplePay 782 · paySheet 792 · payOk 852 · done 900.
 */
const NOMBRE = '20261202-reel-gimnasios-clases';
const A = (f: string) => `marketing/${NOMBRE}/${f}`;
const V = (n: number) => `narracion/${NOMBRE}/${String(n).padStart(2, '0')}.mp3`;
const clases = fuerzaGym.scenes.find((s) => s.id === 'storefront-clases')!;
// WhatsApp: el alumno saluda, el asistente contesta con el menú (agendar, mis reservas, preguntas frecuentes)
// y al elegir "Agendar una clase" le manda el enlace para reservar.
const chat = whatsappChat({
  title: 'Fuerza Gym',
  statusTime: '10:13',
  time: '10:13',
  notice: true,
  script: [
    {from: 'user', text: 'Hola', pause: 6},
    {
      from: 'bot',
      text: '¡Hola! 💪 Bienvenido a *Fuerza Gym*. ¿Qué quieres hacer?',
      menu: {items: ['Agendar una clase', 'Ver mis reservas', 'Preguntas frecuentes']},
      typing: 16,
      pause: 70, // el menú se queda a la vista mientras la voz nombra las opciones
      tapMenu: 0,
    },
    {
      from: 'bot',
      text: '*¡Va!* 🔥\nAparta tu lugar en segundos: elige tu clase, tu horario y tu coach.',
      card: {image: 'fuerza-gym/photo-gym.jpg', footer: 'reservas.fuerzagym.mx', button: 'Reservar mi clase'},
      tap: true,
      typing: 14,
    },
  ],
  hold: 18,
});

export const igReelGimnasiosClases: ReelConfig = {
  id: 'IgReelGimnasiosClases',
  nombre: NOMBRE,
  brand: fuerzaGym.brand,
  feed: true,
  musica: {src: A('musica.mp3'), volume: 0.15},
  bloques: [
    // 0 · 0–3 s · gancho sobre la foto; a los 1.8 s se asoma el teléfono con WhatsApp
    {tipo: 'foto', dur: 90, foto: A('estudio.png'), pos: '50% 60%', texto: ['Así se reserva una clase', 'en 20 segundos'], asoma: 1.8},
    // 1 · WhatsApp: "Hola" → el asistente contesta con el menú (agendar, mis reservas, preguntas frecuentes) → agenda → enlace
    {tipo: 'telefono', paso: {n: 1, texto: 'Te escriben por WhatsApp'}, cortes: [{escena: chat, desde: 36, hasta: chat.duration, zoom: {k: 1.45, y: 0.66}}]},
    // 2 · ven el horario y tocan la clase (se abre su detalle)
    {
      tipo: 'telefono',
      paso: {n: 2, texto: 'Eligen su clase'},
      cortes: [
        {escena: clases, desde: 120, hasta: 183, zoom: {k: 1.45, y: 0.4}},
        {escena: clases, desde: 338, hasta: 380, zoom: {k: 1.35, y: 0.45}},
      ],
    },
    // 3 · apartan su lugar: nombre, WhatsApp y código
    {tipo: 'telefono', paso: {n: 3, texto: 'Apartan su lugar'}, cortes: [{escena: clases, desde: 508, hasta: 636, zoom: {k: 1.3, y: 0.42}}]},
    // 4 · eligen cómo pagar → Apple Pay → Listo (sin la hoja gris)
    {
      tipo: 'telefono',
      paso: {n: 4, texto: 'Pagan ahí mismo'},
      cortes: [
        {escena: clases, desde: 720, hasta: 792, zoom: {k: 1.3, y: 0.58}},
        {escena: clases, desde: 852, hasta: 882, zoom: {k: 1.5, y: 0.74}},
      ],
    },
    // 5 · lugar apartado y confirmación; el argumento: tú no contestas ni un mensaje
    {tipo: 'telefono', paso: {n: 5, texto: 'Les llega su confirmación'}, cortes: [{escena: clases, desde: 900, hasta: 1050, zoom: {k: 1.3, y: 0.45}}]},
    // 6 · cierre: la voz dice la frase de marca y el CTA; medio segundo de aire al final
    {tipo: 'cierre', dur: 126, frase: ['El mostrador digital', 'de tu negocio'], cta: 'Pide una demo'},
  ],
  voz: [
    {src: V(1), bloque: 0, at: 0.1},
    {src: V(2), bloque: 1, at: 0.2},
    {src: V(3), bloque: 2, at: 0.2},
    {src: V(4), bloque: 3, at: 0.1},
    {src: V(5), bloque: 4, at: 0.1},
    {src: V(6), bloque: 5, at: 0.0},
    {src: V(7), bloque: 6, at: 0.2},
  ],
  subtitulos: [
    {bloque: 1, at: 0.2, voz: 2.5, texto: 'Tus alumnos te escriben por WhatsApp'},
    {bloque: 1, at: 2.75, voz: 2.1, texto: 'para agendar, ver sus reservas'},
    {bloque: 1, at: 4.9, voz: 1.4, texto: 'o resolver dudas'},
    {bloque: 2, at: 0.2, voz: 2.4, texto: 'Ven el horario y eligen su clase'},
    {bloque: 3, at: 0.1, voz: 1.9, texto: 'Apartan su lugar con su nombre'},
    {bloque: 3, at: 2.0, voz: 2.2, texto: 'y su WhatsApp, sin descargar nada'},
    {bloque: 4, at: 0.1, voz: 1.3, texto: 'Pagan ahí mismo,'},
    {bloque: 4, at: 1.4, voz: 1.7, texto: 'con Apple Pay o tarjeta'},
    {bloque: 5, at: 0.0, voz: 2.7, texto: 'Y les llega su confirmación por WhatsApp'},
    {bloque: 5, at: 2.75, voz: 2.2, texto: 'Tú no contestas ni un mensaje'},
  ],
  efectos: [
    {src: A('whoosh.mp3'), bloque: 0, at: 1.8, volume: 0.5},
    // payOk: empieza el segundo corte del paso 3 (72 frames)
    {src: A('ding.mp3'), bloque: 4, at: 72 / 30, volume: 0.6},
    {src: A('notificacion.mp3'), bloque: 5, at: 0.4, volume: 0.55},
  ],
};
