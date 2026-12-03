import {VideoConfig} from '../../core/types';
import {casaOccidente} from './casa-occidente/config';
import {detona} from './detona/config';
import {lacarniceriaLira} from './lacarniceria-lira/config';
import {pulsoStudio} from './pulso-studio/config';
import {karmele} from './karmele/config';
import {cafeAurora} from './cafe-aurora/config';
import {cafeAuroraRecoger} from './cafe-aurora-recoger/config';
import {make} from './make/config';
import {fuerzaGym} from './fuerza-gym/config';
import {alekka} from './alekka/config';
import {superGenerico} from './super-generico/config';
import {gymGenerico} from './gym-generico/config';
import {b2bCobranza} from './b2b-cobranza/config';

/**
 * DEMOS COMERCIALES: simulan el flujo de un cliente con la marca de un prospecto para venderle Aelika.
 * Para agregar uno: `npm run new -- <base> <carpeta> <Id> "Nombre"` (lo registra aquí solo).
 */
export const DEMOS: VideoConfig[] = [casaOccidente, detona, lacarniceriaLira, pulsoStudio, karmele, cafeAurora, cafeAuroraRecoger, make, fuerzaGym, alekka, superGenerico, gymGenerico, b2bCobranza];
