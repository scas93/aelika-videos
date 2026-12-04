import React from 'react';
import {Brand} from '../core/brand';
import {PhoneScene} from '../core/types';
import {LogoAelika} from '../marketing/marca';
import {FotoSangre, Lienzo, P, PildoraCta, T, Velo} from '../marketing/lienzo';
import {ACENTO, Look, conLook} from '../marketing/look';
import {TelefonoFijo} from '../marketing/telefono-fijo';

/**
 * Láminas para carruseles, historias fijas y posts con teléfono (guía Aelika Redes, plantillas.md).
 * Todas con `look` (acento y fondo) y en dos lienzos: 1080×1350 (post/carrusel) o 1080×1920 (historia).
 *  - LaminaGancho: foto a sangre con velo y el gancho grande (al centro o arriba), con "Desliza →" opcional.
 *  - LaminaTelefono: eyebrow (paso 1/3…), titular, cuerpo y un teléfono fijo grande y recortado; CTA y logo opcionales.
 *  - LaminaPuntos: titular y argumentos con los círculos del trío.
 *  - LaminaCta: titular, píldora de CTA y logo, sobre tinta o tinte.
 *  - PostFotoTelefono: post con el gancho en tarjeta, foto en mosaico y el teléfono encima; CTA y logo abajo.
 */
type Alto = 1350 | 1920;
/** márgenes verticales: post/carrusel (margen + recorte del perfil) o historia (zonas seguras 250/340) */
const zona = (h: Alto) => (h === 1920 ? {top: 270, bottom: 1920 - 360} : {top: P.margen + P.recortePerfil, bottom: 1350 - P.margen - P.recortePerfil});
const TRIO = [P.azul, P.violeta, P.rosa];

export type Titular = [string, string, string?];
const Tit: React.FC<{t: Titular; color: string}> = ({t, color}) => (
  <>
    {t[0]} <span style={{color}}>{t[1]}</span>
    {t[2] ? (/^[?!.,:;]/.test(t[2]) ? t[2] : ` ${t[2]}`) : ''}
  </>
);
export const textoTitular = (t: Titular) => `${t[0]} ${t[1]}${t[2] ? (/^[?!.,:;]/.test(t[2]) ? t[2] : ` ${t[2]}`) : ''}`;

const fondoDe = (lk: Look, fondo?: 'claro' | 'tinte' | 'tinta') => {
  const f = fondo ?? lk.fondo;
  return f === 'tinta' ? {fondo: P.fondoTinta, color: P.sobreTinta, oscuro: true} : {fondo: f === 'tinte' ? ACENTO[lk.acento].tinte : P.fondoClaro, color: P.tinta, oscuro: false};
};

const Flecha: React.FC<{color: string}> = ({color}) => (
  <svg width="56" height="56" viewBox="0 0 24 24" aria-hidden>
    <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Circulos: React.FC<{cx: number; cy: number; r: number; opacidad: number}> = ({cx, cy, r, opacidad}) => (
  <>
    {[0, 1, 2].map((i) => (
      <div key={i} style={{position: 'absolute', width: r, height: r, borderRadius: '50%', background: TRIO[i], opacity: opacidad, left: cx - r / 2 + [-0.42, 0.42, 0][i] * r, top: cy - r / 2 + [0, 0, 0.32][i] * r}} />
    ))}
  </>
);

// ------------------------------------------------------------------ gancho con foto
export const LaminaGancho: React.FC<{
  h: Alto;
  foto: string;
  pos?: string;
  eyebrow?: string;
  gancho: Titular;
  bajada?: string;
  /** dónde va el gancho: al centro (velo completo) o arriba */
  lugar?: 'centro' | 'arriba';
  /** alto del texto (para centrarlo); por defecto ~ 3 líneas */
  desliza?: boolean;
  look?: Partial<Look>;
  /** reserva espacio abajo (p. ej. para el sticker de encuesta de una historia): sube el bloque de texto */
  reservaAbajo?: number;
}> = ({h, foto, pos, eyebrow, gancho, bajada, lugar = 'centro', desliza, look, reservaAbajo = 0}) => {
  const lk = conLook(look);
  const ac = ACENTO[lk.acento];
  const z = zona(h);
  const centro = lugar === 'centro';
  const medio = (z.top + z.bottom - reservaAbajo) / 2;
  return (
    <Lienzo fondo={P.fondoTinta} color={P.sobreTinta}>
      <FotoSangre src={foto} pos={pos} />
      {centro ? (
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(11,11,20,.30) 0%, rgba(11,11,20,.66) 28%, rgba(11,11,20,.66) 68%, rgba(11,11,20,.30) 100%)'}} />
      ) : (
        <Velo desde="arriba" alto={h === 1920 ? 1100 : 820} fuerza={0.8} />
      )}
      <div
        style={{
          position: 'absolute',
          left: P.margen,
          right: P.margen,
          ...(centro ? {top: medio, transform: 'translateY(-50%)', textAlign: 'center'} : {top: z.top}),
        }}
      >
        {eyebrow && <div style={{...T.eyebrow, color: ac.claro, marginBottom: 28}}>{eyebrow}</div>}
        <div style={{...T.gancho, fontSize: h === 1920 ? 112 : 100}}>
          <Tit t={gancho} color={ac.claro} />
        </div>
        {bajada && <div style={{...T.cuerpo, fontWeight: 600, marginTop: 32, opacity: 0.94}}>{bajada}</div>}
      </div>
      {desliza && (
        <div style={{position: 'absolute', right: P.margen, bottom: z.top, display: 'flex', alignItems: 'center', gap: 12, ...T.cuerpo, fontWeight: 700}}>
          Desliza <Flecha color={P.sobreTinta} />
        </div>
      )}
    </Lienzo>
  );
};

// ------------------------------------------------------------------ teléfono
export type TelefonoLamina = {escena: PhoneScene; frame: number; brand: Brand; alto: number; recorte?: number; desde?: number};

export const LaminaTelefono: React.FC<{
  h: Alto;
  eyebrow?: string;
  titular: Titular;
  cuerpo?: string;
  /** tamaño del titular */
  grande?: boolean;
  centrado?: boolean;
  telefono: TelefonoLamina;
  /** y donde empieza el teléfono (por defecto, debajo del texto) */
  telefonoTop: number;
  cta?: string;
  logo?: boolean;
  fondo?: 'claro' | 'tinte' | 'tinta';
  look?: Partial<Look>;
  /** número grande del paso (look paso 'numero') o círculo (look 'circulo') junto al eyebrow */
  paso?: number;
}> = ({h, eyebrow, titular, cuerpo, grande, centrado, telefono, telefonoTop, cta, logo, fondo, look, paso}) => {
  const lk = conLook(look);
  const ac = ACENTO[lk.acento];
  const fl = fondoDe(lk, fondo);
  const z = zona(h);
  const resalte = fl.oscuro ? ac.claro : ac.texto;
  const hayFila = !!(cta || logo);
  const recorte = telefono.recorte ?? (hayFila ? z.bottom - 130 - telefonoTop : h - telefonoTop);
  return (
    <Lienzo fondo={fl.fondo} color={fl.color}>
      <Circulos cx={540} cy={telefonoTop + recorte * 0.45} r={Math.min(760, recorte)} opacidad={fl.oscuro ? 0.2 : 0.12} />
      <TelefonoFijo escena={telefono.escena} frame={telefono.frame} brand={telefono.brand} alto={telefono.alto} top={telefonoTop} centro={540} recorte={recorte} desde={telefono.desde} />
      <div style={{position: 'absolute', left: P.margen, right: P.margen, top: z.top, textAlign: centrado ? 'center' : 'left'}}>
        {(eyebrow || paso) && (
          <div style={{display: 'flex', alignItems: 'center', gap: 18, justifyContent: centrado ? 'center' : 'flex-start', marginBottom: 24}}>
            {paso !== undefined && (
              <div style={{width: 64, height: 64, borderRadius: 999, background: TRIO[(paso - 1) % 3], color: paso % 3 === 0 ? P.tinta : P.sobreTinta, display: 'grid', placeItems: 'center', fontSize: 36, fontWeight: 700}}>{paso}</div>
            )}
            {eyebrow && <div style={{...T.eyebrow, color: resalte}}>{eyebrow}</div>}
          </div>
        )}
        <div style={{...(grande ? T.gancho : T.titular), ...(grande ? {fontSize: h === 1920 ? 104 : 92} : {})}}>
          <Tit t={titular} color={resalte} />
        </div>
        {cuerpo && <div style={{...T.cuerpo, marginTop: 22, color: fl.oscuro ? P.sobreTinta : P.tintaSuave}}>{cuerpo}</div>}
      </div>
      {hayFila && (
        <div style={{position: 'absolute', left: P.margen, right: P.margen, top: z.bottom - 100, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          {cta ? <PildoraCta texto={cta} claro={fl.oscuro} /> : <div />}
          {logo && <LogoAelika ancho={200} variante={fl.oscuro ? 'oscuro' : 'claro'} />}
        </div>
      )}
    </Lienzo>
  );
};

// ------------------------------------------------------------------ argumentos
export const LaminaPuntos: React.FC<{
  h: Alto;
  eyebrow?: string;
  titular: Titular;
  puntos: {titulo: string; texto: string}[];
  fondo?: 'claro' | 'tinte' | 'tinta';
  look?: Partial<Look>;
}> = ({h, eyebrow, titular, puntos, fondo, look}) => {
  const lk = conLook(look);
  const ac = ACENTO[lk.acento];
  const fl = fondoDe(lk, fondo);
  const z = zona(h);
  const resalte = fl.oscuro ? ac.claro : ac.texto;
  return (
    <Lienzo fondo={fl.fondo} color={fl.color}>
      <div style={{position: 'absolute', left: P.margen, right: P.margen, top: z.top}}>
        {eyebrow && <div style={{...T.eyebrow, color: resalte, marginBottom: 24}}>{eyebrow}</div>}
        <div style={{...T.titular}}>
          <Tit t={titular} color={resalte} />
        </div>
      </div>
      <div style={{position: 'absolute', left: P.margen, right: P.margen, top: (z.top + z.bottom) / 2 - 110, display: 'flex', flexDirection: 'column', gap: 52}}>
        {puntos.map((p, i) => (
          <div key={p.titulo} style={{display: 'flex', gap: 30, alignItems: 'flex-start'}}>
            <div style={{width: 96, height: 96, borderRadius: 999, background: TRIO[i % 3], flexShrink: 0, display: 'grid', placeItems: 'center'}}>
              <svg width="48" height="48" viewBox="0 0 24 24" aria-hidden>
                <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke={i % 3 === 2 ? P.tinta : P.sobreTinta} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <div style={{...T.titularSm, fontSize: 56}}>{p.titulo}</div>
              <div style={{...T.cuerpo, marginTop: 8, color: fl.oscuro ? P.sobreTinta : P.tintaSuave}}>{p.texto}</div>
            </div>
          </div>
        ))}
      </div>
    </Lienzo>
  );
};

// ------------------------------------------------------------------ CTA
export const LaminaCta: React.FC<{h: Alto; titular: Titular; cuerpo?: string; cta: string; fondo?: 'claro' | 'tinte' | 'tinta'; look?: Partial<Look>}> = ({h, titular, cuerpo, cta, fondo = 'tinta', look}) => {
  const lk = conLook(look);
  const ac = ACENTO[lk.acento];
  const fl = fondoDe(lk, fondo);
  const z = zona(h);
  const medio = (z.top + z.bottom) / 2;
  return (
    <Lienzo fondo={fl.fondo} color={fl.color}>
      <Circulos cx={540} cy={medio - 60} r={720} opacidad={fl.oscuro ? 0.14 : 0.1} />
      <div style={{position: 'absolute', left: P.margen, right: P.margen, top: medio, transform: 'translateY(-60%)', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <LogoAelika ancho={380} variante={fl.oscuro ? 'oscuro' : 'claro'} />
        <div style={{...T.titular, marginTop: 72}}>
          <Tit t={titular} color={fl.oscuro ? ac.claro : ac.texto} />
        </div>
        {cuerpo && <div style={{...T.cuerpo, marginTop: 24, opacity: 0.9}}>{cuerpo}</div>}
        <div style={{marginTop: 56}}>
          <PildoraCta texto={cta} claro={fl.oscuro} />
        </div>
      </div>
    </Lienzo>
  );
};

// ------------------------------------------------------------------ post: tarjeta + foto en mosaico + teléfono
export const PostFotoTelefono: React.FC<{
  titular: Titular;
  bajada?: string;
  foto: string;
  pos?: string;
  telefono: TelefonoLamina;
  cta: string;
  fondo?: 'claro' | 'tinte' | 'tinta';
  look?: Partial<Look>;
}> = ({titular, bajada, foto, pos, telefono, cta, fondo, look}) => {
  const lk = conLook(look);
  const ac = ACENTO[lk.acento];
  const fl = fondoDe(lk, fondo);
  const z = zona(1350);
  const filaTop = z.bottom - 100;
  const mosaicoTop = 540;
  return (
    <Lienzo fondo={fl.fondo} color={fl.color}>
      {/* foto en mosaico a la izquierda (pieza-radio) */}
      <div style={{position: 'absolute', left: P.margen, top: mosaicoTop, width: 560, height: filaTop - 40 - mosaicoTop, borderRadius: P.radio, overflow: 'hidden'}}>
        <FotoSangre src={foto} pos={pos} />
      </div>
      <TelefonoFijo escena={telefono.escena} frame={telefono.frame} brand={telefono.brand} alto={telefono.alto} top={mosaicoTop - 90} left={500} recorte={telefono.recorte ?? filaTop - 40 - (mosaicoTop - 90)} />
      <div style={{position: 'absolute', left: P.margen - 8, right: P.margen - 8, top: z.top - 8, background: P.fondoBlanco, color: P.tinta, borderRadius: P.radio + 8, padding: '36px 44px 40px', boxShadow: '0 24px 60px rgba(11,11,20,.12)'}}>
        <div style={{...T.titular, fontSize: 76}}>
          <Tit t={titular} color={ac.texto} />
        </div>
        {bajada && <div style={{...T.cuerpo, fontWeight: 600, marginTop: 18, color: P.tintaSuave}}>{bajada}</div>}
      </div>
      <div style={{position: 'absolute', left: P.margen, right: P.margen, top: filaTop, height: 100, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <PildoraCta texto={cta} claro={fl.oscuro} />
        <LogoAelika ancho={200} variante={fl.oscuro ? 'oscuro' : 'claro'} />
      </div>
    </Lienzo>
  );
};
