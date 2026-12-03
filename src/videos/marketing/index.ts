import {PiezaConfig, ReelConfig} from '../../core/pieza';
import {VideoConfig} from '../../core/types';
import {igPostCafeteriasSinFila} from './20261202-post-cafeterias-sin-fila/config';
import {igPostB2bConciliacion} from './20261203-post-b2b-conciliacion/config';
import {igPostB2bConciliacion2} from './20261203-post-b2b-conciliacion-2/config';
import {igReelGimnasiosClases} from './20261202-reel-gimnasios-clases/config';

/**
 * MARKETING / INSTAGRAM (ver TIPO.md y la skill contenido-instagram).
 *  - REELS: reels e historias en video con la plantilla de reel (ReelConfig: gancho, teléfono, cierre), en 9:16 y 4:5.
 *  - MARKETING: videos con la plantilla de las demos (VideoConfig), si alguna vez hace falta.
 *  - PIEZAS: posts, carruseles e historias fijas (PiezaConfig: un frame por lámina, se exportan como PNG).
 */
export const MARKETING: VideoConfig[] = [];

export const PIEZAS: PiezaConfig[] = [igPostCafeteriasSinFila, igPostB2bConciliacion, igPostB2bConciliacion2];

export const REELS: ReelConfig[] = [igReelGimnasiosClases];
