import {PiezaConfig} from '../../core/pieza';
import {VideoConfig} from '../../core/types';
import {igPostCafeteriasSinFila} from './20261202-post-cafeterias-sin-fila/config';

/**
 * MARKETING / INSTAGRAM (ver TIPO.md y la skill contenido-instagram).
 *  - MARKETING: reels e historias en video (VideoConfig, como las demos).
 *  - PIEZAS: posts, carruseles e historias fijas (PiezaConfig: un frame por lámina, se exportan como PNG).
 */
export const MARKETING: VideoConfig[] = [];

export const PIEZAS: PiezaConfig[] = [igPostCafeteriasSinFila];
