import React from 'react';
import {PiezaConfig} from '../../../core/pieza';
import {PostFoto, PostFotoProps} from '../../../scenes/post-foto';

const NOMBRE = '20261203-post-b2b-conciliacion-2';
const FOTO = `marketing/${NOMBRE}/escritorio.png`;

// Problema → solución: el gancho (el problema, en pregunta) es el titular; la bajada da la solución (texto principal)
// y los tres argumentos van como palomitas, en orden.
const post: PostFotoProps = {
  foto: FOTO,
  pos: '50% 70%',
  titular: ['¿Cierras el día cuadrando', 'pagos contra pedidos', '?'],
  bajada: 'Con Aelika, tu conciliación se hace sola.',
  puntos: ['Cada pago, ligado a su pedido', 'Entra directo a tu ERP', 'Crédito, recordatorios y pronto pago'],
  cta: 'Pide una demo',
};

export const igPostB2bConciliacion2: PiezaConfig = {
  id: 'IgPostB2bConciliacion2',
  nombre: NOMBRE,
  formato: 'post',
  archivos: [FOTO],
  laminas: [
    {
      id: 'post',
      Component: () => <PostFoto {...post} />,
      textos: [post.titular.join(' '), post.bajada!, ...post.puntos!, post.cta!],
    },
  ],
};
