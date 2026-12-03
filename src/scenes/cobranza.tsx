import React from 'react';
import {Img, staticFile, useCurrentFrame} from 'remotion';
import {AE, FIGTREE, Icono} from '../core/aelika';
import {useBrand} from '../core/brand';
import {BrandAvatar, HomeIndicator, StatusBar} from '../core/Phone';
import {SW, prog} from '../core/theme';
import {Perspective, PhoneScene} from '../core/types';
import {IconoWhatsApp} from '../marketing/lienzo';
import {SimboloAelika} from '../marketing/marca';
import {Capa, Fondo, IpadHead, SideNav, Titulo, TopBar} from './negocio';
import {TabletFrame} from './tablet-orders';

/**
 * COBRANZA B2B conectada al ERP (estructura de beneficios, le habla a la empresa que cobra):
 *  - `erpSyncScene`: nos conectamos al ERP que ya usa (Odoo, SAP, CONTPAQi…) → cada pedido por cobrar sale con su liga → correo o WhatsApp → el pago regresa al ERP, que timbra la factura.
 *  - `emailInvoice`: el correo que le llega al cliente, con la imagen del negocio.
 *  - `payLinkScene`: la liga de pago (descuento por pronto pago, pagar total o abonar, tarjeta / transferencia / tienda de conveniencia).
 *  - `rulesTablet`: el panel con las reglas de cobranza del negocio (crédito, parciales, recordatorios, pronto pago).
 * El regreso del pago al ERP se muestra con `tabletPayments` (labels de pedido; "Factura timbrada").
 */
export type Invoice = {folio: string; customer: string; amount: number; due: string};
const money = (n: number) => '$' + n.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2});

// ================================================================== 1. CONEXIÓN CON EL ERP
export type ErpSyncData = {
  kicker?: string;
  title?: string;
  accent?: string;
  /** ERP que se mencionan (solo texto) */
  erps?: string[];
  invoices: Invoice[];
  subtitles?: [string, string];
};
export const ERP_T = {rows: 24, travel: 70, arrive: 112, links: 132, end: 240};

const ErpSync: React.FC<{d: ErpSyncData}> = ({d}) => {
  const f = useCurrentFrame();
  const T = ERP_T;
  const erps = d.erps ?? ['Odoo', 'SAP', 'CONTPAQi', 'Microsip', 'NetSuite'];
  const card = prog(f, 6, 20);
  const node = prog(f, T.travel - 14, T.travel);
  const travel = prog(f, T.travel, T.arrive);
  const outs = prog(f, T.arrive, T.arrive + 14);
  const link = prog(f, T.links, T.links + 14);
  const inv = d.invoices[0];
  const NODE_Y = 990;
  return (
    <Capa len={T.end}>
      <Fondo />
      <Titulo kicker={d.kicker ?? 'TU ERP + AELIKA'} title={d.title ?? 'Nos conectamos'} accent={d.accent ?? 'al ERP que ya usas'} top={150} />
      {/* ERP */}
      <div style={{position: 'absolute', top: 440, left: 70, right: 70, borderRadius: 32, background: AE.surface, border: `1px solid ${AE.line}`, boxShadow: AE.shadowFloat, padding: '28px 32px', fontFamily: FIGTREE, opacity: card, transform: `translateY(${(1 - card) * 30}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{width: 64, height: 64, borderRadius: 18, background: AE.ink, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Icono name="building" size={34} color="#fff" />
          </div>
          <div style={{fontSize: 40, fontWeight: 700, color: AE.ink}}>Tu ERP</div>
          <div style={{flex: 1}} />
          <div style={{fontSize: 24, fontWeight: 700, color: AE.success, display: 'flex', alignItems: 'center', gap: 8, opacity: prog(f, 40, 52)}}>
            <span style={{width: 12, height: 12, borderRadius: '50%', background: AE.success}} /> Conectado
          </div>
        </div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 20}}>
          {[...erps, 'y más'].map((e, i) => (
            <div key={e} style={{padding: '8px 18px', borderRadius: 999, background: i === erps.length ? 'transparent' : AE.sunken, border: i === erps.length ? `1px dashed ${AE.lineStrong}` : 'none', fontSize: 26, fontWeight: 700, color: AE.inkBody, opacity: prog(f, 10 + i * 3, 18 + i * 3)}}>
              {e}
            </div>
          ))}
        </div>
        <div style={{marginTop: 24, borderTop: `1px solid ${AE.line}`}}>
          {d.invoices.slice(0, 3).map((r, i) => {
            const p = prog(f, T.rows + i * 6, T.rows + i * 6 + 10);
            const hl = i === 0 ? Math.min(prog(f, T.travel - 20, T.travel - 8), 1) : 0;
            return (
              <div key={r.folio} style={{display: 'grid', gridTemplateColumns: '120px 1fr 190px', alignItems: 'center', height: 66, borderBottom: i < 2 ? `1px solid ${AE.line}` : 'none', fontSize: 26, opacity: p, background: `rgba(123,77,255,${0.1 * hl})`, borderRadius: 12, padding: '0 10px'}}>
                <span style={{fontWeight: 800, color: AE.ink}}>{r.folio}</span>
                <span style={{color: AE.inkBody, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{r.customer}</span>
                <span style={{fontWeight: 700, color: AE.ink, textAlign: 'right'}}>{money(r.amount)}</span>
              </div>
            );
          })}
        </div>
      </div>
      {/* línea al nodo de Aelika y paquete que viaja */}
      <div style={{position: 'absolute', top: 905, left: 539, width: 3, height: NODE_Y - 905 - 46, background: AE.lineStrong, opacity: node}} />
      <div style={{position: 'absolute', top: NODE_Y - 46, left: 540 - 46, width: 92, height: 92, borderRadius: '50%', background: AE.surface, boxShadow: AE.shadowFloat, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: node, transform: `scale(${0.7 + 0.3 * node + 0.06 * Math.sin(Math.PI * travel)})`}}>
        <SimboloAelika size={58} />
      </div>
      {travel > 0 && travel < 1 && (
        <div style={{position: 'absolute', top: 905 + (NODE_Y - 905) * travel - 22, left: 540 - 90, width: 180, height: 44, borderRadius: 999, background: AE.violet, color: '#fff', fontFamily: FIGTREE, fontSize: 24, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: AE.shadowFloat}}>
          {inv.folio}
        </div>
      )}
      {/* ramas a correo y WhatsApp */}
      <svg style={{position: 'absolute', left: 0, top: 0, opacity: outs}} width={1080} height={1920}>
        <path d={`M540 ${NODE_Y + 46} C540 1090, 290 1060, 290 1130`} fill="none" stroke={AE.lineStrong} strokeWidth={3} />
        <path d={`M540 ${NODE_Y + 46} C540 1090, 790 1060, 790 1130`} fill="none" stroke={AE.lineStrong} strokeWidth={3} />
      </svg>
      {[
        {x: 70, icon: <Icono name="mail" size={34} color="#fff" />, bg: AE.ink, label: 'Correo'},
        {x: 570, icon: <IconoWhatsApp size={40} color="#fff" />, bg: '#25D366', label: 'WhatsApp'},
      ].map((c, i) => (
        <div key={c.label} style={{position: 'absolute', top: 1130, left: c.x, width: 440, borderRadius: 28, background: AE.surface, border: `1px solid ${AE.line}`, boxShadow: AE.shadowCard, padding: '22px 24px', fontFamily: FIGTREE, opacity: outs, transform: `translateY(${(1 - outs) * 30}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div style={{width: 60, height: 60, borderRadius: 16, background: c.bg, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{c.icon}</div>
            <div style={{fontSize: 32, fontWeight: 700, color: AE.ink}}>{c.label}</div>
          </div>
          <div style={{marginTop: 18, borderRadius: 18, background: AE.sunken, padding: '14px 18px', opacity: link, transform: `scale(${0.9 + 0.1 * link})`, transformOrigin: 'left center'}}>
            <div style={{fontSize: 22, color: AE.inkSubtle, fontWeight: 600}}>
              Pedido {inv.folio} · vence {inv.due}
            </div>
            <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8}}>
              <span style={{fontSize: 30, fontWeight: 800, color: AE.ink}}>{money(inv.amount)}</span>
              <span style={{padding: '8px 18px', borderRadius: 999, background: AE.ink, color: '#fff', fontSize: 22, fontWeight: 700}}>Pagar</span>
            </div>
          </div>
        </div>
      ))}
      <div style={{position: 'absolute', top: 1440, left: 0, right: 0, display: 'flex', justifyContent: 'center', opacity: prog(f, T.links + 20, T.links + 34)}}>
        <div style={{padding: '18px 34px', borderRadius: 999, background: AE.surface, border: `1px solid ${AE.line}`, fontFamily: FIGTREE, fontSize: 30, fontWeight: 600, color: AE.inkBody}}>
          Su <span style={{color: AE.accentText, fontWeight: 700}}>liga de pago</span>, por donde más le convenga
        </div>
      </div>
    </Capa>
  );
};

export const erpSyncScene = (d: ErpSyncData): PhoneScene => ({
  id: 'erp',
  duration: ERP_T.end,
  enter: 'fade',
  Component: () => null,
  Overlay: () => <ErpSync d={d} />,
  perspective: null,
  marks: {open: 0, travel: ERP_T.travel, links: ERP_T.links},
  subtitles: [
    {at: 0, text: d.subtitles?.[0] ?? 'Nos conectamos al ERP que ya usas…'},
    {at: ERP_T.arrive, text: d.subtitles?.[1] ?? '…y cada cobro sale con su liga de pago.'},
  ],
});

// ================================================================== 2. CORREO CON LA IMAGEN DEL NEGOCIO
export type EmailData = {
  from: string;
  fromEmail: string;
  to: string;
  cover: string;
  invoice: Invoice;
  /** línea del descuento por pronto pago */
  promo?: string;
  statusTime?: string;
  perspective?: Perspective;
  sub?: string;
};
const EMAIL_LEN = 150;

const EmailScreen: React.FC<{d: EmailData}> = ({d}) => {
  const f = useCurrentFrame();
  const {colors} = useBrand();
  const inv = d.invoice;
  const body = prog(f, 6, 18);
  return (
    <div style={{position: 'absolute', inset: 0, background: '#fff', color: '#111', overflow: 'hidden'}}>
      <StatusBar time={d.statusTime ?? '9:02'} />
      <div style={{position: 'absolute', top: 56, left: 14, right: 16, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: '#0a84ff', fontSize: 17}}>
        <span>‹ Recibidos</span>
        <span style={{display: 'flex', gap: 18}}>
          <Icono name="arrow-right" size={20} color="#0a84ff" />
        </span>
      </div>
      <div style={{position: 'absolute', top: 104, left: 18, right: 18}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
          <BrandAvatar size={40} />
          <div style={{flex: 1, minWidth: 0}}>
            <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 15.5, fontWeight: 700}}>
              <span>{d.from}</span>
              <span style={{fontSize: 13, color: '#8e8e93', fontWeight: 400}}>9:01</span>
            </div>
            <div style={{fontSize: 13, color: '#8e8e93'}}>Para: {d.to}</div>
          </div>
        </div>
        <div style={{fontSize: 19, fontWeight: 700, marginTop: 14, lineHeight: 1.25}}>Tu pedido {inv.folio} está listo para pagar</div>
      </div>
      <div style={{position: 'absolute', top: 210, left: 14, right: 14, borderRadius: 16, border: '1px solid #e5e5ea', overflow: 'hidden', opacity: body, transform: `translateY(${(1 - body) * 12}px)`}}>
        <div style={{position: 'relative', height: 132}}>
          <Img src={staticFile(d.cover)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,.05), rgba(0,0,0,.45))'}} />
          <div style={{position: 'absolute', left: 14, bottom: 12, display: 'flex', alignItems: 'center', gap: 10, color: '#fff'}}>
            <BrandAvatar size={42} />
            <span style={{fontSize: 16, fontWeight: 700}}>{d.from}</span>
          </div>
        </div>
        <div style={{padding: '14px 16px 18px'}}>
          <div style={{fontSize: 15}}>Hola, {d.to}:</div>
          <div style={{fontSize: 15, marginTop: 8, lineHeight: 1.4}}>
            Tu pedido <b>{inv.folio}</b> por <b>{money(inv.amount)}</b> vence el <b>{inv.due}</b>.
          </div>
          {d.promo && <div style={{marginTop: 10, borderRadius: 10, background: '#e9f7ef', color: '#1e6b3f', fontSize: 13.5, fontWeight: 600, padding: '8px 10px'}}>{d.promo}</div>}
          <div style={{marginTop: 16, height: 48, borderRadius: 12, background: colors.accent, color: '#fff', fontSize: 16.5, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Pagar pedido</div>
          <div style={{marginTop: 10, fontSize: 12, color: '#8e8e93', textAlign: 'center'}}>Tarjeta · Transferencia · Tienda de conveniencia</div>
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
};

export const emailInvoice = (d: EmailData): PhoneScene => ({
  id: 'correo',
  duration: EMAIL_LEN,
  enter: 'up',
  Component: () => <EmailScreen d={d} />,
  perspective: d.perspective,
  zooms: [{a: 30, b: EMAIL_LEN - 8, x: 195, y: 430, s: 1.25}],
  marks: {open: 0},
  subtitles: [{at: 0, text: d.sub ?? 'Le llega con tu imagen, por correo…'}],
});

// ================================================================== 3. LA LIGA DE PAGO
export type PayLinkData = {
  url: string;
  cover: string;
  business: string;
  invoice: Invoice;
  /** crédito, p. ej. "Crédito 30 días" */
  terms: string;
  /** descuento por pronto pago */
  discount?: {label: string; pct: number};
  /** método que elige: 0 tarjeta, 1 transferencia, 2 tienda de conveniencia */
  pick?: number;
  clabe?: string;
  statusTime?: string;
  perspective?: Perspective;
  subtitles?: Partial<Record<'open' | 'methods' | 'transfer' | 'done', string>>;
};
export const PAY_LINK_T = {zoomA: 34, zoomB: 104, tap: 118, sheet: 128, paid: 214, end: 300};

const PayLinkScreen: React.FC<{d: PayLinkData}> = ({d}) => {
  const f = useCurrentFrame();
  const {colors} = useBrand();
  const T = PAY_LINK_T;
  const inv = d.invoice;
  const disc = d.discount ? Math.round(inv.amount * d.discount.pct) / 100 : 0;
  const total = inv.amount - disc;
  const pick = d.pick ?? 1;
  const sheet = prog(f, T.sheet, T.sheet + 12);
  const done = prog(f, T.paid, T.paid + 12);
  const methods: [string, string, string][] = [
    ['card', 'Tarjeta', 'Crédito o débito'],
    ['building', 'Transferencia', 'SPEI · se confirma sola'],
    ['store', 'Tienda de conveniencia', 'En efectivo, con tu referencia'],
  ];
  return (
    <div style={{position: 'absolute', inset: 0, background: colors.paper, color: colors.dark, overflow: 'hidden'}}>
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 170, overflow: 'hidden'}}>
        <Img src={staticFile(d.cover)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,.45), rgba(0,0,0,.15))'}} />
      </div>
      <div style={{position: 'absolute', top: 128, left: 18, display: 'flex', alignItems: 'flex-end', gap: 12}}>
        <div style={{padding: 3, borderRadius: '50%', background: colors.paper}}>
          <BrandAvatar size={72} />
        </div>
        <div style={{paddingBottom: 6}}>
          <div style={{fontSize: 18, fontWeight: 800}}>{d.business}</div>
          <div style={{fontSize: 12.5, color: colors.muted}}>Pago seguro de tu pedido</div>
        </div>
      </div>
      <div style={{position: 'absolute', top: 222, left: 16, right: 16, borderRadius: 18, background: '#fff', border: `1px solid ${colors.line}`, padding: '14px 16px'}}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 13.5, color: colors.muted}}>
          <span>
            Pedido <b style={{color: colors.dark}}>{inv.folio}</b> · {inv.customer}
          </span>
        </div>
        <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginTop: 6}}>
          <span style={{fontSize: 30, fontWeight: 800, letterSpacing: -0.5}}>{money(total)}</span>
          {disc > 0 && <span style={{fontSize: 14, color: colors.muted, textDecoration: 'line-through'}}>{money(inv.amount)}</span>}
        </div>
        <div style={{fontSize: 13, color: colors.muted, marginTop: 2}}>
          Vence {inv.due} · {d.terms}
        </div>
        {d.discount && (
          <div style={{marginTop: 10, borderRadius: 10, background: '#e9f7ef', color: '#1e6b3f', fontSize: 13.5, fontWeight: 700, padding: '8px 10px', display: 'flex', justifyContent: 'space-between'}}>
            <span>{d.discount.label}</span>
            <span>−{money(disc)}</span>
          </div>
        )}
      </div>
      {/* pagar total o abonar */}
      <div style={{position: 'absolute', top: d.discount ? 400 : 360, left: 16, right: 16, height: 40, borderRadius: 12, background: '#ececef', display: 'flex', padding: 3, boxSizing: 'border-box'}}>
        {['Pagar el total', 'Abonar una parte'].map((t, i) => (
          <div key={t} style={{flex: 1, borderRadius: 9, background: i === 0 ? '#fff' : 'transparent', boxShadow: i === 0 ? '0 1px 3px rgba(0,0,0,.12)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: i === 0 ? 700 : 500, color: i === 0 ? colors.dark : colors.muted}}>
            {t}
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', top: (d.discount ? 458 : 418), left: 18, fontSize: 15, fontWeight: 700}}>¿Cómo quieres pagar?</div>
      {methods.map(([icon, t, sub], i) => {
        const on = i === pick && f >= T.tap;
        return (
          <div key={t} style={{position: 'absolute', top: (d.discount ? 488 : 448) + i * 66, left: 16, right: 16, height: 58, borderRadius: 14, background: '#fff', border: `${on ? 2 : 1}px solid ${on ? colors.dark : colors.line}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 14px', boxSizing: 'border-box', transform: on && f < T.tap + 6 ? 'scale(.97)' : 'none'}}>
            <div style={{width: 36, height: 36, borderRadius: 10, background: colors.light, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Icono name={icon} size={20} color={colors.dark} />
            </div>
            <div style={{flex: 1}}>
              <div style={{fontSize: 15, fontWeight: 700}}>{t}</div>
              <div style={{fontSize: 12, color: colors.muted}}>{sub}</div>
            </div>
            <div style={{width: 18, height: 18, borderRadius: '50%', border: `2px solid ${on ? colors.dark : '#c9c9c9'}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{on && <div style={{width: 9, height: 9, borderRadius: '50%', background: colors.dark}} />}</div>
          </div>
        );
      })}
      {/* hoja de la transferencia */}
      {sheet > 0 && (
        <>
          <div style={{position: 'absolute', inset: 0, background: `rgba(0,0,0,${0.35 * sheet * (1 - done)})`, zIndex: 40}} />
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 380, transform: `translateY(${(1 - sheet) * 380}px)`, background: '#fff', borderRadius: '22px 22px 0 0', zIndex: 41, padding: '18px 20px', boxSizing: 'border-box'}}>
            <div style={{width: 40, height: 5, borderRadius: 3, background: '#d1d1d6', margin: '0 auto 14px'}} />
            <div style={{fontSize: 18, fontWeight: 800}}>Transfiere {money(total)}</div>
            <div style={{fontSize: 13, color: colors.muted, marginTop: 4}}>Desde la app de tu banco, a esta CLABE:</div>
            <div style={{marginTop: 12, borderRadius: 12, background: colors.light, padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
              <span style={{fontSize: 19, fontWeight: 800, letterSpacing: 1}}>{d.clabe ?? '646 180 1530 0012 3456'}</span>
              <span style={{fontSize: 13, fontWeight: 700, color: colors.accent}}>Copiar</span>
            </div>
            <div style={{fontSize: 12.5, color: colors.muted, marginTop: 8, lineHeight: 1.35}}>Es única para este pedido: el pago se confirma solo, sin mandar comprobante.</div>
            <div style={{marginTop: 18, display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: colors.muted, fontWeight: 600}}>
              <span style={{width: 16, height: 16, borderRadius: '50%', border: `2px solid ${colors.line}`, borderTopColor: colors.accent, transform: `rotate(${f * 14}deg)`}} />
              Esperando tu transferencia…
            </div>
          </div>
        </>
      )}
      {/* pago recibido */}
      {done > 0 && (
        <div style={{position: 'absolute', inset: 0, zIndex: 50, background: colors.paper, opacity: done, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 210, textAlign: 'center'}}>
          <div style={{width: 96, height: 96, borderRadius: '50%', background: '#1f8a4c', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${0.6 + 0.4 * done})`}}>
            <Icono name="check" size={54} color="#fff" stroke={3} />
          </div>
          <div style={{fontSize: 24, fontWeight: 800, marginTop: 22}}>¡Pago recibido!</div>
          <div style={{fontSize: 15, color: colors.muted, marginTop: 8, lineHeight: 1.4, padding: '0 40px'}}>
            Pedido {inv.folio} · {money(total)}
            <br />
            Tu factura te llega en cuanto se timbre.
          </div>
        </div>
      )}
      <StatusBar time={d.statusTime ?? '9:03'} dark={sheet <= 0 && done <= 0} />
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 72, background: colors.paper, borderTop: `1px solid ${colors.line}`, zIndex: 30, opacity: sheet > 0 && done <= 0 ? 0 : 1}}>
        <div style={{margin: '8px auto 0', width: SW - 32, height: 38, borderRadius: 12, background: '#fff', border: `1px solid ${colors.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, gap: 6, color: '#333'}}>
          {d.url}
        </div>
      </div>
      <HomeIndicator />
    </div>
  );
};

export const payLinkScene = (d: PayLinkData): PhoneScene => {
  const T = PAY_LINK_T;
  const s = d.subtitles ?? {};
  return {
    id: 'liga-de-pago',
    duration: T.end,
    enter: 'up',
    Component: () => <PayLinkScreen d={d} />,
    perspective: d.perspective,
    taps: [{f: T.tap, x: 195, y: (d.discount ? 488 : 448) + (d.pick ?? 1) * 66 + 29}],
    zooms: [{a: T.zoomA, b: T.zoomB, x: 195, y: 330, s: 1.35}],
    marks: {open: 0, methods: T.zoomB, transfer: T.sheet, paid: T.paid},
    subtitles: [
      {at: 0, text: s.open ?? 'Ve su pedido, su monto y su fecha límite…'},
      {at: T.zoomB, text: s.methods ?? '…y paga con tarjeta, transferencia o en tienda.'},
      {at: T.sheet + 10, text: s.transfer ?? 'La transferencia se confirma sola.'},
      {at: T.paid, text: s.done ?? 'Listo: pagado, sin mandar comprobante.'},
    ],
  };
};

// ================================================================== 4. REGLAS DE COBRANZA (panel en tablet)
export type RulesData = {
  storeName: string;
  clock?: string;
  kicker?: string;
  title?: string;
  accent?: string;
  perspective?: Perspective;
  subtitles?: [string, string];
};
export const RULES_T = {first: 24, step: 26, more: 150, end: 270};
export const B2B_NAV: [string, string][] = [
  ['receipt', 'Pedidos'],
  ['card', 'Cobranza'],
  ['users', 'Clientes'],
  ['chart', 'Reportes'],
];

const Toggle: React.FC<{on: number}> = ({on}) => (
  <div style={{width: 40, height: 24, borderRadius: 12, background: on > 0.5 ? AE.success : AE.lineStrong, position: 'relative', flexShrink: 0}}>
    <div style={{position: 'absolute', top: 3, left: 3 + 16 * on, width: 18, height: 18, borderRadius: '50%', background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,.2)'}} />
  </div>
);

const RulesScreen: React.FC<{d: RulesData; f: number}> = ({d, f}) => {
  const T = RULES_T;
  const rule = (i: number) => prog(f, T.first + i * T.step, T.first + i * T.step + 10);
  const on = (i: number) => prog(f, T.first + i * T.step + 10, T.first + i * T.step + 16);
  const cards: {icon: string; title: string; desc: string; body: React.ReactNode}[] = [
    {
      icon: 'calendar',
      title: 'Crédito y vencimientos',
      desc: 'La liga muestra la fecha límite.',
      body: (
        <div style={{display: 'flex', gap: 6}}>
          {['Contado', '15 días', '30 días', '45 días'].map((t) => (
            <span key={t} style={{padding: '4px 9px', borderRadius: 999, fontSize: 11.5, fontWeight: 700, whiteSpace: 'nowrap', background: t === '30 días' ? AE.ink : AE.sunken, color: t === '30 días' ? '#fff' : AE.inkBody}}>
              {t}
            </span>
          ))}
        </div>
      ),
    },
    {
      icon: 'chart',
      title: 'Pagos parciales',
      desc: 'Tu cliente abona y el saldo queda pendiente.',
      body: (
        <div>
          <div style={{height: 8, borderRadius: 4, background: AE.sunken, overflow: 'hidden'}}>
            <div style={{width: `${54 * on(1)}%`, height: '100%', background: AE.blue}} />
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: AE.inkSubtle, marginTop: 4}}>
            <span>Abonado $10,000</span>
            <span>Saldo $8,450</span>
          </div>
        </div>
      ),
    },
    {
      icon: 'bell',
      title: 'Recordatorios programados',
      desc: 'Por correo y WhatsApp, sin que nadie los mande.',
      body: (
        <div style={{display: 'flex', gap: 6}}>
          {['3 días antes', 'El día', '5 días después'].map((t) => (
            <span key={t} style={{padding: '4px 8px', borderRadius: 999, fontSize: 11, fontWeight: 700, whiteSpace: 'nowrap', background: AE.violetTint, color: AE.violetText}}>
              {t}
            </span>
          ))}
        </div>
      ),
    },
    {
      icon: 'tag',
      title: 'Descuento por pronto pago',
      desc: 'Se aplica solo en la liga.',
      body: <div style={{fontSize: 13, fontWeight: 700, color: AE.success}}>2% si paga en los primeros 10 días</div>,
    },
  ];
  return (
    <div style={{position: 'absolute', inset: 0, background: AE.page, color: AE.ink, fontFamily: FIGTREE, overflow: 'hidden'}}>
      <TopBar store={d.storeName} section="Cobranza" clock={d.clock ?? '9:00'} />
      <SideNav on="Cobranza" items={B2B_NAV} />
      <div style={{position: 'absolute', top: 58, left: 132, right: 0, bottom: 0, padding: '14px 18px'}}>
        <div style={{fontSize: 20, fontWeight: 800, letterSpacing: -0.4}}>Reglas de cobranza</div>
        <div style={{fontSize: 12.5, color: AE.inkSubtle, marginTop: 2}}>Se aplican solas a cada cobro que llega de tu ERP.</div>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 12}}>
          {cards.map((c, i) => (
            <div key={c.title} style={{height: 150, borderRadius: 14, background: '#fff', border: `1px solid ${on(i) > 0.5 ? AE.ink : AE.line}`, padding: '12px 14px', boxSizing: 'border-box', opacity: 0.35 + 0.65 * rule(i), display: 'flex', flexDirection: 'column', gap: 8}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                <div style={{width: 32, height: 32, borderRadius: 9, background: [AE.blueTint, AE.violetTint, AE.pinkTint, AE.successTint][i], display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <Icono name={c.icon} size={18} color={[AE.blueText, AE.violetText, AE.pinkText, AE.success][i]} />
                </div>
                <div style={{flex: 1, fontSize: 14.5, fontWeight: 800, lineHeight: 1.15}}>{c.title}</div>
                <Toggle on={on(i)} />
              </div>
              <div style={{fontSize: 12, color: AE.inkMuted}}>{c.desc}</div>
              <div style={{marginTop: 'auto', opacity: on(i)}}>{c.body}</div>
            </div>
          ))}
        </div>
        <div style={{marginTop: 12, height: 44, borderRadius: 12, border: `1.5px dashed ${AE.lineStrong}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, fontSize: 14, fontWeight: 700, color: AE.inkBody, opacity: prog(f, T.more, T.more + 12)}}>
          + Las reglas que ya maneja tu negocio
        </div>
      </div>
    </div>
  );
};

export const rulesTablet = (d: RulesData): PhoneScene => ({
  id: 'reglas',
  duration: RULES_T.end,
  enter: 'fade',
  Component: () => null,
  Overlay: () => (
    <>
      <TabletFrame duration={RULES_T.end} screen={(f) => <RulesScreen d={d} f={f} />} />
      <Capa len={RULES_T.end}>
        <IpadHead kicker={d.kicker ?? 'TU PANEL · REGLAS'} title={d.title ?? 'Nos adecuamos'} accent={d.accent ?? 'a las reglas de tu negocio'} />
      </Capa>
    </>
  ),
  perspective: d.perspective,
  marks: {open: 0, more: RULES_T.more},
  subtitles: [
    {at: 0, text: d.subtitles?.[0] ?? 'Crédito, abonos, recordatorios, pronto pago…'},
    {at: RULES_T.more, text: d.subtitles?.[1] ?? '…y las reglas que ya maneja tu negocio.'},
  ],
});
