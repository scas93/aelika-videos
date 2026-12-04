import React from 'react';
import {PiezaConfig} from '../../../core/pieza';
import {LaminaCta, LaminaGancho, LaminaPuntos, LaminaTelefono, textoTitular, Titular} from '../../../scenes/laminas';
import {encargoRosca, laEspiga} from '../c20261207-rosca/escenas';

/**
 * Carrusel de 5 láminas · campaña Pedidos de Rosca de Reyes · papel Explicar (paso a paso, para guardar).
 * 1 gancho (la clienta escribiendo frente a la vitrina) · 2 paso 1: eligen qué y cuándo · 3 paso 2: tú confirmas ·
 * 4 los tres argumentos · 5 CTA sobre tinta con el logo.
 */
const NOMBRE = '20261209-carrusel-panaderias-encargos';
const FOTO = `marketing/${NOMBRE}/vitrina-clienta.png`;
const LOOK = {acento: 'rosa', fondo: 'tinte', gancho: 'centro', paso: 'circulo', subtitulos: 'claro', cierre: 'tinta'} as const;

const gancho: Titular = ['“¿Me apartas', 'un pastel para el sábado?', '”'];
const ganchoBajada = 'En temporada de Reyes llegan cientos así. Así los ordenas:';
const p1: Titular = ['Eligen qué', 'y para cuándo'];
const p1c = 'Tu cliente elige sus roscas, el día y la hora desde tu WhatsApp.';
const p2: Titular = ['Tú', 'confirmas'];
const p2c = 'El encargo te llega completo: lo confirmas o propones otra hora.';
const pt: Titular = ['Y en plena temporada,', 'tú tranquilo'];
const puntos = [
  {titulo: 'Encargos en orden', texto: 'Ningún encargo se queda en un recado.'},
  {titulo: 'Pagan por adelantado', texto: 'Como ya pagaron, nadie te deja plantado.'},
  {titulo: 'Tu WhatsApp contesta solo', texto: 'Tú no contestas ni un mensaje.'},
];
const cta: Titular = ['Llega a Reyes con', 'tus encargos en orden'];

export const igCarruselPanaderiasEncargos: PiezaConfig = {
  id: 'IgCarruselPanaderiasEncargos',
  nombre: NOMBRE,
  formato: 'carrusel',
  archivos: [FOTO],
  laminas: [
    {id: '1-gancho', Component: () => <LaminaGancho h={1350} foto={FOTO} pos="50% 50%" gancho={gancho} bajada={ganchoBajada} desliza look={LOOK} />, textos: [textoTitular(gancho), ganchoBajada]},
    {
      id: '2-paso-1',
      Component: () => <LaminaTelefono h={1350} paso={1} eyebrow="Paso 1 de 2" titular={p1} cuerpo={p1c} telefono={{escena: encargoRosca, frame: 520, brand: laEspiga, alto: 1300}} telefonoTop={560} look={LOOK} />,
      textos: [textoTitular(p1), p1c],
    },
    {
      id: '3-paso-2',
      Component: () => <LaminaTelefono h={1350} paso={2} eyebrow="Paso 2 de 2" titular={p2} cuerpo={p2c} telefono={{escena: encargoRosca, frame: 780, brand: laEspiga, alto: 1300}} telefonoTop={560} look={LOOK} />,
      textos: [textoTitular(p2), p2c],
    },
    {id: '4-argumentos', Component: () => <LaminaPuntos h={1350} titular={pt} puntos={puntos} look={LOOK} />, textos: [textoTitular(pt), ...puntos.flatMap((p) => [p.titulo, p.texto])]},
    {id: '5-cta', Component: () => <LaminaCta h={1350} titular={cta} cta="Pide una demo" look={LOOK} />, textos: [textoTitular(cta), 'Pide una demo']},
  ],
};
