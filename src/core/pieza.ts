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
