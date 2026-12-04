import {ReelConfig} from '../../../core/pieza';
import {C, encargoRosca, laEspiga, pagoRosca} from '../c20261207-rosca/escenas';

/**
 * Historia en video de ~15 s · campaña Pedidos de Rosca de Reyes · papel Mostrar (la app en corto + Responde DEMO).
 * Usa la plantilla de reel en 9:16 (la zona segura de reel, 420 abajo, cubre la de historia, 340).
 * Gancho sobre la bodega con cajas de roscas (el teléfono se asoma) → 1 encargan para el día y la hora → 2 pagan al encargar →
 * cierre con "Responde DEMO" (el sticker de respuesta o enlace se pone al programar).
 * Frames de encargoRosca: toques 34/54/68 · día 446 · hora 486 · enviar 668 · enviado 690. pagoRosca: pagado 156 · listo 188.
 */
const NOMBRE = '20261210-historia-b2b-encargos';
const A = (f: string) => `marketing/${NOMBRE}/${f}`;
const V = (n: number) => `narracion/${NOMBRE}/${String(n).padStart(2, '0')}.mp3`;

export const igHistoriaB2bEncargos: ReelConfig = {
  id: 'IgHistoriaB2bEncargos',
  nombre: NOMBRE,
  brand: laEspiga,
  look: {acento: 'rosa', fondo: 'claro', gancho: 'tarjeta', paso: 'pildora', subtitulos: 'oscuro', cierre: 'color'},
  musica: {src: C('musica.mp3'), volume: 0.15},
  bloques: [
    {tipo: 'foto', dur: 84, foto: A('cajas.png'), pos: '50% 70%', texto: ['Así llegan', 'los encargos', 'de la semana'], asoma: 1.6},
    {
      tipo: 'telefono',
      paso: {n: 1, texto: 'Encargan para el día'},
      cortes: [
        {escena: encargoRosca, desde: 50, hasta: 110, zoom: {k: 1.35, y: 0.42}},
        {escena: encargoRosca, desde: 440, hasta: 496, zoom: {k: 1.4, y: 0.45}},
        {escena: encargoRosca, desde: 672, hasta: 716, zoom: {k: 1.3, y: 0.42}},
      ],
    },
    {tipo: 'telefono', paso: {n: 2, texto: 'Pagan al encargar'}, cortes: [{escena: pagoRosca, desde: 150, hasta: 240, zoom: {k: 1.35, y: 0.45}}]},
    {tipo: 'cierre', dur: 96, frase: ['¿Lo quieres', 'en tu negocio?'], cta: 'Responde DEMO'},
  ],
  voz: [
    {src: V(1), bloque: 0, at: 0.1},
    {src: V(2), bloque: 1, at: 0.5},
    {src: V(3), bloque: 2, at: 0.1},
    {src: V(4), bloque: 3, at: 0.2},
  ],
  subtitulos: [
    {bloque: 1, at: 0.5, voz: 1.8, texto: 'Tus clientes encargan para el día'},
    {bloque: 1, at: 2.35, voz: 2.0, texto: 'y la hora que quieren, y tú confirmas'},
    {bloque: 2, at: 0.1, voz: 2.3, texto: 'Como ya pagaron, nadie te deja plantado'},
  ],
  efectos: [
    {src: C('whoosh.mp3'), bloque: 0, at: 1.6, volume: 0.5},
    {src: C('ding.mp3'), bloque: 2, at: 6 / 30, volume: 0.6},
  ],
};
