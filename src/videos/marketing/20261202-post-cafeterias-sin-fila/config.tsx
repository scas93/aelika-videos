import React from 'react';
import {PiezaConfig} from '../../../core/pieza';
import {PostFoto, PostFotoProps} from '../../../scenes/post-foto';

const NOMBRE = '20261202-post-cafeterias-sin-fila';
const FOTO = `marketing/${NOMBRE}/barra.png`;

const post: PostFotoProps = {
  foto: FOTO,
  pos: '50% 60%',
  eyebrow: '¿Tu fila de la mañana espanta clientes?',
  titular: ['Tus clientes ya pagaron', 'antes de llegar'],
  pasos: ['Piden', 'Pagan', 'Pasan por él'],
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
      textos: [post.eyebrow!, post.titular.join(' '), post.pasos!.join(' · '), post.cta!],
    },
  ],
};
