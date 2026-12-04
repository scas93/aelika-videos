import React from 'react';
import {PiezaConfig} from '../../../core/pieza';
import {LaminaTelefono, textoTitular, Titular} from '../../../scenes/laminas';
import {chatRosca, laEspiga} from '../c20261207-rosca/escenas';

/**
 * Post · campaña Pedidos de Rosca de Reyes · papel Recordar (el problema en una pregunta): tu WhatsApp contesta solo.
 * Sin foto (la semana ya tuvo tres): el antes/ahora como titular grande al centro y el chat con el asistente contestando.
 */
const NOMBRE = '20261213-post-panaderias-whatsapp';
const LOOK = {acento: 'rosa', fondo: 'tinte', gancho: 'centro', paso: 'pildora', subtitulos: 'oscuro', cierre: 'degradado'} as const;
const titular: Titular = ['Antes: 12 mensajes por pedido.', 'Ahora: uno.'];
const cuerpo = 'Tu WhatsApp atiende solo, aunque estés ocupado.';

export const igPostPanaderiasWhatsapp: PiezaConfig = {
  id: 'IgPostPanaderiasWhatsapp',
  nombre: NOMBRE,
  formato: 'post',
  laminas: [
    {
      id: 'post',
      Component: () => (
        <LaminaTelefono h={1350} grande centrado titular={titular} cuerpo={cuerpo} telefono={{escena: chatRosca, frame: 150, brand: laEspiga, alto: 1250, desde: 420}} telefonoTop={440} cta="Pide una demo" logo look={LOOK} />
      ),
      textos: [textoTitular(titular), cuerpo, 'Pide una demo'],
    },
  ],
};
