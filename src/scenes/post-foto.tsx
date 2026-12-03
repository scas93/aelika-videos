import React from 'react';
import {LogoAelika} from '../marketing/marca';
import {FotoSangre, IconoWhatsApp, Lienzo, P, PildoraCta, T, Velo} from '../marketing/lienzo';
import {ACENTO, Look, conLook} from '../marketing/look';

/**
 * Post de Instagram (1080×1350) con FOTO PROTAGONISTA a sangre:
 *  - arriba, sobre un velo de tinta: el GANCHO como titular (con una frase resaltada), una bajada corta con el mensaje
 *    y, opcional, pasos numerados (eyebrow opcional, solo para una etiqueta corta: el gancho nunca va chico);
 *  - abajo, sobre otro velo: la píldora de CTA y el logo de Aelika (versión para fondo oscuro, chico, a la derecha).
 * Pide una foto con espacio libre arriba (fotografia.md de la guía Aelika Redes).
 */
export type PostFotoProps = {
  /** foto en public/, p. ej. "marketing/<pieza>/barra.png" */
  foto: string;
  /** object-position de la foto (para subir o bajar el encuadre) */
  pos?: string;
  eyebrow?: string;
  /** titular en tres partes: antes, la frase resaltada y después (si "después" empieza con puntuación, va pegado) */
  titular: [string, string, string?];
  /** una línea con el mensaje principal, debajo del titular */
  bajada?: string;
  /** logo de Aelika abajo a la derecha (por defecto sí) */
  logo?: boolean;
  /** pasos cortos ("Piden", "Pagan"…): se numeran con el trío azul–violeta–rosa */
  pasos?: string[];
  /** argumentos que no son pasos ("Entra directo a tu ERP"…): lista con palomitas del trío, uno por línea */
  puntos?: string[];
  cta?: string;
  /** alto del velo de arriba en px (por defecto 820) */
  veloAlto?: number;
  /** variantes de diseño (src/marketing/look.ts): aquí cuentan `acento` y `gancho` ('tarjeta' = titular en tarjeta blanca) */
  look?: Partial<Look>;
};

const TRIO = [P.azul, P.violeta, P.rosa];

export const PostFoto: React.FC<PostFotoProps> = ({foto, pos, eyebrow, titular, bajada, pasos, puntos, cta, logo = true, veloAlto = 820, look}) => {
  const top = P.margen + P.recortePerfil;
  const lk = conLook(look);
  const ac = ACENTO[lk.acento];
  const tarjeta = lk.gancho === 'tarjeta';
  const resalte = tarjeta ? ac.texto : ac.claro;
  return (
    <Lienzo fondo={P.fondoTinta} color={P.sobreTinta}>
      <FotoSangre src={foto} pos={pos} />
      <Velo desde="arriba" alto={tarjeta ? 360 : veloAlto} fuerza={tarjeta ? 0.35 : 0.8} />
      {cta && <Velo desde="abajo" alto={360} fuerza={0.6} />}

      <div style={tarjeta ? {position: 'absolute', left: P.margen - 8, right: P.margen - 8, top: top - 8, background: P.fondoBlanco, color: P.tinta, borderRadius: P.radio + 8, padding: '40px 44px 44px', boxShadow: '0 24px 60px rgba(11,11,20,.25)'} : {position: 'absolute', left: P.margen, right: P.margen, top}}>
        {eyebrow && <div style={{...T.eyebrow, color: resalte}}>{eyebrow}</div>}
        <div style={{...T.titular, marginTop: eyebrow ? 28 : 0}}>
          {titular[0]} <span style={{color: resalte}}>{titular[1]}</span>
          {titular[2] ? (/^[?!.,:;]/.test(titular[2]) ? titular[2] : ` ${titular[2]}`) : ''}
        </div>
        {bajada && <div style={{...T.cuerpo, fontWeight: 600, marginTop: 24, opacity: 0.92}}>{bajada}</div>}
        {pasos?.length ? (
          <div style={{display: 'flex', flexWrap: 'wrap', gap: '20px 36px', marginTop: 44}}>
            {pasos.map((p, i) => (
              <div key={p} style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 999,
                    background: TRIO[i % 3],
                    color: i % 3 === 2 ? P.tinta : P.sobreTinta,
                    display: 'grid',
                    placeItems: 'center',
                    fontSize: 34,
                    fontWeight: 700,
                  }}
                >
                  {i + 1}
                </div>
                <div style={{...T.cuerpo, fontWeight: 600}}>{p}</div>
              </div>
            ))}
          </div>
        ) : null}
        {puntos?.length ? (
          <div style={{display: 'flex', flexDirection: 'column', gap: 20, marginTop: 40}}>
            {puntos.map((p, i) => (
              <div key={p} style={{display: 'flex', alignItems: 'center', gap: 18}}>
                <div style={{width: 52, height: 52, borderRadius: 999, background: TRIO[i % 3], display: 'grid', placeItems: 'center', flexShrink: 0}}>
                  <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden>
                    <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke={i % 3 === 2 ? P.tinta : P.sobreTinta} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div style={{...T.cuerpo, fontWeight: 600}}>{p}</div>
              </div>
            ))}
          </div>
        ) : null}
      </div>

      {cta && (
        <div style={{position: 'absolute', left: P.margen, bottom: P.margen + P.recortePerfil}}>
          <PildoraCta texto={cta} claro icono={/whatsapp/i.test(cta) ? <IconoWhatsApp /> : undefined} />
        </div>
      )}
      {logo && (
        <div style={{position: 'absolute', right: P.margen, bottom: P.margen + P.recortePerfil + 30}}>
          <LogoAelika ancho={200} variante="oscuro" />
        </div>
      )}
    </Lienzo>
  );
};
