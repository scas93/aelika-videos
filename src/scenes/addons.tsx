import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {AE, FIGTREE, FondoAelika, IconBox} from '../core/aelika';
import {prog} from '../core/theme';
import {Addon} from '../core/types';

const HEAD = 34; // frame en que aparece la primera tarjeta
const STEP = 30; // frames entre tarjetas
const HOLD = 110; // tiempo de lectura al final

export const addonsDuration = (n: number) => HEAD + n * STEP + HOLD;

const TONOS = ['blue', 'violet', 'pink'] as const;

/** Escena a pantalla completa con la lista de add-ons (sistema de diseño de Aelika: tarjetas blancas, ícono de línea en el trío). */
export const Addons: React.FC<{
  kicker?: string;
  title?: string;
  titleAccent?: string;
  items: Addon[];
  more?: string;
  len: number;
}> = ({kicker = 'Y HAY MÁS', title = 'Add-ons para tu', titleAccent = 'mostrador digital', items, more = '…y mucho más', len}) => {
  const f = useCurrentFrame();
  const outP = prog(f, len - 10, len + 10);
  const head = prog(f, 14, 32);
  const cardH = 178;
  const gap = 28;
  const listH = items.length * (cardH + gap) - gap;
  const top = Math.max(560, 1060 - listH / 2);
  return (
    <AbsoluteFill style={{opacity: 1 - outP, transform: `translateY(${-outP * 40}px)`}}>
      <FondoAelika />
      <div style={{position: 'absolute', top: top - 370, left: 0, right: 0, textAlign: 'center', color: AE.ink, opacity: head, transform: `translateY(${(1 - head) * 24}px)`}}>
        <div style={{fontFamily: FIGTREE, fontSize: 28, letterSpacing: 6, color: AE.inkSubtle, fontWeight: 700}}>{kicker}</div>
        <div style={{fontFamily: FIGTREE, fontSize: 74, fontWeight: 600, marginTop: 14, lineHeight: 1.08, letterSpacing: '-0.025em'}}>
          {title}
          <br />
          <span style={{color: AE.accentText}}>{titleAccent}</span>
        </div>
      </div>
      {items.map((it, i) => {
        const s0 = HEAD + i * STEP;
        const p = prog(f, s0, s0 + 16);
        return (
          <div
            key={it.title}
            style={{
              position: 'absolute',
              left: 70,
              right: 70,
              top: top + i * (cardH + gap),
              height: cardH,
              borderRadius: 32,
              background: AE.surface,
              border: `1px solid ${AE.line}`,
              boxShadow: AE.shadowCard,
              display: 'flex',
              alignItems: 'center',
              gap: 34,
              padding: '0 40px',
              opacity: p,
              transform: `translateX(${(1 - p) * 80}px)`,
            }}
          >
            <IconBox name={it.icon} size={92} tono={TONOS[i % 3]} />
            <div>
              <div style={{fontFamily: FIGTREE, fontWeight: 700, fontSize: 42, letterSpacing: -0.6, color: AE.ink}}>{it.title}</div>
              <div style={{fontFamily: FIGTREE, fontSize: 28, color: AE.inkMuted, marginTop: 6, lineHeight: 1.25}}>{it.desc}</div>
            </div>
          </div>
        );
      })}
      {more && (
        <div style={{position: 'absolute', top: top + listH + 70, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: prog(f, HEAD + items.length * STEP + 4, HEAD + items.length * STEP + 20)}}>
          <div style={{fontFamily: FIGTREE, fontWeight: 700, fontSize: 40, color: AE.ink, padding: '18px 44px', borderRadius: 999, background: AE.surface, border: `1px solid ${AE.lineStrong}`}}>{more}</div>
        </div>
      )}
    </AbsoluteFill>
  );
};
