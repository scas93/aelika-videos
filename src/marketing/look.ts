import {P} from './lienzo';

/**
 * LOOK de una pieza: variantes de diseño, todas dentro de la marca, para que las piezas no se vean iguales.
 * El estudio sortea uno por pedido (evitando el de las piezas recientes) y lo manda en el prompt como `look`.
 * Sin `look`, la pieza usa LOOK_BASE (el diseño original).
 *
 *  - acento: color que manda (frase resaltada, número del paso, cierre). El trío sigue apareciendo en los círculos.
 *  - fondo: detrás del teléfono — claro (#F6F6F9), tinte del acento o tinta (oscuro).
 *  - gancho: texto del gancho sobre la foto — arriba con velo, al centro con velo completo, o en una tarjeta blanca.
 *  - paso: etiqueta del paso — círculo con número, píldora de color, o número grande alineado a la izquierda.
 *  - subtitulos: píldora oscura o clara.
 *  - cierre: degradados suaves del trío, fondo tinta, o fondo del color del acento.
 */
export type Look = {
  acento: 'azul' | 'violeta' | 'rosa';
  fondo: 'claro' | 'tinte' | 'tinta';
  gancho: 'arriba' | 'centro' | 'tarjeta';
  paso: 'circulo' | 'pildora' | 'numero';
  subtitulos: 'oscuro' | 'claro';
  cierre: 'degradado' | 'tinta' | 'color';
};

export const LOOK_BASE: Look = {acento: 'violeta', fondo: 'claro', gancho: 'arriba', paso: 'circulo', subtitulos: 'oscuro', cierre: 'degradado'};

export const conLook = (l?: Partial<Look>): Look => ({...LOOK_BASE, ...(l ?? {})});

/** Colores del acento: `solido` (rellenos), `texto` sobre fondo claro (contraste AA en texto grande) y `claro` sobre oscuro. */
export const ACENTO: Record<Look['acento'], {solido: string; texto: string; claro: string; tinte: string; sobreSolido: string}> = {
  azul: {solido: P.azul, texto: '#1F56E0', claro: '#8FB0FF', tinte: P.fondoAzul, sobreSolido: P.sobreTinta},
  violeta: {solido: P.violeta, texto: P.resaltado, claro: P.resaltadoOscuro, tinte: P.fondoVioleta, sobreSolido: P.sobreTinta},
  rosa: {solido: P.rosa, texto: '#C42A6E', claro: '#FF9FC8', tinte: P.fondoRosa, sobreSolido: P.tinta},
};

/** Fondo y tinta de los bloques de teléfono según el look. */
export const fondoLook = (l: Look) =>
  l.fondo === 'tinta' ? {fondo: P.fondoTinta, color: P.sobreTinta, oscuro: true} : {fondo: l.fondo === 'tinte' ? ACENTO[l.acento].tinte : P.fondoClaro, color: P.tinta, oscuro: false};
