import React from 'react';
import {PiezaConfig} from '../../../core/pieza';
import {LaminaGancho, LaminaTelefono, textoTitular, Titular} from '../../../scenes/laminas';
import {chatRosca, laEspiga} from '../c20261207-rosca/escenas';

/**
 * Historia FIJA de 2 pantallas · campaña Pedidos de Rosca de Reyes · papel Conversar (encuesta sobre el problema).
 * 1 la pregunta sobre la foto de la vitrina, con espacio abajo para el sticker de encuesta («Sí, a diario» / «A veces»),
 * que se pone al programar · 2 la solución con el chat del asistente y "Pide una demo" (sticker de enlace al programar).
 * Fija (PNG) y no en video: una encuesta se contesta, no se escucha.
 */
const NOMBRE = '20261208-historia-panaderias-whatsapp';
const FOTO = `marketing/${NOMBRE}/vitrina.png`;
const LOOK = {acento: 'rosa', fondo: 'claro', gancho: 'centro', paso: 'numero', subtitulos: 'oscuro', cierre: 'color'} as const;
const pregunta: Titular = ['¿Contestas WhatsApp', 'mientras cobras', '?'];
const solucion: Titular = ['Tu WhatsApp atiende solo,', 'aunque estés ocupado', '.'];
const cuerpo = 'Encargos de rosca para el 6, sin contestar uno por uno.';

export const igHistoriaPanaderiasWhatsapp: PiezaConfig = {
  id: 'IgHistoriaPanaderiasWhatsapp',
  nombre: NOMBRE,
  formato: 'historia',
  archivos: [FOTO],
  laminas: [
    {id: '1-encuesta', Component: () => <LaminaGancho h={1920} foto={FOTO} pos="50% 60%" eyebrow="Temporada de roscas" gancho={pregunta} reservaAbajo={520} look={LOOK} />, textos: ['Temporada de roscas', textoTitular(pregunta)]},
    {
      id: '2-solucion',
      Component: () => <LaminaTelefono h={1920} titular={solucion} cuerpo={cuerpo} telefono={{escena: chatRosca, frame: 222, brand: laEspiga, alto: 1500}} telefonoTop={660} cta="Pide una demo" logo fondo="tinte" look={LOOK} />,
      textos: [textoTitular(solucion), cuerpo, 'Pide una demo'],
    },
  ],
};
