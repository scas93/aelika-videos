import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {LogoAelika} from './marca';
import {BrandProvider} from '../core/brand';
import {CorteEscena, ReelBloque, ReelConfig, anclaFrame, bloqueDur, bloqueInicios, reelDur} from '../core/pieza';
import {Finger, Phone} from '../core/Phone';
import {BEZEL, PHONE_LEFT, PHONE_TOP, PHONE_W, PS, SH} from '../core/theme';
import {Lienzo, P, PildoraCta, T} from './lienzo';
import {ACENTO, Look, conLook, fondoLook} from './look';

/**
 * Plantilla de REEL de Instagram con la guía Aelika Redes (movimiento.md, plantillas.md):
 *  - el gancho está escrito desde el primer cuadro (sin entrar desde negro ni abrir con el logo);
 *  - el teléfono muestra CORTES de escenas de las demos (corte seco entre ellos), con un paso numerado arriba;
 *  - cierre de marca (logo, frase y CTA) al final;
 *  - subtítulos `pieza-subtitulo` sobre píldora, por encima de la zona segura de abajo.
 *  - `look` (src/marketing/look.ts): acento, fondo, gancho, paso, subtítulos y cierre varían por pieza.
 * El mismo contenido se acomoda a 9:16 (1080×1920) o a 4:5 (1080×1350, feed).
 */

type Layout = {
  w: number;
  h: number;
  /** primera línea de texto (debajo de la zona segura de arriba o del margen + recorte del perfil) */
  top: number;
  /** borde inferior de los subtítulos */
  subBottom: number;
  /** teléfono: arriba y alto sin zoom; `centro` = y donde queda el punto enfocado con zoom; `asoma` = y de su borde de arriba al asomarse en el gancho */
  phone: {top: number; h: number; centro: number; asoma: number};
  cierre: {logo: number; frase: number; cta: number};
};

const LAYOUTS: Record<'9x16' | '4x5', Layout> = {
  // zonas seguras de reel: 250 arriba, 420 abajo, 120 a la derecha
  '9x16': {w: 1080, h: 1920, top: 280, subBottom: 1490, phone: {top: 380, h: 990, centro: 880, asoma: 1380}, cierre: {logo: 700, frase: 880, cta: 1080}},
  // feed: margen 72 + recorte de 45 del perfil
  '4x5': {w: 1080, h: 1350, top: P.margen + P.recortePerfil, subBottom: 1350 - P.margen - P.recortePerfil, phone: {top: 220, h: 850, centro: 660, asoma: 960}, cierre: {logo: 400, frase: 580, cta: 780}},
};

const curvaEntrada = Easing.bezier(0.16, 1, 0.3, 1);
const ent = (f: number, a: number, len = 14) => interpolate(f, [a, a + len], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: curvaEntrada});
const TRIO = [P.azul, P.violeta, P.rosa];

/** Frase resaltada: entra en el color base y 0.3 s después cambia al resaltado (movimiento.md). */
const Resaltado: React.FC<{base: string; color: string; from?: number; children: React.ReactNode}> = ({base, color, from = 9, children}) => {
  const f = useCurrentFrame();
  const p = ent(f, from, 14);
  return <span style={{color: p >= 1 ? color : mix(base, color, p)}}>{children}</span>;
};
const mix = (a: string, b: string, t: number) => {
  const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const [x, y] = [h(a), h(b)];
  return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join(',')})`;
};

// ------------------------------------------------------------------ teléfono con cortes
type CorteT = CorteEscena & {s: number};
const conInicio = (cortes: CorteEscena[]): CorteT[] => {
  let t = 0;
  return cortes.map((c) => {
    const s = t;
    t += c.hasta - c.desde;
    return {...c, s};
  });
};

/**
 * El teléfono (mockup) con los cortes de escena. `dy`: desplazamiento vertical extra (entrada, asomarse);
 * `zoom`: 0–1, cuánto del zoom del corte actual se aplica. Con zoom, lo que queda arriba de los pasos se desvanece.
 */
const TelefonoCortes: React.FC<{cortes: CorteT[]; L: Layout; dy?: number; zoom?: number; opacity?: number}> = ({cortes, L, dy = 0, zoom = 1, opacity = 1}) => {
  const f = useCurrentFrame();
  const PH = (SH + BEZEL * 2) * PS;
  const k = L.phone.h / PH;
  const left = (L.w - PHONE_W * k) / 2;
  const tx = left - PHONE_LEFT * k;
  const ty = L.phone.top - PHONE_TOP * k + dy;
  const actual = [...cortes].reverse().find((c) => f >= c.s) ?? cortes[0];
  const z = actual.zoom;
  const fy = L.phone.top + (z?.y ?? 0.5) * L.phone.h;
  const zk = z ? 1 + (z.k - 1) * zoom : 1;
  const zdy = z ? (L.phone.centro - fy) * zoom : 0;
  const borde = L.top + 96;
  const mask = z ? `linear-gradient(180deg, transparent ${borde}px, #000 ${borde + 40}px)` : undefined;
  return (
    <div style={{position: 'absolute', inset: 0, opacity, WebkitMaskImage: mask, maskImage: mask}}>
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${zdy}px) scale(${zk})`, transformOrigin: `${L.w / 2}px ${fy}px`}}>
        <div style={{position: 'absolute', inset: 0, transform: `translate(${tx}px, ${ty}px) scale(${k})`, transformOrigin: '0 0'}}>
          <Phone>
            {cortes.map((c, i) => (
              <Sequence key={i} from={c.s} durationInFrames={c.hasta - c.desde} layout="none">
                <Sequence from={-c.desde} layout="none">
                  <c.escena.Component />
                  <Finger taps={(c.escena.taps ?? []).filter((tp) => tp.f >= c.desde && tp.f < c.hasta)} />
                </Sequence>
              </Sequence>
            ))}
          </Phone>
        </div>
      </div>
    </div>
  );
};

const Circulos: React.FC<{L: Layout; centro?: number; opacidad?: number}> = ({L, centro, opacidad = 0.1}) => {
  const R = 0.5 * L.phone.h; // círculos del símbolo detrás del teléfono (8–12 %)
  const cy = centro ?? L.phone.top + L.phone.h * 0.3;
  return (
    <>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{position: 'absolute', width: R, height: R, borderRadius: '50%', background: TRIO[i], opacity: opacidad, left: L.w / 2 - R / 2 + [-0.42, 0.42, 0][i] * R, top: cy + L.phone.h * [0, 0, 0.32][i] - R / 2}} />
      ))}
    </>
  );
};

// ------------------------------------------------------------------ bloques
const BloqueFoto: React.FC<{b: Extract<ReelBloque, {tipo: 'foto'}>; L: Layout; lk: Look; siguiente?: ReelBloque}> = ({b, L, lk, siguiente}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  // el teléfono se asoma desde abajo con la escena del siguiente bloque ya andando (sigue sin salto en el corte)
  const asoma = b.asoma !== undefined && siguiente?.tipo === 'telefono' ? Math.round(b.asoma * 30) : null;
  const c0 = asoma !== null && siguiente?.tipo === 'telefono' ? siguiente.cortes[0] : null;
  const sube = asoma !== null ? spring({frame: f - asoma, fps, config: {damping: 200}, durationInFrames: 24}) : 0;
  const kb = interpolate(f, [0, b.dur], [1, 1.08]); // Ken Burns
  const s = interpolate(f, [0, 24], [1.04, 1], {extrapolateRight: 'clamp', easing: curvaEntrada}); // gancho: leve, sin fade
  return (
    <Lienzo fondo={P.fondoTinta} color={P.sobreTinta}>
      <Img src={staticFile(b.foto)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: b.pos ?? '50% 50%', transform: `scale(${kb})`, transformOrigin: '50% 70%'}} />
      {lk.gancho === 'arriba' && <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: L.top + 620, background: 'linear-gradient(180deg, rgba(11,11,20,.72) 0%, rgba(11,11,20,.55) 55%, rgba(11,11,20,0) 100%)'}} />}
      {lk.gancho === 'centro' && <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(11,11,20,.35) 0%, rgba(11,11,20,.62) 30%, rgba(11,11,20,.62) 62%, rgba(11,11,20,.2) 100%)'}} />}
      {lk.gancho === 'tarjeta' && <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: L.top + 200, background: 'linear-gradient(180deg, rgba(11,11,20,.35) 0%, rgba(11,11,20,0) 100%)'}} />}
      {(() => {
        const ac = ACENTO[lk.acento];
        const tarjeta = lk.gancho === 'tarjeta';
        const texto = (
          <>
            {b.texto[0]} <Resaltado base={tarjeta ? P.tinta : P.sobreTinta} color={tarjeta ? ac.texto : ac.claro}>{b.texto[1]}</Resaltado>
            {b.texto[2] ? (/^[?!.,:;]/.test(b.texto[2]) ? b.texto[2] : ` ${b.texto[2]}`) : ''}
          </>
        );
        const der = P.margen + (L.h === 1920 ? 48 : 0);
        if (tarjeta)
          return (
            <div style={{position: 'absolute', left: P.margen - 8, right: der - 8, top: L.top - 8, transform: `scale(${s})`, transformOrigin: '0 0'}}>
              <div style={{display: 'inline-block', background: P.fondoBlanco, color: P.tinta, borderRadius: P.radio + 8, padding: '40px 44px 44px', ...T.gancho, fontSize: 100, boxShadow: '0 24px 60px rgba(11,11,20,.25)'}}>{texto}</div>
            </div>
          );
        // al centro: el bloque de texto centrado entre la zona segura de arriba y donde se asoma el teléfono
        const top = lk.gancho === 'centro' ? (L.top + (asoma !== null ? L.phone.asoma : L.subBottom)) / 2 - 190 : L.top;
        return (
          <div style={{position: 'absolute', left: P.margen, right: der, top, ...T.gancho, textAlign: lk.gancho === 'centro' ? 'center' : 'left', transform: `scale(${s})`, transformOrigin: lk.gancho === 'centro' ? '50% 50%' : '0 0'}}>
            {texto}
          </div>
        );
      })()}
      {c0 && asoma !== null && f >= asoma && (
        <Sequence from={asoma} layout="none">
          <TelefonoCortes
            cortes={[{escena: c0.escena, desde: c0.desde - (b.dur - asoma), hasta: c0.desde, s: 0}]}
            L={L}
            dy={L.phone.asoma - L.phone.top + (1 - sube) * 420}
          />
        </Sequence>
      )}
    </Lienzo>
  );
};

const BloqueTelefono: React.FC<{b: Extract<ReelBloque, {tipo: 'telefono'}>; L: Layout; lk: Look; continua?: boolean; desdeAsoma?: boolean}> = ({b, L, lk, continua, desdeAsoma}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  // entra: sube 120 px con spring sin rebote (t-lento); si se asomó en el gancho, sube desde ahí;
  // si viene de otro bloque de teléfono, ya está en su lugar (corte seco, solo cambia el paso)
  const up = continua ? 1 : spring({frame: f, fps, config: {damping: 200}, durationInFrames: 24});
  const desde = desdeAsoma ? L.phone.asoma - L.phone.top : 120;
  const zoom = continua ? 1 : ent(f, desdeAsoma ? 10 : 16, 16);
  const paso = ent(f, 4);
  const fl = fondoLook(lk);
  const ac = ACENTO[lk.acento];
  return (
    <Lienzo fondo={fl.fondo} color={fl.color}>
      <Circulos L={L} centro={L.phone.centro - L.phone.h * 0.12} opacidad={fl.oscuro ? 0.22 : lk.fondo === 'tinte' ? 0.16 : 0.1} />
      <TelefonoCortes cortes={conInicio(b.cortes)} L={L} dy={(1 - up) * desde} zoom={zoom} opacity={desdeAsoma || continua ? 1 : interpolate(up, [0, 0.4], [0, 1], {extrapolateRight: 'clamp'})} />
      {b.paso && lk.paso === 'circulo' && (
        <div style={{position: 'absolute', left: P.margen, right: P.margen, top: L.top, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, opacity: paso, transform: `translateY(${(1 - paso) * 24}px)`}}>
          <div style={{width: 76, height: 76, borderRadius: 999, background: TRIO[(b.paso.n - 1) % 3], color: b.paso.n % 3 === 0 ? P.tinta : P.sobreTinta, display: 'grid', placeItems: 'center', fontSize: 42, fontWeight: 700}}>{b.paso.n}</div>
          <div style={{...T.titularSm}}>{b.paso.texto}</div>
        </div>
      )}
      {b.paso && lk.paso === 'pildora' && (
        <div style={{position: 'absolute', left: P.margen, right: P.margen, top: L.top + 4, display: 'flex', justifyContent: 'center', opacity: paso, transform: `translateY(${(1 - paso) * 24}px)`}}>
          <div style={{display: 'inline-flex', alignItems: 'center', gap: 18, background: ac.solido, color: ac.sobreSolido, borderRadius: 999, padding: '10px 36px 12px 14px', ...T.titularSm, fontSize: 54}}>
            <span style={{width: 64, height: 64, borderRadius: 999, background: fl.oscuro ? P.fondoTinta : P.fondoBlanco, color: fl.oscuro ? P.sobreTinta : ac.texto, display: 'grid', placeItems: 'center', fontSize: 36, fontWeight: 700}}>{b.paso.n}</span>
            {b.paso.texto}
          </div>
        </div>
      )}
      {b.paso && lk.paso === 'numero' && (
        <div style={{position: 'absolute', left: P.margen, right: P.margen + (L.h === 1920 ? 48 : 0), top: L.top - 6, display: 'flex', alignItems: 'baseline', gap: 24, opacity: paso, transform: `translateX(${(1 - paso) * -32}px)`}}>
          <div style={{...T.titular, fontSize: 92, fontWeight: 700, color: fl.oscuro ? ac.claro : ac.texto}}>{String(b.paso.n).padStart(2, '0')}</div>
          <div style={{...T.titularSm}}>{b.paso.texto}</div>
        </div>
      )}
    </Lienzo>
  );
};

const BloqueCierre: React.FC<{b: Extract<ReelBloque, {tipo: 'cierre'}>; L: Layout; lk: Look}> = ({b, L, lk}) => {
  const f = useCurrentFrame();
  const frase = ent(f, 16);
  const cta = ent(f, 24);
  const ac = ACENTO[lk.acento];
  const oscuro = lk.cierre === 'tinta';
  return (
    <Lienzo fondo={oscuro ? P.fondoTinta : lk.cierre === 'color' ? ac.tinte : P.fondoClaro} color={oscuro ? P.sobreTinta : P.tinta}>
      {oscuro && <Circulos L={L} centro={L.cierre.logo - L.phone.h * 0.1} opacidad={0.14} />}
      {/* fondo de marca: los tintes del trío en degradados suaves, sin formas que compitan con el logo */}
      {lk.cierre === 'degradado' && <AbsoluteFill style={{background: `radial-gradient(60% 40% at 20% ${(L.cierre.logo / L.h) * 100}%, ${P.fondoAzul} 0%, transparent 100%), radial-gradient(60% 40% at 85% ${(L.cierre.cta / L.h) * 100}%, ${P.fondoVioleta} 0%, transparent 100%), radial-gradient(50% 30% at 50% 100%, ${P.fondoRosa} 0%, transparent 100%)`}} />}
      <div style={{position: 'absolute', left: 0, right: 0, top: L.cierre.logo - 60, display: 'flex', justifyContent: 'center'}}>
        {/* logo actual del sistema de diseño (CierreMarca: 360–420 px); la entrada arranca adelantada para que el primer cuadro ya tenga logo */}
        <LogoAelika ancho={400} variante={oscuro ? 'oscuro' : 'claro'} t={f + 6} />
      </div>
      <div style={{position: 'absolute', left: P.margen, right: P.margen, top: L.cierre.frase, textAlign: 'center', ...T.titularSm, opacity: frase, transform: `translateY(${(1 - frase) * 24}px)`}}>
        {b.frase[0]}
        <br />
        <Resaltado base={oscuro ? P.sobreTinta : P.tinta} color={oscuro ? ac.claro : ac.texto} from={26}>
          {b.frase[1]}
        </Resaltado>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: L.cierre.cta, display: 'flex', justifyContent: 'center', opacity: cta, transform: `scale(${0.96 + 0.04 * cta})`}}>
        <PildoraCta texto={b.cta} claro={oscuro} />
      </div>
    </Lienzo>
  );
};

/** Resalta la palabra que se está diciendo (pieza-subtitulo-resaltado), repartiendo la duración de la frase por letras. */
const Palabras: React.FC<{texto: string; t: number; voz: number; color: string}> = ({texto, t, voz, color}) => {
  const ps = texto.split(' ');
  const total = ps.reduce((n, p) => n + p.length + 1, 0);
  let acc = 0;
  return (
    <>
      {ps.map((p, i) => {
        const a = (acc / total) * voz;
        acc += p.length + 1;
        const b = (acc / total) * voz;
        const dicho = t >= a && (t < b || (i === ps.length - 1 && t < voz + 0.3));
        return (
          <React.Fragment key={i}>
            <span style={{color: dicho ? color : undefined}}>{p}</span>
            {i < ps.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </>
  );
};

const Subtitulos: React.FC<{cfg: ReelConfig; L: Layout; lk: Look}> = ({cfg, L, lk}) => {
  const f = useCurrentFrame();
  const ini = bloqueInicios(cfg);
  const subs = (cfg.subtitulos ?? []).map((s, i, arr) => {
    const a = anclaFrame(cfg, s);
    const finBloque = ini[s.bloque] + bloqueDur(cfg.bloques[s.bloque]);
    const sig = arr[i + 1] ? anclaFrame(cfg, arr[i + 1]) : Infinity;
    const b = s.hasta !== undefined ? a + Math.round(s.hasta * 30) : Math.min(finBloque, sig);
    return {a, b, texto: s.texto, voz: s.voz};
  });
  const s = subs.find((x) => f >= x.a && f < x.b);
  if (!s) return null;
  const claro = lk.subtitulos === 'claro';
  return (
    <div style={{position: 'absolute', left: P.margen, right: P.margen + (L.h === 1920 ? 48 : 0), bottom: L.h - L.subBottom, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: claro ? 'rgba(255, 255, 255, 0.94)' : 'rgba(11, 11, 20, 0.72)', color: claro ? P.tinta : P.sobreTinta, borderRadius: P.radio, padding: '18px 34px', textAlign: 'center', fontFamily: 'Figtree, sans-serif', ...T.subtitulo, textWrap: 'balance', boxShadow: claro ? '0 12px 32px rgba(11,11,20,.18)' : undefined} as React.CSSProperties}>
        {s.voz ? <Palabras texto={s.texto} t={(f - s.a) / 30} voz={s.voz} color={claro ? ACENTO[lk.acento].texto : lk.acento === 'violeta' ? P.subtituloResaltado : ACENTO[lk.acento].claro} /> : s.texto}
      </div>
    </div>
  );
};

export const ReelTemplate: React.FC<{cfg: ReelConfig; formato: '9x16' | '4x5'}> = ({cfg, formato}) => {
  const L = LAYOUTS[formato];
  const lk = conLook(cfg.look);
  const ini = bloqueInicios(cfg);
  const total = reelDur(cfg);
  return (
    <BrandProvider brand={cfg.brand}>
      <AbsoluteFill style={{background: fondoLook(lk).fondo, overflow: 'hidden'}}>
        {cfg.bloques.map((b, i) => (
          <Sequence key={i} from={ini[i]} durationInFrames={bloqueDur(b)} layout="none">
            {b.tipo === 'foto' ? (
              <BloqueFoto b={b} L={L} lk={lk} siguiente={cfg.bloques[i + 1]} />
            ) : b.tipo === 'telefono' ? (
              <BloqueTelefono b={b} L={L} lk={lk} continua={cfg.bloques[i - 1]?.tipo === 'telefono'} desdeAsoma={(() => {
                const prev = cfg.bloques[i - 1];
                return prev?.tipo === 'foto' && prev.asoma !== undefined;
              })()} />
            ) : (
              <BloqueCierre b={b} L={L} lk={lk} />
            )}
          </Sequence>
        ))}
        <Subtitulos cfg={cfg} L={L} lk={lk} />
      </AbsoluteFill>
      {(cfg.voz ?? []).map((v, i) => (
        <Sequence key={'v' + i} from={anclaFrame(cfg, v)} layout="none">
          <Audio src={staticFile(v.src)} volume={v.volume ?? 1} />
        </Sequence>
      ))}
      {(cfg.efectos ?? []).map((v, i) => (
        <Sequence key={'e' + i} from={anclaFrame(cfg, v)} layout="none">
          <Audio src={staticFile(v.src)} volume={v.volume ?? 0.6} />
        </Sequence>
      ))}
      {cfg.musica && (
        <Audio
          src={staticFile(cfg.musica.src)}
          volume={(f) => (cfg.musica!.volume ?? (cfg.voz?.length ? 0.15 : 0.8)) * interpolate(f, [0, 9, total - 45, total - 2], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
        />
      )}
    </BrandProvider>
  );
};
