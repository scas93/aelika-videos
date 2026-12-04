import {PiezaConfig, ReelConfig} from '../../core/pieza';
import {VideoConfig} from '../../core/types';
import {igPostCafeteriasSinFila} from './20261202-post-cafeterias-sin-fila/config';
import {igPostB2bConciliacion} from './20261203-post-b2b-conciliacion/config';
import {igPostB2bConciliacion2} from './20261203-post-b2b-conciliacion-2/config';
import {igPostB2bEncargos} from './20261208-post-b2b-encargos/config';
import {igHistoriaPanaderiasWhatsapp} from './20261208-historia-panaderias-whatsapp/config';
import {igCarruselPanaderiasEncargos} from './20261209-carrusel-panaderias-encargos/config';
import {igPostB2bAdelantado} from './20261211-post-b2b-adelantado/config';
import {igPostPanaderiasWhatsapp} from './20261213-post-panaderias-whatsapp/config';
import {igReelGimnasiosClases} from './20261202-reel-gimnasios-clases/config';
import {igReelB2bWhatsapp} from './20261207-reel-b2b-whatsapp/config';
import {igHistoriaB2bEncargos} from './20261210-historia-b2b-encargos/config';

/**
 * MARKETING / INSTAGRAM (ver TIPO.md y la skill contenido-instagram).
 *  - REELS: reels e historias en video con la plantilla de reel (ReelConfig: gancho, teléfono, cierre), en 9:16 y 4:5.
 *  - MARKETING: videos con la plantilla de las demos (VideoConfig), si alguna vez hace falta.
 *  - PIEZAS: posts, carruseles e historias fijas (PiezaConfig: un frame por lámina, se exportan como PNG).
 */
export const MARKETING: VideoConfig[] = [];

export const PIEZAS: PiezaConfig[] = [igPostCafeteriasSinFila, igPostB2bConciliacion, igPostB2bConciliacion2, igHistoriaPanaderiasWhatsapp, igPostB2bEncargos, igCarruselPanaderiasEncargos, igPostB2bAdelantado, igPostPanaderiasWhatsapp];

export const REELS: ReelConfig[] = [igReelGimnasiosClases, igReelB2bWhatsapp, igHistoriaB2bEncargos];
