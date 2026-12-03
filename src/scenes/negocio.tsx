import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {AelikaIcon, AelikaMark} from '../aelika/Aelika';
import {useBrand} from '../core/brand';
import {BrandAvatar} from '../core/Phone';
import {FONT, prog, rgba} from '../core/theme';
import {Perspective, PhoneScene, Sub} from '../core/types';
import {TabletFrame} from './tablet-orders';

/**
 * ESCENAS DEL LADO DEL NEGOCIO para demos que le hablan al dueño (estructura de beneficios):
 * dolor de hoy → la solución en una frase → capítulos de beneficio → pruebas en el panel (pagos, campañas)
 * → antes vs. con Aelika. Todas son capas a pantalla completa (tapan el teléfono), como `tabletOrders`.
 */

const INK = '#111827';
const GRAY = '#6b7280';
const LINE = '#e5e7eb';
const GREEN = '#16a34a';
const money = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

/** Fondo claro del lienzo con un brillo del color de la marca (igual al del iPad). */
const Fondo: React.FC<{children?: React.ReactNode}> = ({children}) => {
  const {colors} = useBrand();
  const f = useCurrentFrame();
  const gx = 50 + Math.sin(f / 90) * 12;
  return (
    <AbsoluteFill style={{background: `linear-gradient(165deg, ${colors.paper} 0%, ${colors.light} 45%, ${colors.accentLight} 120%)`}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at ${gx}% 70%, ${rgba(colors.accent, 0.2)}, transparent 55%)`}} />
      {children}
    </AbsoluteFill>
  );
};

/** Entrada/salida de toda la capa. */
const Capa: React.FC<{len: number; children: React.ReactNode}> = ({len, children}) => {
  const f = useCurrentFrame();
  const p = Math.min(prog(f, 0, 12), 1 - prog(f, len - 6, len + 10));
  return <AbsoluteFill style={{opacity: p}}>{children}</AbsoluteFill>;
};

/** Encabezado sobre el contenido: rótulo pequeño + título grande con una parte resaltada. */
const Titulo: React.FC<{kicker: string; title: string; accent?: string; top: number; at?: number; size?: number}> = ({kicker, title, accent, top, at = 4, size = 74}) => {
  const f = useCurrentFrame();
  const {colors} = useBrand();
  const p = prog(f, at, at + 16);
  return (
    <div style={{position: 'absolute', top, left: 60, right: 60, textAlign: 'center', opacity: p, transform: `translateY(${(1 - p) * 24}px)`, fontFamily: FONT}}>
      <div style={{fontSize: 28, letterSpacing: 7, fontWeight: 700, color: colors.accentDark}}>{kicker}</div>
      <div style={{fontSize: size, fontWeight: 800, letterSpacing: -2, lineHeight: 1.08, color: colors.dark, marginTop: 14}}>
        {title}
        {accent && (
          <>
            <br />
            <span style={{color: colors.accent}}>{accent}</span>
          </>
        )}
      </div>
    </div>
  );
};

// ================================================================== 1. EL DOLOR DE HOY
export type PainData = {
  kicker?: string;
  title?: string;
  /** mensajes que van llegando (el más nuevo arriba) */
  messages: {who: string; text: string; call?: boolean}[];
  /** cuántos sin leer al final */
  unread?: number;
  /** tarjetas de dolor (máx. 4) */
  pains: {icon: string; title: string; desc: string}[];
  subtitles?: [string, string];
};

const PAIN_T = {chats: 24, step: 15, cards: 175, end: 330};

const Pain: React.FC<{d: PainData}> = ({d}) => {
  const f = useCurrentFrame();
  const {colors} = useBrand();
  const shown = d.messages.filter((_, i) => f >= PAIN_T.chats + i * PAIN_T.step);
  const unread = Math.round((d.unread ?? 47) * prog(f, PAIN_T.chats, PAIN_T.chats + d.messages.length * PAIN_T.step + 20));
  const dim = prog(f, PAIN_T.cards - 6, PAIN_T.cards + 10);
  const CARD = 138;
  return (
    <Capa len={PAIN_T.end}>
      <Fondo />
      <Titulo kicker={d.kicker ?? 'HOY, EN TU NEGOCIO'} title={d.title ?? 'Así te llegan'} accent="los pedidos" top={150} />
      {/* bandeja de mensajes */}
      <div style={{position: 'absolute', top: 470, left: 70, right: 70, height: 1150, opacity: 1 - dim * 0.8, filter: `blur(${dim * 6}px)`, transform: `scale(${1 - dim * 0.05})`}}>
        <div style={{display: 'flex', justifyContent: 'center', marginBottom: 26}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '12px 26px 12px 14px', borderRadius: 999, background: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,.08)', fontFamily: FONT}}>
            <div style={{width: 50, height: 50, borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: 28}}>✆</div>
            <div style={{fontSize: 32, fontWeight: 700, color: INK}}>WhatsApp de tu negocio</div>
            <div style={{minWidth: 64, height: 50, borderRadius: 999, background: '#ef4444', color: '#fff', fontSize: 30, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 14px', transform: `scale(${1 + 0.12 * Math.max(0, Math.sin(f / 2.2)) * (f < PAIN_T.cards ? 1 : 0)})`}}>{unread}</div>
          </div>
        </div>
        {shown
          .slice()
          .reverse()
          .slice(0, 7)
          .map((m, i) => {
            const idx = d.messages.indexOf(m);
            const p = prog(f, PAIN_T.chats + idx * PAIN_T.step, PAIN_T.chats + idx * PAIN_T.step + 10);
            const ring = m.call && f < PAIN_T.cards ? Math.sin(f / 2) * 3 : 0;
            return (
              <div
                key={idx}
                style={{
                  position: 'absolute',
                  top: 100 + i * (CARD + 16) - (1 - p) * (CARD + 16),
                  left: 0,
                  right: 0,
                  height: CARD,
                  borderRadius: 34,
                  background: m.call ? '#fff7ed' : rgba('#ffffff', 0.95),
                  border: m.call ? '2px solid #fb923c' : `1px solid ${LINE}`,
                  boxShadow: '0 12px 30px rgba(0,0,0,.08)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 24,
                  padding: '0 30px',
                  opacity: p * (1 - i * 0.09),
                  transform: `translateX(${ring}px) rotate(${ring * 0.2}deg)`,
                  fontFamily: FONT,
                }}
              >
                <div style={{width: 76, height: 76, borderRadius: 20, background: m.call ? '#fb923c' : '#25D366', color: '#fff', fontSize: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{m.call ? '📞' : '💬'}</div>
                <div style={{flex: 1, minWidth: 0}}>
                  <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 28, fontWeight: 700, color: INK}}>
                    <span>{m.who}</span>
                    <span style={{fontSize: 24, fontWeight: 500, color: GRAY}}>ahora</span>
                  </div>
                  <div style={{fontSize: 30, color: '#374151', marginTop: 6, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{m.text}</div>
                </div>
              </div>
            );
          })}
      </div>
      {/* tarjetas de dolor */}
      <div style={{position: 'absolute', top: 560, left: 60, right: 60, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 28}}>
        {d.pains.slice(0, 4).map((p, i) => {
          const a = PAIN_T.cards + 4 + i * 12;
          const q = prog(f, a, a + 14);
          return (
            <div
              key={p.title}
              style={{
                height: 470,
                borderRadius: 40,
                background: '#fff',
                border: `2px solid ${rgba(colors.accent, 0.18)}`,
                boxShadow: '0 20px 50px rgba(0,0,0,.12)',
                padding: '44px 38px',
                boxSizing: 'border-box',
                opacity: q,
                transform: `translateY(${(1 - q) * 50}px) scale(${0.94 + 0.06 * q})`,
                fontFamily: FONT,
              }}
            >
              <div style={{width: 104, height: 104, borderRadius: 30, background: '#fef2f2', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 58}}>{p.icon}</div>
              <div style={{fontSize: 46, fontWeight: 800, color: INK, marginTop: 30, letterSpacing: -1, lineHeight: 1.1}}>{p.title}</div>
              <div style={{fontSize: 31, color: GRAY, marginTop: 16, lineHeight: 1.3}}>{p.desc}</div>
            </div>
          );
        })}
      </div>
    </Capa>
  );
};

export const painScene = (d: PainData): PhoneScene => ({
  id: 'dolor',
  duration: PAIN_T.end,
  enter: 'fade',
  Component: () => null,
  Overlay: () => <Pain d={d} />,
  perspective: null,
  marks: {open: 0, chats: PAIN_T.chats, cards: PAIN_T.cards},
  subtitles: [
    {at: 0, text: d.subtitles?.[0] ?? 'Mensajes y llamadas a todas horas…'},
    {at: PAIN_T.cards, text: d.subtitles?.[1] ?? '…y todo pasa por alguien de tu equipo.'},
  ],
});

// ================================================================== 2. LA SOLUCIÓN EN UNA FRASE
export type SolutionData = {line1: string; line2: string; chips: {icon: string; text: string}[]; sub?: string; /** duración (frames, por defecto 150) */ len?: number; /** frame en que entran los beneficios (por defecto 48) */ chipsAt?: number};

const Solution: React.FC<{d: SolutionData}> = ({d}) => {
  const f = useCurrentFrame();
  const SOL_T = {chips: d.chipsAt ?? 48, end: d.len ?? 150};
  const {colors} = useBrand();
  const logo = prog(f, 4, 20);
  const t = prog(f, 14, 30);
  return (
    <Capa len={SOL_T.end}>
      <Fondo />
      <div style={{position: 'absolute', top: 430, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: logo, transform: `scale(${0.9 + 0.1 * logo})`}}>
        <AelikaMark size={1.2} />
      </div>
      <div style={{position: 'absolute', top: 700, left: 60, right: 60, textAlign: 'center', fontFamily: FONT, opacity: t, transform: `translateY(${(1 - t) * 24}px)`}}>
        <div style={{fontSize: 60, fontWeight: 600, color: colors.dark, letterSpacing: -1.5}}>{d.line1}</div>
        <div style={{fontSize: 92, fontWeight: 800, color: colors.accent, letterSpacing: -3, marginTop: 10, lineHeight: 1.05}}>{d.line2}</div>
      </div>
      <div style={{position: 'absolute', top: 1060, left: 90, right: 90, display: 'flex', flexDirection: 'column', gap: 26}}>
        {d.chips.map((c, i) => {
          const a = SOL_T.chips + i * 12;
          const q = prog(f, a, a + 14);
          return (
            <div key={c.text} style={{display: 'flex', alignItems: 'center', gap: 28, height: 128, borderRadius: 999, background: '#fff', boxShadow: '0 14px 36px rgba(0,0,0,.1)', padding: '0 40px 0 22px', opacity: q, transform: `translateX(${(1 - q) * 80}px)`, fontFamily: FONT}}>
              <div style={{width: 90, height: 90, borderRadius: '50%', background: `linear-gradient(145deg, ${colors.accent}, ${colors.accentDark})`, color: '#fff', fontSize: 40, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
              <div style={{fontSize: 50, fontWeight: 700, color: INK, letterSpacing: -1}}>{c.text}</div>
              <div style={{flex: 1}} />
              <div style={{fontSize: 52}}>{c.icon}</div>
            </div>
          );
        })}
      </div>
    </Capa>
  );
};

export const solutionScene = (d: SolutionData): PhoneScene => ({
  id: 'solucion',
  duration: d.len ?? 150,
  enter: 'fade',
  Component: () => null,
  Overlay: () => <Solution d={d} />,
  perspective: null,
  marks: {open: 0, chips: d.chipsAt ?? 48},
  subtitles: [{at: 0, text: d.sub ?? ''}],
});

// ================================================================== 3. CAPÍTULO DE BENEFICIO
export type ChapterData = {n: number; of?: number; title: string; accent: string; sub?: string};
const CH_LEN = 60;

const Chapter: React.FC<{d: ChapterData}> = ({d}) => {
  const f = useCurrentFrame();
  const {colors} = useBrand();
  const n = prog(f, 0, 14);
  const t = prog(f, 8, 22);
  return (
    <Capa len={CH_LEN}>
      <AbsoluteFill style={{background: `linear-gradient(160deg, ${colors.accentDark} 0%, ${colors.accent} 70%, ${colors.accentLight} 140%)`}} />
      <div style={{position: 'absolute', top: 560, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: n, transform: `scale(${0.6 + 0.4 * n})`}}>
        <div style={{width: 220, height: 220, borderRadius: '50%', background: '#fff', color: colors.accentDark, fontFamily: FONT, fontSize: 130, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 20px 60px rgba(0,0,0,.25)'}}>{d.n}</div>
      </div>
      <div style={{position: 'absolute', top: 860, left: 60, right: 60, textAlign: 'center', fontFamily: FONT, color: '#fff', opacity: t, transform: `translateY(${(1 - t) * 30}px)`}}>
        <div style={{fontSize: 30, letterSpacing: 8, fontWeight: 700, opacity: 0.8}}>BENEFICIO {d.n} DE {d.of ?? 3}</div>
        <div style={{fontSize: 96, fontWeight: 800, letterSpacing: -3, lineHeight: 1.04, marginTop: 20}}>
          {d.title}
          <br />
          <span style={{color: '#fde68a'}}>{d.accent}</span>
        </div>
      </div>
    </Capa>
  );
};

export const chapterScene = (d: ChapterData): PhoneScene => ({
  id: 'capitulo-' + d.n,
  duration: CH_LEN,
  enter: 'fade',
  Component: () => null,
  Overlay: () => <Chapter d={d} />,
  perspective: null,
  marks: {open: 0},
  subtitles: [{at: 0, text: d.sub ?? ''}],
});

// ================================================================== piezas del panel en el iPad
const TopBar: React.FC<{store: string; section: string; clock: string}> = ({store, section, clock}) => (
  <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 58, background: INK, color: '#fff', display: 'flex', alignItems: 'center', gap: 12, padding: '0 18px', fontFamily: FONT}}>
    <BrandAvatar size={34} />
    <div style={{fontSize: 17, fontWeight: 700}}>{store}</div>
    <div style={{flex: 1}} />
    <div style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: '#cbd5e1'}}>
      <div style={{width: 24, height: 24, borderRadius: '50%', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <AelikaIcon size={15} />
      </div>
      {section} · {clock}
    </div>
  </div>
);

const SideNav: React.FC<{on: string}> = ({on}) => (
  <div style={{position: 'absolute', top: 58, bottom: 0, left: 0, width: 132, background: '#fff', borderRight: `1px solid ${LINE}`, padding: '14px 10px', display: 'flex', flexDirection: 'column', gap: 4, fontFamily: FONT}}>
    {[
      ['🧾', 'Pedidos'],
      ['📦', 'Catálogo'],
      ['💳', 'Pagos'],
      ['📣', 'Campañas'],
      ['👥', 'Clientes'],
    ].map(([i, t]) => (
      <div key={t} style={{display: 'flex', alignItems: 'center', gap: 8, padding: '8px 9px', borderRadius: 10, fontSize: 13, fontWeight: 600, background: t === on ? '#f1f5f9' : 'transparent', color: t === on ? INK : GRAY}}>
        <span style={{fontSize: 14}}>{i}</span>
        {t}
      </div>
    ))}
  </div>
);

const Pill: React.FC<{bg: string; fg: string; children: React.ReactNode}> = ({bg, fg, children}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 999, background: bg, color: fg, fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap'}}>
    <span style={{width: 6, height: 6, borderRadius: '50%', background: fg}} />
    {children}
  </span>
);

/** Encabezado del lado del negocio sobre el iPad (y = 150…480). */
const IpadHead: React.FC<{kicker: string; title: string; accent?: string}> = (p) => <Titulo {...p} top={190} size={66} at={6} />;

// ================================================================== 4. PAGOS: todo cobrado, sin comprobantes
export type PaymentsData = {
  storeName: string;
  clock?: string;
  kicker?: string;
  title?: string;
  accent?: string;
  /** pagos que ya estaban */
  rows: {time: string; order: string; customer: string; method: string; amount: number}[];
  /** el pago que entra (transferencia que se confirma sola) */
  incoming: {time: string; order: string; customer: string; method: string; amount: number};
  /** cobrado antes del pago que entra */
  collected: number;
  paidCount: number;
  perspective?: Perspective;
  subtitles?: Partial<Record<'open' | 'arrive' | 'paid', string>>;
};
const PAY_T = {arrive: 56, paid: 100, end: 210};

const PaymentsScreen: React.FC<{d: PaymentsData; f: number}> = ({d, f}) => {
  const arrive = prog(f, PAY_T.arrive, PAY_T.arrive + 12);
  const paid = f >= PAY_T.paid;
  const pp = prog(f, PAY_T.paid, PAY_T.paid + 14);
  const total = d.collected * prog(f, 6, 40) + (paid ? d.incoming.amount * pp : 0);
  const spin = (f * 12) % 360;
  const COLS = '62px 74px 1fr 1.25fr 84px 132px';
  const Row: React.FC<{r: PaymentsData['rows'][number]; status: React.ReactNode; hl?: number}> = ({r, status, hl = 0}) => (
    <div style={{display: 'grid', gridTemplateColumns: COLS, gap: 8, alignItems: 'center', height: 44, padding: '0 12px', borderBottom: `1px solid #f1f2f4`, fontSize: 13.5, background: `rgba(22,163,74,${0.1 * hl})`, borderRadius: hl ? 10 : 0}}>
      <span style={{color: GRAY}}>{r.time}</span>
      <span style={{fontWeight: 700}}>{r.order}</span>
      <span>{r.customer}</span>
      <span style={{color: '#374151'}}>{r.method}</span>
      <span style={{fontWeight: 700, textAlign: 'right'}}>{money(r.amount)}</span>
      <span style={{textAlign: 'right'}}>{status}</span>
    </div>
  );
  return (
    <div style={{position: 'absolute', inset: 0, background: '#f6f7f9', color: INK, fontFamily: FONT, overflow: 'hidden'}}>
      <TopBar store={d.storeName} section="Pagos" clock={d.clock ?? '13:20'} />
      <SideNav on="Pagos" />
      <div style={{position: 'absolute', top: 58, left: 132, right: 0, bottom: 0, padding: '16px 18px'}}>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10}}>
          {[
            ['Cobrado hoy', money(total), INK],
            ['Pedidos pagados', String(d.paidCount + (paid ? 1 : 0)), INK],
            ['Por cobrar', '$0', GREEN],
          ].map(([k, v, c]) => (
            <div key={k} style={{background: '#fff', border: `1px solid ${LINE}`, borderRadius: 12, padding: '10px 14px'}}>
              <div style={{fontSize: 12, color: GRAY, fontWeight: 600}}>{k}</div>
              <div style={{fontSize: 26, fontWeight: 800, letterSpacing: -0.5, color: c, marginTop: 2}}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{marginTop: 12, background: '#fff', border: `1px solid ${LINE}`, borderRadius: 12, padding: '6px 4px', overflow: 'hidden'}}>
          <div style={{display: 'grid', gridTemplateColumns: COLS, gap: 8, padding: '6px 12px 8px', fontSize: 11, fontWeight: 700, color: GRAY, textTransform: 'uppercase', letterSpacing: 0.6, borderBottom: `1px solid ${LINE}`}}>
            <span>Hora</span>
            <span>Pedido</span>
            <span>Cliente</span>
            <span>Método</span>
            <span style={{textAlign: 'right'}}>Monto</span>
            <span style={{textAlign: 'right'}}>Estado</span>
          </div>
          <div style={{height: 46 * arrive, overflow: 'hidden', opacity: arrive}}>
            <Row
              r={d.incoming}
              hl={paid ? 1 - prog(f, PAY_T.paid + 40, PAY_T.paid + 90) * 0.6 : 0.3}
              status={
                paid ? (
                  <span style={{display: 'inline-block', transform: `scale(${1 + 0.15 * Math.sin(Math.PI * pp)})`}}>
                    <Pill bg="#dcfce7" fg="#15803d">
                      Confirmado solo
                    </Pill>
                  </span>
                ) : (
                  <span style={{display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12, color: GRAY, fontWeight: 600}}>
                    <span style={{width: 12, height: 12, borderRadius: '50%', border: '2px solid #d1d5db', borderTopColor: GREEN, transform: `rotate(${spin}deg)`}} />
                    Verificando…
                  </span>
                )
              }
            />
          </div>
          {d.rows.map((r) => (
            <Row key={r.order} r={r} status={<Pill bg="#e6f6ec" fg="#1f8a4c">Pagado</Pill>} />
          ))}
        </div>
      </div>
      {/* aviso */}
      {paid && (
        <div style={{position: 'absolute', bottom: 16, left: '50%', transform: `translate(-50%, ${(1 - pp) * 20}px)`, opacity: pp, background: INK, color: '#fff', borderRadius: 999, padding: '9px 18px', fontSize: 14, fontWeight: 600, whiteSpace: 'nowrap', fontFamily: FONT}}>
          ✓ Transferencia del pedido {d.incoming.order} recibida · sin comprobante
        </div>
      )}
    </div>
  );
};

export const tabletPayments = (d: PaymentsData): PhoneScene => {
  const s = d.subtitles ?? {};
  return {
    id: 'ipad-pagos',
    duration: PAY_T.end,
    enter: 'fade',
    Component: () => null,
    Overlay: () => (
      <>
        <TabletFrame duration={PAY_T.end} screen={(f) => <PaymentsScreen d={d} f={f} />} />
        <Capa len={PAY_T.end}>
          <IpadHead kicker={d.kicker ?? 'TU PANEL · PAGOS'} title={d.title ?? 'Nada sale'} accent={d.accent ?? 'sin estar pagado'} />
        </Capa>
      </>
    ),
    perspective: d.perspective,
    marks: {open: 0, arrive: PAY_T.arrive, paid: PAY_T.paid},
    subtitles: [
      {at: 0, text: s.open ?? 'Cada pedido llega pagado.'},
      {at: PAY_T.arrive, text: s.arrive ?? 'Las transferencias se confirman solas…'},
      {at: PAY_T.paid, text: s.paid ?? '…sin revisar comprobantes.'},
    ],
  };
};

// ================================================================== 5. CAMPAÑAS por WhatsApp
export type CampaignData = {
  storeName: string;
  clock?: string;
  kicker?: string;
  title?: string;
  accent?: string;
  audiences: {name: string; count: number}[];
  /** audiencia elegida (índice) */
  pick: number;
  template: {image: string; text: string; buttons: string[]};
  results: {orders: number; sales: number};
  perspective?: Perspective;
  subtitles?: Partial<Record<'open' | 'send' | 'results', string>>;
};
const CMP_T = {send: 70, results: 118, end: 220};

const CampaignScreen: React.FC<{d: CampaignData; f: number}> = ({d, f}) => {
  const {colors} = useBrand();
  const count = d.audiences[d.pick].count;
  const press = f >= CMP_T.send - 6 && f < CMP_T.send + 4;
  const sent = prog(f, CMP_T.send, CMP_T.send + 12);
  const res = prog(f, CMP_T.results, CMP_T.results + 14);
  const n = prog(f, CMP_T.results + 6, CMP_T.results + 70);
  const ripple = prog(f, CMP_T.send - 6, CMP_T.send + 12);
  const bold = (t: string) => t.split('*').map((x, i) => (i % 2 ? <b key={i}>{x}</b> : <span key={i}>{x}</span>));
  return (
    <div style={{position: 'absolute', inset: 0, background: '#f6f7f9', color: INK, fontFamily: FONT, overflow: 'hidden'}}>
      <TopBar store={d.storeName} section="Campañas" clock={d.clock ?? '11:05'} />
      <SideNav on="Campañas" />
      <div style={{position: 'absolute', top: 58, left: 132, right: 0, bottom: 0, padding: '16px 18px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14}}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
          <div style={{fontSize: 20, fontWeight: 800, letterSpacing: -0.4}}>Nueva campaña</div>
          <div style={{fontSize: 11.5, fontWeight: 700, color: GRAY, textTransform: 'uppercase', letterSpacing: 0.6}}>¿A quién?</div>
          {d.audiences.map((a, i) => {
            const on = i === d.pick;
            return (
              <div key={a.name} style={{display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 12, border: `${on ? 2 : 1}px solid ${on ? colors.accent : LINE}`, background: on ? rgba(colors.accent, 0.07) : '#fff'}}>
                <span style={{width: 14, height: 14, borderRadius: '50%', border: on ? `4px solid ${colors.accent}` : '2px solid #d1d5db', boxSizing: 'border-box'}} />
                <span style={{flex: 1, fontSize: 14, fontWeight: 600}}>{a.name}</span>
                <span style={{fontSize: 14, fontWeight: 800}}>{a.count}</span>
              </div>
            );
          })}
          <div style={{flex: 1}} />
          {res <= 0 ? (
            <div style={{position: 'relative', height: 48, borderRadius: 999, background: sent > 0 ? GREEN : INK, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 700, transform: press ? 'scale(.96)' : 'none', overflow: 'hidden'}}>
              {sent > 0 ? `✓ Enviada a ${count} clientes` : `Enviar a ${count} clientes`}
              {ripple > 0 && ripple < 1 && <span style={{position: 'absolute', width: 300 * ripple, height: 300 * ripple, borderRadius: '50%', background: `rgba(255,255,255,${0.35 * (1 - ripple)})`}} />}
            </div>
          ) : (
            <div style={{borderRadius: 14, background: '#fff', border: `2px solid ${GREEN}`, padding: '10px 14px', opacity: res, transform: `translateY(${(1 - res) * 12}px)`}}>
              <div style={{fontSize: 11.5, fontWeight: 700, color: GRAY, textTransform: 'uppercase', letterSpacing: 0.6}}>Resultados de la campaña</div>
              <div style={{display: 'flex', gap: 18, marginTop: 4}}>
                <div>
                  <div style={{fontSize: 28, fontWeight: 800, color: GREEN}}>{Math.round(d.results.orders * n)}</div>
                  <div style={{fontSize: 12, color: GRAY}}>pedidos</div>
                </div>
                <div>
                  <div style={{fontSize: 28, fontWeight: 800, color: GREEN}}>{money(d.results.sales * n)}</div>
                  <div style={{fontSize: 12, color: GRAY}}>en ventas</div>
                </div>
              </div>
            </div>
          )}
        </div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
          <div style={{fontSize: 11.5, fontWeight: 700, color: GRAY, textTransform: 'uppercase', letterSpacing: 0.6, marginTop: 34}}>Así le llega por WhatsApp</div>
          <div style={{flex: 1, borderRadius: 14, background: '#efeae2', padding: 14}}>
            <div style={{background: '#fff', borderRadius: 12, overflow: 'hidden', boxShadow: '0 1px 1px rgba(0,0,0,.08)'}}>
              <Img src={staticFile(d.template.image)} style={{width: '100%', height: 120, objectFit: 'cover'}} />
              <div style={{padding: '8px 10px', fontSize: 13, lineHeight: 1.35, whiteSpace: 'pre-line'}}>{bold(d.template.text)}</div>
              {d.template.buttons.map((b) => (
                <div key={b} style={{borderTop: '1px solid #eee', padding: '8px 0', textAlign: 'center', fontSize: 13, fontWeight: 600, color: '#1a73e8'}}>
                  {b}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const tabletCampaign = (d: CampaignData): PhoneScene => {
  const s = d.subtitles ?? {};
  return {
    id: 'ipad-campana',
    duration: CMP_T.end,
    enter: 'fade',
    Component: () => null,
    Overlay: () => (
      <>
        <TabletFrame duration={CMP_T.end} screen={(f) => <CampaignScreen d={d} f={f} />} />
        <Capa len={CMP_T.end}>
          <IpadHead kicker={d.kicker ?? 'TU PANEL · CAMPAÑAS'} title={d.title ?? 'Les escribes'} accent={d.accent ?? 'y vuelven a comprar'} />
        </Capa>
      </>
    ),
    perspective: d.perspective,
    marks: {open: 0, send: CMP_T.send, results: CMP_T.results},
    subtitles: [
      {at: 0, text: s.open ?? 'Eliges a qué clientes escribirles…'},
      {at: CMP_T.send, text: s.send ?? '…y les llega tu oferta por WhatsApp.'},
      {at: CMP_T.results, text: s.results ?? 'Y ves cuánto vendió cada campaña.'},
    ],
  };
};

// ================================================================== 6. ANTES vs. CON AELIKA
export type BeforeAfterData = {kicker?: string; title?: string; accent?: string; rows: {before: string; after: string}[]; sub?: string};
const BA_T = {rows: 30, step: 30, end: 260};

const BeforeAfter: React.FC<{d: BeforeAfterData}> = ({d}) => {
  const f = useCurrentFrame();
  const {colors} = useBrand();
  const head = prog(f, BA_T.rows - 10, BA_T.rows + 4);
  return (
    <Capa len={BA_T.end}>
      <Fondo />
      <Titulo kicker={d.kicker ?? 'TU NEGOCIO'} title={d.title ?? 'Antes y'} accent={d.accent ?? 'con Aelika'} top={170} />
      <div style={{position: 'absolute', top: 500, left: 50, right: 50, display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 22, fontFamily: FONT, opacity: head}}>
        <div style={{textAlign: 'center', fontSize: 30, letterSpacing: 6, fontWeight: 800, color: '#b91c1c', paddingBottom: 18}}>ANTES</div>
        <div style={{textAlign: 'center', fontSize: 30, letterSpacing: 6, fontWeight: 800, color: colors.accentDark, paddingBottom: 18}}>CON AELIKA</div>
      </div>
      <div style={{position: 'absolute', top: 580, left: 50, right: 50, display: 'flex', flexDirection: 'column', gap: 22, fontFamily: FONT}}>
        {d.rows.map((r, i) => {
          const a = BA_T.rows + i * BA_T.step;
          const l = prog(f, a, a + 12);
          const rr = prog(f, a + 12, a + 26);
          const strike = prog(f, a + 16, a + 30);
          return (
            <div key={i} style={{display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 22, height: 222}}>
              <div style={{borderRadius: 32, background: rgba('#ffffff', 0.6), border: '2px dashed #fca5a5', padding: '0 30px', display: 'flex', alignItems: 'center', gap: 18, opacity: l * (1 - strike * 0.45), transform: `translateX(${(1 - l) * -50}px)`}}>
                <div style={{fontSize: 44, color: '#dc2626', fontWeight: 800}}>✕</div>
                <div style={{position: 'relative', fontSize: 37, fontWeight: 600, color: '#4b5563', lineHeight: 1.2}}>
                  {r.before}
                </div>
              </div>
              <div style={{borderRadius: 32, background: '#fff', border: `2.5px solid ${colors.accent}`, boxShadow: `0 16px 40px ${rgba(colors.accent, 0.18)}`, padding: '0 30px', display: 'flex', alignItems: 'center', gap: 18, opacity: rr, transform: `translateX(${(1 - rr) * 50}px) scale(${0.95 + 0.05 * rr})`}}>
                <div style={{width: 60, height: 60, flexShrink: 0, borderRadius: '50%', background: colors.accent, color: '#fff', fontSize: 34, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div>
                <div style={{fontSize: 39, fontWeight: 800, color: INK, lineHeight: 1.18, letterSpacing: -0.5}}>{r.after}</div>
              </div>
            </div>
          );
        })}
      </div>
    </Capa>
  );
};

export const beforeAfterScene = (d: BeforeAfterData): PhoneScene => ({
  id: 'antes-despues',
  duration: BA_T.end,
  enter: 'fade',
  Component: () => null,
  Overlay: () => <BeforeAfter d={d} />,
  perspective: null,
  marks: {open: 0, rows: BA_T.rows},
  subtitles: [{at: 0, text: d.sub ?? ''}] as Sub[],
});


