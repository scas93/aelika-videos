import React from 'react';
import {PiezaConfig} from '../../../core/pieza';
import {PostFoto, PostFotoProps} from '../../../scenes/post-foto';

const NOMBRE = '20261203-post-b2b-conciliacion';
const FOTO = `marketing/${NOMBRE}/bodega.png`;

// Problema → solución: el problema en el eyebrow, el gancho (solución) como titular, el argumento 1 en la bajada
// y los argumentos 2 y 3 como palomitas.
const post: PostFotoProps = {
  foto: FOTO,
  pos: '50% 60%',
  eyebrow: 'Sin cruzar depósitos a mano',
  titular: ['Tu conciliación', 'se hace sola', '.'],
  bajada: 'Cada pago queda ligado a su pedido.',
  puntos: ['Entra directo a tu ERP', 'Crédito, recordatorios y pronto pago'],
  cta: 'Pide una demo',
};

export const igPostB2bConciliacion: PiezaConfig = {
  id: 'IgPostB2bConciliacion',
  nombre: NOMBRE,
  formato: 'post',
  archivos: [FOTO],
  laminas: [
    {
      id: 'post',
      Component: () => <PostFoto {...post} />,
      textos: [post.eyebrow!, post.titular.join(' '), post.bajada!, ...post.puntos!, post.cta!],
    },
  ],
};
