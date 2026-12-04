import React from 'react';
import {Freeze} from 'remotion';
import {Brand, BrandProvider} from '../core/brand';
import {Phone} from '../core/Phone';
import {BEZEL, PHONE_LEFT, PHONE_TOP, PHONE_W, PS, SH} from '../core/theme';
import {PhoneScene} from '../core/types';

/** Alto del teléfono de las demos sin escalar (px del lienzo de 1080). */
export const PHONE_H = (SH + BEZEL * 2) * PS;

/**
 * Teléfono FIJO para piezas estáticas (posts, carruseles, historias): una escena de las demos congelada en un cuadro.
 *  - `alto`: alto del teléfono completo en px; `left`/`top`: esquina del teléfono (puede salirse del recorte).
 *  - `recorte`: alto visible desde `top` (el resto se desvanece): así el teléfono se ve grande y la app se lee
 *    (la guía pide zoom a lo que importa; en una pieza fija el "zoom" es un teléfono más grande y recortado).
 *  - `centrado`: si se da en vez de `left`, centra el teléfono en ese x.
 */
export const TelefonoFijo: React.FC<{
  escena: PhoneScene;
  frame: number;
  brand: Brand;
  alto: number;
  top: number;
  left?: number;
  centro?: number;
  recorte?: number;
  /** px del teléfono que quedan ocultos arriba (para enseñar la parte de abajo de la pantalla), con desvanecido */
  desde?: number;
}> = ({escena, frame, brand, alto, top, left, centro, recorte, desde = 0}) => {
  const k = alto / PHONE_H;
  const ancho = PHONE_W * k;
  const x = left ?? (centro ?? 540) - ancho / 2;
  const visible = recorte ?? alto + 80;
  const arriba = desde ? `transparent 40px, #000 160px, ` : '';
  const mask = recorte ? `linear-gradient(180deg, ${arriba}#000 ${visible - 80}px, transparent ${visible + 60}px)` : undefined;
  return (
    <div style={{position: 'absolute', left: x - 60, top: top - 60, width: ancho + 120, height: visible + 60, overflow: 'hidden', WebkitMaskImage: mask, maskImage: mask}}>
      <div style={{position: 'absolute', left: 60, top: 60 - desde, width: ancho, height: alto}}>
        <div style={{position: 'absolute', left: 0, top: 0, transform: `translate(${-PHONE_LEFT * k}px, ${-PHONE_TOP * k}px) scale(${k})`, transformOrigin: '0 0', width: 1080, height: 1920}}>
          <BrandProvider brand={brand}>
            <Freeze frame={frame}>
              <Phone>
                <escena.Component />
              </Phone>
            </Freeze>
          </BrandProvider>
        </div>
      </div>
    </div>
  );
};
