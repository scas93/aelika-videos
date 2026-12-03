import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {FIGTREE} from '../marketing/lienzo';
import {LogoAelika, SimboloAelika} from '../marketing/marca';
import {prog} from './theme';

/**
 * MARCA AELIKA en las demos, según el sistema de diseño de Aelika (el de aelika.com:
 * https://claude.ai/artifact/VaERcioyH13GQ9fLsmYeS6). Es lo único de Aelika que sale en un video:
 * intro, outro, portada, fondo del lienzo, subtítulos, etiquetas, add-ons y escenas del lado del negocio.
 * La marca del PROSPECTO (`brand`) solo vive dentro de sus pantallas (tienda, WhatsApp, panel).
 *
 * Reglas: letra Figtree · texto en tinta (#0B0B14) · una sola frase resaltada por titular en `accentText` ·
 * trío azul–violeta–rosa como relleno (nunca texto chico) · botón principal casi negro · sin degradados de fondo
 * (excepciones: los tres círculos al 8–12 % detrás de un mockup y degradados radiales muy suaves en el cierre) ·
 * sin emojis como íconos: íconos de línea (`Icono`).
 */
export const AE = {
  page: '#F6F6F9',
  surface: '#FFFFFF',
  sunken: '#F1F1F6',
  line: '#E2E2EA',
  lineStrong: '#C9C9D6',
  ink: '#0B0B14',
  inkBody: '#3A3A4A',
  inkMuted: '#4B4B5C',
  inkSubtle: '#6B6B7B',
  inverse: '#0B0B14',
  onInverse: '#FFFFFF',
  onInverseMuted: '#C9CAD6',
  blue: '#2F6BFF',
  violet: '#7B4DFF',
  pink: '#FF6FAE',
  accentText: '#6A3DF0',
  accentTextDark: '#B39DFF',
  blueText: '#1F4FD6',
  violetText: '#5A2FD6',
  pinkText: '#B0215E',
  blueTint: '#E8EFFF',
  violetTint: '#EFE8FF',
  pinkTint: '#FFE6F0',
  cardBlue: '#E3EBFF',
  cardViolet: '#ECE5FF',
  cardPink: '#FFE3EF',
  success: '#15703F',
  successTint: '#E3F6EC',
  shadowCard: '0 10px 24px rgba(11, 11, 20, 0.06)',
  shadowFloat: '0 14px 30px rgba(11, 11, 20, 0.12)',
  shadowDevice: '0 40px 70px rgba(11, 11, 20, 0.25)',
} as const;

export {FIGTREE};

/** Contacto de ventas de Aelika (outro). */
export const AELIKA_CONTACT = {email: 'ventas@aelika.com', phone: '33 3100 6915'};

// ------------------------------------------------------------------ íconos de línea (24 px, trazo 2, redondeados)
const PATHS: Record<string, string> = {
  check: 'M5 12.5l4.5 4.5L19 7.5',
  'check-circle': 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12.5l2.7 2.7L16 9.8',
  close: 'M6 6l12 12M18 6L6 18',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  calendar: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
  chat: 'M4 5h16v11H9l-5 4z',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  mail: 'M3 5h18v14H3zM4 7l8 6 8-6',
  send: 'M21 3L10 14M21 3l-7 18-4-7-7-4z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4.4 3.6-7 8-7s8 2.6 8 7',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6.5 7-6.5s7 2.5 7 6.5M16 3.5a4 4 0 0 1 0 7.5M18 14.5c2.4.7 4 2.8 4 6.5',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  star: 'M12 3l2.8 5.8 6.2.9-4.5 4.4 1.1 6.2L12 17.4l-5.6 2.9 1.1-6.2L3 9.7l6.2-.9z',
  bell: 'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',
  megaphone: 'M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13',
  gift: 'M4 11h16v10H4zM3 7h18v4H3zM12 7v14M12 7S10.5 3 8 3a2 2 0 0 0 0 4M12 7s1.5-4 4-4a2 2 0 0 1 0 4',
  tag: 'M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9zM7.5 6a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z',
  truck: 'M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17.5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  card: 'M3 5h18v14H3zM3 10h18M7 15h4',
  cart: 'M6 6h15l-1.5 9h-12zM6 6L5 3H2M9 21a1.4 1.4 0 1 0 0-2.8A1.4 1.4 0 0 0 9 21zM18 21a1.4 1.4 0 1 0 0-2.8 1.4 1.4 0 0 0 0 2.8z',
  box: 'M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8',
  receipt: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
  edit: 'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',
  'shield-check': 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-4.5',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
  building: 'M4 21V4h11v17M15 9h5v12M8 8h3M8 12h3M8 16h3M2 21h20',
  repeat: 'M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3',
  trending: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  ipad: 'M5 3h14v18H5zM11 18h2',
  'arrow-right': 'M5 12h14M13 6l6 6-6 6',
  party: 'M4 20l4-12 8 8zM14 4v2M19 9h2M17 5l-1.5 1.5',
  store: 'M4 10h16v10H4zM3 10l2-5h14l2 5M9 20v-5h6v5',
  pin: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  coffee: 'M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3',
};

/** Emojis de configs viejas → ícono de línea (el sistema no usa emojis como íconos). */
const EMOJI: Record<string, string> = {
  '🔔': 'bell', '📣': 'megaphone', '🎁': 'gift', '📅': 'calendar', '👥': 'users', '📊': 'chart', '🛵': 'truck', '🎉': 'party',
  '🏷️': 'tag', '⏱️': 'clock', '📝': 'edit', '📦': 'box', '🧾': 'receipt', '💳': 'card', '📈': 'trending', '🛒': 'cart', '💬': 'chat', '📞': 'phone', '🏪': 'store', '🛍️': 'cart', '📍': 'pin', '☕': 'coffee',
};

export type IconName = keyof typeof PATHS;

/** Ícono de línea de la marca. Acepta el nombre o un emoji de una config vieja. */
export const Icono: React.FC<{name: string; size?: number; color?: string; stroke?: number}> = ({name, size = 24, color = AE.ink, stroke = 2}) => {
  const d = PATHS[name] ?? PATHS[EMOJI[name] ?? ''] ?? PATHS.check;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" style={{display: 'block', flexShrink: 0}}>
      <path d={d} />
    </svg>
  );
};

/** Ícono si el nombre (o emoji viejo) existe en el set; si no, el texto tal cual (p. ej. el logo de Apple Pay). */
export const IconoOTexto: React.FC<{name: string; size?: number; color?: string}> = ({name, size = 24, color = 'currentColor'}) =>
  PATHS[name] || EMOJI[name] ? <Icono name={name} size={size} color={color} /> : <span style={{fontSize: size * 0.85}}>{name}</span>;

/** Cuadro de color con un ícono (ae-iconbox): blanco sobre el trío, o el texto del tinte sobre el tinte. */
export const IconBox: React.FC<{name: string; size?: number; tono?: 'blue' | 'violet' | 'pink' | 'ink' | 'success'; suave?: boolean}> = ({name, size = 92, tono = 'blue', suave}) => {
  const fuerte = {blue: AE.blue, violet: AE.violet, pink: AE.pink, ink: AE.ink, success: AE.success}[tono];
  const tinte = {blue: AE.blueTint, violet: AE.violetTint, pink: AE.pinkTint, ink: AE.sunken, success: AE.successTint}[tono];
  const texto = {blue: AE.blueText, violet: AE.violetText, pink: AE.pinkText, ink: AE.ink, success: AE.success}[tono];
  return (
    <div style={{width: size, height: size, borderRadius: size * 0.27, background: suave ? tinte : fuerte, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
      <Icono name={name} size={size * 0.5} color={suave ? texto : '#FFFFFF'} stroke={2.2} />
    </div>
  );
};

// ------------------------------------------------------------------ fondos
/** Fondo de las escenas de Aelika: `surface-page` liso; con `circulos`, el símbolo grande al 8 % detrás. */
export const FondoAelika: React.FC<{circulos?: boolean}> = ({circulos}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: AE.page}}>
      {circulos && (
        <div style={{position: 'absolute', left: 540 - 560 + Math.sin(f / 120) * 14, top: 1010 - 530, opacity: 1}}>
          <SimboloAelika size={1120} opacidad={0.08} />
        </div>
      )}
    </AbsoluteFill>
  );
};

/** Fondo del cierre: degradados radiales muy suaves de los tintes del trío (la excepción del cierre). */
export const FondoCierre: React.FC = () => (
  <AbsoluteFill style={{background: AE.surface}}>
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 12% 14%, ${AE.cardBlue} 0%, rgba(227,235,255,0) 42%), radial-gradient(circle at 92% 50%, ${AE.cardViolet} 0%, rgba(236,229,255,0) 44%), radial-gradient(circle at 18% 92%, ${AE.cardPink} 0%, rgba(255,227,239,0) 44%)`,
      }}
    />
  </AbsoluteFill>
);

// ------------------------------------------------------------------ intro y outro
/** Intro: el logo de Aelika entra (círculos en cadena y la palabra sube) sobre `surface-page`. */
export const Intro: React.FC<{len: number}> = ({len}) => {
  const f = useCurrentFrame();
  const out = prog(f, len - 14, len);
  return (
    <AbsoluteFill style={{opacity: 1 - out}}>
      <FondoAelika />
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + out * 0.06})`}}>
        <LogoAelika ancho={640} t={f - 6} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Contacto: React.FC<{icon: 'mail' | 'phone'; text: string; p: number}> = ({icon, text, p}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 24, opacity: p, transform: `translateY(${(1 - p) * 20}px)`}}>
    <div style={{width: 76, height: 76, borderRadius: 20, background: AE.surface, border: `1px solid ${AE.line}`, boxShadow: AE.shadowCard, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <Icono name={icon} size={38} color={AE.ink} />
    </div>
    <div style={{fontFamily: FIGTREE, fontSize: 50, fontWeight: 600, color: AE.ink, letterSpacing: -0.5}}>{text}</div>
  </div>
);

/** Outro: logo, lema (la segunda línea resaltada), botón principal casi negro y contacto de ventas. */
export const Outro: React.FC<{tagline?: [string, string]; email?: string; phone?: string; cta?: string}> = ({
  cta,
  tagline = ['El mostrador digital', 'de tu negocio.'],
  email = AELIKA_CONTACT.email,
  phone = AELIKA_CONTACT.phone,
}) => {
  const f = useCurrentFrame();
  const bg = prog(f, 0, 16);
  const tag = prog(f, 40, 58);
  const btn = prog(f, 54, 70);
  const largo = Math.max(...tagline.map((t) => t.length)) > 24;
  return (
    <AbsoluteFill style={{opacity: bg}}>
      <FondoCierre />
      <div style={{position: 'absolute', top: 600, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <LogoAelika ancho={560} t={f - 8} />
      </div>
      <div
        style={{
          position: 'absolute',
          top: 860,
          left: 72,
          right: 72,
          textAlign: 'center',
          fontFamily: FIGTREE,
          fontWeight: 600,
          fontSize: largo ? 64 : 76,
          lineHeight: 1.08,
          letterSpacing: '-0.025em',
          color: AE.ink,
          opacity: tag,
          transform: `translateY(${(1 - tag) * 24}px)`,
          textWrap: 'balance',
        } as React.CSSProperties}
      >
        {tagline[0]}
        <br />
        <span style={{color: AE.accentText}}>{tagline[1]}</span>
      </div>
      {cta && (
        <div style={{position: 'absolute', top: 1100, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: btn, transform: `translateY(${(1 - btn) * 16}px)`}}>
          <div style={{padding: '28px 56px', borderRadius: 999, background: AE.ink, color: '#FFFFFF', fontFamily: FIGTREE, fontWeight: 700, fontSize: 46, boxShadow: AE.shadowFloat}}>{cta}</div>
        </div>
      )}
      <div style={{position: 'absolute', top: cta ? 1330 : 1230, left: 0, right: 0, display: 'flex', justifyContent: 'center'}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 28}}>
          <Contacto icon="mail" text={email} p={prog(f, 66, 82)} />
          <Contacto icon="phone" text={phone} p={prog(f, 74, 90)} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
