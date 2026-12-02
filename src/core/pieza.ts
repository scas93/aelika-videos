import React from 'react';

/**
 * Pieza FIJA de Instagram (post, carrusel o historia fija): una composición de Remotion con un frame por lámina.
 * Se exporta como PNG con `node scripts/stills.mjs <Id> out/marketing/<pieza> 0 1 2 … --scale 1`
 * (o `npm run render -- <Id>`, que detecta que es una pieza y saca todas sus láminas).
 */
export type PiezaFormato = 'post' | 'carrusel' | 'historia';

export const PIEZA_SIZES: Record<PiezaFormato, {width: number; height: number}> = {
  post: {width: 1080, height: 1350},
  carrusel: {width: 1080, height: 1350},
  historia: {width: 1080, height: 1920},
};

export type Lamina = {
  /** nombre corto de la lámina (gancho, paso-1, cta…); da nombre al PNG */
  id: string;
  Component: React.FC;
  /** textos que se ven en la lámina, para que `check` cuente palabras y tamaños */
  textos?: string[];
};

export type PiezaConfig = {
  /** Id de la composición: `Ig` + nombre en CamelCase sin la fecha (p. ej. IgPostCafeteriasSinFila) */
  id: string;
  /** nombre de la pieza (AAAAMMDD-formato-negocio-tema): carpeta del repo, de out/marketing y documento del estudio */
  nombre: string;
  formato: PiezaFormato;
  laminas: Lamina[];
  /** archivos de public/ que usa la pieza (fotos), para que `check` revise que existan */
  archivos?: string[];
};

// ------------------------------------------------------------------ reels (video de Instagram)
// Un reel es una lista de BLOQUES (gancho con foto, teléfono con cortes de escenas de las demos, cierre de marca)
// más voz, subtítulos y efectos anclados a los bloques. La misma config se registra en 9:16 (`<Id>`) y,
// con `feed: true`, en 4:5 nativo (`<Id>-4x5`), con el mismo contenido acomodado a cada lienzo.

/** Un corte de una escena del teléfono: frames locales [desde, hasta) de la escena. */
export type CorteEscena = {escena: import('./types').PhoneScene; desde: number; hasta: number};

export type ReelBloque =
  | {
      tipo: 'foto';
      dur: number;
      foto: string;
      /** object-position de la foto */
      pos?: string;
      /** texto grande (pieza-gancho): antes, frase resaltada, después */
      texto: [string, string, string?];
    }
  | {
      tipo: 'telefono';
      dur?: number; // por defecto, la suma de los cortes
      /** paso numerado arriba del teléfono (pieza-titular-sm) */
      paso?: {n: number; texto: string};
      cortes: CorteEscena[];
    }
  | {tipo: 'cierre'; dur: number; frase: [string, string]; cta: string};

/** Algo anclado a un bloque: `bloque` es su índice y `at` los segundos desde su inicio. */
export type AnclaReel = {bloque: number; at?: number};

export type ReelConfig = {
  /** Id de la composición (9:16). La versión de feed se registra como `<Id>-4x5`. */
  id: string;
  nombre: string;
  /** marca del negocio de ejemplo que usan las escenas del teléfono */
  brand: import('./brand').Brand;
  bloques: ReelBloque[];
  voz?: (AnclaReel & {src: string; volume?: number})[];
  /** subtítulos: repiten la voz palabra por palabra; duran hasta el siguiente o el fin del bloque */
  subtitulos?: (AnclaReel & {texto: string; hasta?: number})[];
  efectos?: (AnclaReel & {src: string; volume?: number})[];
  /** música (vacío si se publica con audio en tendencia de Instagram) */
  musica?: {src: string; volume?: number};
  feed?: boolean;
};

export const bloqueDur = (b: ReelBloque) => (b.tipo === 'telefono' ? b.dur ?? b.cortes.reduce((s, c) => s + c.hasta - c.desde, 0) : b.dur);
export const bloqueInicios = (cfg: ReelConfig) => {
  let t = 0;
  return cfg.bloques.map((b) => {
    const s = t;
    t += bloqueDur(b);
    return s;
  });
};
export const reelDur = (cfg: ReelConfig) => cfg.bloques.reduce((s, b) => s + bloqueDur(b), 0);
/** Frame absoluto de un ancla. */
export const anclaFrame = (cfg: ReelConfig, a: AnclaReel) => bloqueInicios(cfg)[a.bloque] + Math.round((a.at ?? 0) * 30);
