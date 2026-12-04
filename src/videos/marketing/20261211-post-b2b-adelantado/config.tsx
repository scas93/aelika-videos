import React from 'react';
import {PiezaConfig} from '../../../core/pieza';
import {PostFotoTelefono, textoTitular, Titular} from '../../../scenes/laminas';
import {laEspiga, pagoRosca} from '../c20261207-rosca/escenas';

/**
 * Post · campaña Pedidos de Rosca de Reyes · papel Convencer (un argumento fuerte, con foto): pagan por adelantado.
 * Gancho en tarjeta, foto de las roscas apartadas en mosaico y el teléfono con el encargo pagado y confirmado.
 */
const NOMBRE = '20261211-post-b2b-adelantado';
const FOTO = `marketing/${NOMBRE}/apartadas.png`;
const LOOK = {acento: 'rosa', fondo: 'tinte', gancho: 'tarjeta', paso: 'numero', subtitulos: 'claro', cierre: 'degradado'} as const;
const titular: Titular = ['¿Te han dejado', 'plantado', 'con un lugar apartado?'];
const bajada = 'Con Aelika, tus clientes pagan al encargar.';

export const igPostB2bAdelantado: PiezaConfig = {
  id: 'IgPostB2bAdelantado',
  nombre: NOMBRE,
  formato: 'post',
  archivos: [FOTO],
  laminas: [
    {
      id: 'post',
      Component: () => (
        <PostFotoTelefono titular={titular} bajada={bajada} foto={FOTO} pos="45% 60%" telefono={{escena: pagoRosca, frame: 262, brand: laEspiga, alto: 1150}} cta="Pide una demo" look={LOOK} />
      ),
      textos: [textoTitular(titular), bajada, 'Pide una demo'],
    },
  ],
};
