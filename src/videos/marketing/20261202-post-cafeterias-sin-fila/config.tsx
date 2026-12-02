import React from 'react';
import {PiezaConfig} from '../../../core/pieza';
import {PostFoto, PostFotoProps} from '../../../scenes/post-foto';

const NOMBRE = '20261202-post-cafeterias-sin-fila';
const FOTO = `marketing/${NOMBRE}/barra.png`;

const post: PostFotoProps = {
  foto: FOTO,
  pos: '50% 60%',
  titular: ['¿Tu fila de la mañana', 'espanta clientes', '?'],
  bajada: 'Con Aelika piden y pagan antes de llegar.',
  pasos: ['Piden', 'Pagan', 'Recogen su café'],
  cta: 'Escríbenos por WhatsApp',
};

export const igPostCafeteriasSinFila: PiezaConfig = {
  id: 'IgPostCafeteriasSinFila',
  nombre: NOMBRE,
  formato: 'post',
  archivos: [FOTO],
  laminas: [
    {
      id: 'post',
      Component: () => <PostFoto {...post} />,
      textos: [post.titular.join(' '), post.bajada!, post.pasos!.join(' · '), post.cta!],
    },
  ],
};
