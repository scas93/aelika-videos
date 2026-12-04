import {ReelConfig} from '../../../core/pieza';
import {C, chatRosca, encargoRosca, laEspiga, pagoRosca} from '../c20261207-rosca/escenas';

/**
 * Reel de ~28 s · campaña Pedidos de Rosca de Reyes · papel Atraer (problema → solución con el flujo en la app).
 * Gancho (panadera cobrando con el celular en la mano) → problema (libreta de recados) con el teléfono asomándose →
 * 1 WhatsApp contesta solo → 2 eligen roscas y día → 3 confirmas y te pagan (+ argumento) → cierre.
 * Escenas de la panadería ficticia La Espiga (../c20261207-rosca/escenas.tsx).
 * Frames: chatRosca menú 46 · toque menú 114 · toque tarjeta 194 · encargoRosca toques 34/54/68 · scroll 128 · día 446 · hora 486 ·
 * pagoRosca pago 10 · tarjeta 56 · pagado 156 · listo 188.
 */
const NOMBRE = '20261207-reel-b2b-whatsapp';
const A = (f: string) => `marketing/${NOMBRE}/${f}`;
const V = (n: number) => `narracion/${NOMBRE}/${String(n).padStart(2, '0')}.mp3`;

export const igReelB2bWhatsapp: ReelConfig = {
  id: 'IgReelB2bWhatsapp',
  nombre: NOMBRE,
  brand: laEspiga,
  feed: true,
  look: {acento: 'rosa', fondo: 'tinta', gancho: 'tarjeta', paso: 'pildora', subtitulos: 'claro', cierre: 'color'},
  musica: {src: C('musica.mp3'), volume: 0.15},
  bloques: [
    // 0 · 0–3 s · gancho sobre la foto del mostrador
    {tipo: 'foto', dur: 90, foto: A('mostrador.png'), pos: '50% 70%', texto: ['¿Contestas WhatsApp', 'mientras cobras', '?']},
    // 1 · el problema: la libreta de recados; a los 3.4 s se asoma el teléfono con el chat
    {tipo: 'foto', dur: 138, foto: A('libreta.png'), pos: '50% 75%', texto: ['Contestar', 'pedido por pedido', 'se come tu día'], asoma: 3.4},
    // 2 · WhatsApp: pregunta por roscas para el 6 → el asistente contesta solo con el menú → enlace
    {tipo: 'telefono', paso: {n: 1, texto: 'Tu WhatsApp contesta solo'}, cortes: [{escena: chatRosca, desde: 36, hasta: 200, zoom: {k: 1.4, y: 0.62}}]},
    // 3 · eligen sus roscas (toques y scroll) y el miércoles 6 a las 9:00
    {
      tipo: 'telefono',
      paso: {n: 2, texto: 'Eligen qué y para cuándo'},
      cortes: [
        {escena: encargoRosca, desde: 24, hasta: 120, zoom: {k: 1.35, y: 0.42}},
        {escena: encargoRosca, desde: 432, hasta: 500, zoom: {k: 1.4, y: 0.38}},
      ],
    },
    // 4 · ya confirmado: pagan con tarjeta → encargo confirmado; remata el argumento
    {
      tipo: 'telefono',
      paso: {n: 3, texto: 'Confirmas y te pagan'},
      cortes: [
        {escena: pagoRosca, desde: 4, hasta: 66, zoom: {k: 1.3, y: 0.55}},
        {escena: pagoRosca, desde: 150, hasta: 284, zoom: {k: 1.35, y: 0.45}},
      ],
    },
    // 5 · cierre: frase de marca y CTA dichos, con aire al final
    {tipo: 'cierre', dur: 126, frase: ['El mostrador digital', 'de tu negocio'], cta: 'Pide una demo'},
  ],
  voz: [
    {src: V(1), bloque: 0, at: 0.1},
    {src: V(2), bloque: 1, at: 0.1},
    {src: V(3), bloque: 2, at: 0.6},
    {src: V(4), bloque: 3, at: 0.1},
    {src: V(5), bloque: 4, at: 0.1},
    {src: V(6), bloque: 4, at: 4.4},
    {src: V(7), bloque: 5, at: 0.3},
  ],
  subtitulos: [
    {bloque: 2, at: 0.6, voz: 2.1, texto: 'Con Aelika, tu WhatsApp contesta solo'},
    {bloque: 2, at: 2.75, voz: 1.3, texto: 'y les manda tu catálogo'},
    {bloque: 3, at: 0.1, voz: 2.2, texto: 'Tu cliente elige sus roscas y para cuándo'},
    {bloque: 3, at: 2.4, voz: 2.3, texto: 'Ningún encargo se queda en un recado'},
    {bloque: 4, at: 0.1, voz: 1.9, texto: 'Tú confirmas y paga ahí mismo'},
    {bloque: 4, at: 2.05, voz: 2.3, texto: 'Como ya pagaron, nadie te deja plantado'},
    {bloque: 4, at: 4.4, voz: 2.1, texto: 'Y tú no contestas ni un mensaje'},
  ],
  efectos: [
    {src: C('whoosh.mp3'), bloque: 1, at: 3.4, volume: 0.5},
    // llega la respuesta del asistente (turn1 = 46, el corte empieza en 36)
    {src: C('notificacion.mp3'), bloque: 2, at: 10 / 30, volume: 0.5},
    // pagado: 6 cuadros después de empezar el segundo corte (62 cuadros)
    {src: C('ding.mp3'), bloque: 4, at: 68 / 30, volume: 0.6},
  ],
};
