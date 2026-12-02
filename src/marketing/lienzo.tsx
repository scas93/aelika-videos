import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Img, continueRender, delayRender, staticFile} from 'remotion';
import '@fontsource/figtree/400.css';
import '@fontsource/figtree/600.css';
import '@fontsource/figtree/700.css';

/**
 * Tokens de la guía Aelika Redes (guia-redes/project/tokens.json) para piezas de Instagram.
 * Son fijos: no cambian con el tema del teléfono.
 */
export const P = {
  fondoClaro: '#F6F6F9',
  fondoBlanco: '#FFFFFF',
  fondoTinta: '#0B0B14',
  fondoAzul: '#E3EBFF',
  fondoVioleta: '#ECE5FF',
  fondoRosa: '#FFE3EF',
  tinta: '#0B0B14',
  tintaSuave: '#3A3A4A',
  sobreTinta: '#FFFFFF',
  resaltado: '#6A3DF0',
  resaltadoOscuro: '#B39DFF',
  /** palabra que se está diciendo en los subtítulos (pieza-subtitulo-resaltado) */
  subtituloResaltado: '#8FB0FF',
  azul: '#2F6BFF',
  violeta: '#7B4DFF',
  rosa: '#FF6FAE',
  velo: 'rgba(11, 11, 20, 0.55)',
  margen: 72,
  /** franja de arriba y abajo que se pierde en el recorte 3:4 de la cuadrícula del perfil */
  recortePerfil: 45,
  radio: 32,
} as const;

export const FIGTREE = 'Figtree, "Noto Color Emoji", sans-serif';

/** Escala de texto de la guía (tamaño en px del lienzo de 1080 / peso). */
export const T = {
  dato: {fontSize: 220, fontWeight: 700, lineHeight: 0.95, letterSpacing: '-0.04em'},
  gancho: {fontSize: 112, fontWeight: 600, lineHeight: 1.02, letterSpacing: '-0.03em'},
  titular: {fontSize: 84, fontWeight: 600, lineHeight: 1.05, letterSpacing: '-0.025em'},
  titularSm: {fontSize: 64, fontWeight: 600, lineHeight: 1.1, letterSpacing: '-0.02em'},
  subtitulo: {fontSize: 54, fontWeight: 700, lineHeight: 1.15},
  cuerpo: {fontSize: 40, fontWeight: 400, lineHeight: 1.35},
  cta: {fontSize: 44, fontWeight: 700, lineHeight: 1},
  eyebrow: {fontSize: 30, fontWeight: 700, lineHeight: 1.25, letterSpacing: '0.06em', textTransform: 'uppercase'},
} satisfies Record<string, React.CSSProperties>;

/** Espera a que Figtree cargue antes de capturar el cuadro. */
const useFonts = () => {
  const [handle] = useState(() => delayRender('Figtree'));
  useEffect(() => {
    document.fonts.ready.then(() => continueRender(handle));
  }, [handle]);
};

/** Lienzo base de una pieza: fondo, letra Figtree y tinta. */
export const Lienzo: React.FC<{fondo?: string; color?: string; children: React.ReactNode}> = ({fondo = P.fondoClaro, color = P.tinta, children}) => {
  useFonts();
  return <AbsoluteFill style={{background: fondo, color, fontFamily: FIGTREE, textWrap: 'balance'} as React.CSSProperties}>{children}</AbsoluteFill>;
};

/** Foto a sangre (cubre el lienzo). `pos` es el object-position, p. ej. "50% 70%". */
export const FotoSangre: React.FC<{src: string; pos?: string}> = ({src, pos = '50% 50%'}) => (
  <Img src={staticFile(src)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: pos}} />
);

/** Velo de tinta (pieza-velo) en degradado desde un borde, para poner texto blanco sobre una foto. */
export const Velo: React.FC<{desde: 'arriba' | 'abajo'; alto: number; fuerza?: number}> = ({desde, alto, fuerza = 0.55}) => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      right: 0,
      height: alto,
      [desde === 'arriba' ? 'top' : 'bottom']: 0,
      background: `linear-gradient(${desde === 'arriba' ? '180deg' : '0deg'}, rgba(11,11,20,${fuerza}) 0%, rgba(11,11,20,${fuerza * 0.85}) 45%, rgba(11,11,20,0) 100%)`,
    }}
  />
);

/** Píldora de llamada a la acción (pieza-cta). `claro`: para fondos oscuros o fotos con velo. */
export const PildoraCta: React.FC<{texto: string; claro?: boolean; icono?: React.ReactNode}> = ({texto, claro, icono}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 18,
      padding: '28px 48px',
      borderRadius: 999,
      background: claro ? P.fondoBlanco : P.fondoTinta,
      color: claro ? P.tinta : P.sobreTinta,
      ...T.cta,
    }}
  >
    {icono}
    {texto}
  </div>
);

/** Ícono de WhatsApp en línea (para la píldora de CTA). */
export const IconoWhatsApp: React.FC<{size?: number; color?: string}> = ({size = 44, color = '#25D366'}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden>
    <path
      fill={color}
      d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"
    />
  </svg>
);
