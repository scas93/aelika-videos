import React from 'react';
import {PiezaConfig} from '../../../core/pieza';
import {PostFoto, PostFotoProps} from '../../../scenes/post-foto';

/**
 * Post · campaña Pedidos de Rosca de Reyes · papel Convencer (un argumento fuerte, con foto): encargos en orden.
 * Foto a sangre del obrador en plena temporada; el gancho en tarjeta blanca; la bajada es el mensaje principal y los
 * otros dos argumentos van como palomitas.
 */
const NOMBRE = '20261208-post-b2b-encargos';
const FOTO = `marketing/${NOMBRE}/obrador.png`;

const post: PostFotoProps = {
  foto: FOTO,
  pos: '50% 60%',
  titular: ['Encargos sin libreta', 'ni recados perdidos', '.'],
  bajada: 'Tus clientes encargan para el día y la hora que quieren, y tú confirmas.',
  puntos: ['Pagan al encargar', 'Tu WhatsApp contesta solo'],
  cta: 'Pide una demo',
  look: {acento: 'rosa', fondo: 'tinta', gancho: 'tarjeta', paso: 'numero', subtitulos: 'oscuro', cierre: 'tinta'},
};

export const igPostB2bEncargos: PiezaConfig = {
  id: 'IgPostB2bEncargos',
  nombre: NOMBRE,
  formato: 'post',
  archivos: [FOTO],
  laminas: [{id: 'post', Component: () => <PostFoto {...post} />, textos: [post.titular.join(' '), post.bajada!, ...post.puntos!, post.cta!]}],
};
