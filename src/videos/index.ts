import {PiezaConfig} from '../core/pieza';
import {VideoConfig} from '../core/types';
import {DEMOS} from './demos';
import {MARKETING, PIEZAS as MARKETING_PIEZAS} from './marketing';

/**
 * Registro de videos por TIPO. Cada tipo vive en su carpeta (src/videos/<tipo>/) con su propio index.ts.
 *  - demos:     demos comerciales para prospectos (simulan el flujo con su marca).
 *  - marketing: contenido de Instagram de Aelika (reels e historias en video aquí; posts y carruseles en PIEZAS).
 */
export const VIDEO_GROUPS: {name: string; videos: VideoConfig[]}[] = [
  {name: 'Demos', videos: DEMOS},
  {name: 'Marketing', videos: MARKETING},
];

/** Todos los videos, sin importar el tipo (lo usan los scripts de render y revisión). */
export const VIDEOS: VideoConfig[] = VIDEO_GROUPS.flatMap((g) => g.videos);

/** Piezas fijas (posts, carruseles, historias fijas): un frame por lámina, se exportan como PNG. */
export const PIEZAS: PiezaConfig[] = [...MARKETING_PIEZAS];
