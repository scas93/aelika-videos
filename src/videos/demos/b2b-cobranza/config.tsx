import {Perspective, VideoConfig} from '../../../core/types';
import {B2B_NAV, emailInvoice, erpSyncScene, Invoice, payLinkScene, rulesTablet} from '../../../scenes/cobranza';
import {beforeAfterScene, chapterScene, painScene, solutionScene, tabletPayments} from '../../../scenes/negocio';
import {whatsappChat} from '../../../scenes/whatsapp';

/**
 * COBRANZA B2B GENÉRICA · demo con ESTRUCTURA DE BENEFICIOS (misma fórmula que `super-generico`), le habla a la empresa que cobra.
 *   dolor de hoy (perseguir pagos, comprobantes, conciliar y capturar) → la solución en una frase → 3 beneficios → antes vs. con Aelika.
 *   1 · Cobras más rápido: nos conectamos a su ERP (Odoo, SAP, CONTPAQi…) → cada factura sale con su liga de pago con la imagen
 *       del negocio, por correo o WhatsApp → el cliente paga con tarjeta, transferencia u OXXO.
 *   2 · Se adapta a tus reglas: crédito y vencimientos, pagos parciales, recordatorios programados, descuento por pronto pago.
 *   3 · Cero captura: cada pago regresa al ERP, ya conciliado.
 * Marca ficticia "Distribuidora Altamira" (mayorista); el cliente que paga es "Restaurante El Patio". Sin precio de Aelika.
 */
const A = (f: string) => `b2b-cobranza/${f}`;

const CLIENTE: Perspective = {label: 'TU CLIENTE', sub: 'el negocio que te compra', icon: 'person'};
const EMPRESA: Perspective = {label: 'TU EMPRESA', sub: 'en tu panel de Aelika', icon: 'store'};

const NOMBRE = 'Distribuidora Altamira';
const URL = 'pagar.aelika.com/altamira';

const FACTURA: Invoice = {folio: 'A-1042', customer: 'Restaurante El Patio', amount: 18450, due: '15 dic'};
const FACTURAS: Invoice[] = [
  FACTURA,
  {folio: 'A-1043', customer: 'Café Central', amount: 6280, due: '18 dic'},
  {folio: 'A-1044', customer: 'Hotel Real del Valle', amount: 32900, due: '20 dic'},
];

export const b2bCobranza: VideoConfig = {
  id: 'B2bCobranza',
  intro: {len: 140},

  brand: {
    name: NOMBRE,
    logo: A('logo.png'),
    colors: {
      dark: '#102a43',
      dark2: '#183a5a',
      dark3: '#243b53',
      accent: '#e8590c',
      accentLight: '#ffd8a8',
      accentDark: '#b8460a',
      light: '#eef2f6',
      paper: '#f7f9fb',
      line: '#dde3ea',
      muted: '#6b7785',
    },
    displayFont: 'Inter, sans-serif',
    canvas: 'light',
  },

  scenes: [
    // 0 — El dolor de hoy: perseguir pagos
    painScene({
      kicker: 'HOY, EN TU COBRANZA',
      title: 'Así se ve',
      accent: 'cobrar cada mes',
      messages: [
        {who: 'Cliente · Café Central', text: '¿Me pasa la CLABE otra vez?'},
        {who: 'Cliente · Hotel Real', text: 'Le mando el comprobante en la tarde'},
        {who: 'Llamada saliente', text: 'Restaurante El Patio · sin respuesta', call: true},
        {who: 'Cliente · El Patio', text: 'La próxima semana le pago'},
        {who: 'Cliente · Abarrotes Lupita', text: 'Pagué la mitad, ¿cuánto me queda?'},
        {who: 'Cliente · Café Central', text: '¿Ya les llegó mi transferencia?'},
        {who: 'Cliente · Hotel Real', text: '¿Me reenvía la factura?'},
      ],
      unread: 41,
      pains: [
        {icon: 'phone', title: 'Perseguir pagos', desc: 'Llamadas y correos para cobrar cada factura.'},
        {icon: 'receipt', title: 'Pedir comprobantes', desc: 'Y revisar uno por uno contra el banco.'},
        {icon: 'clock', title: 'Cartera vencida', desc: 'Días de crédito que se alargan sin aviso.'},
        {icon: 'edit', title: 'Capturar en el ERP', desc: 'Cada pago se registra a mano.'},
      ],
      subtitles: ['Mensajes, llamadas y comprobantes…', '…y todo pasa por tu equipo de cobranza.'],
    }),

    // 1 — La solución en una frase
    solutionScene({
      line1: 'Conectamos tu ERP y',
      line2: 'tu cobranza va sola',
      chips: [
        {icon: 'bolt', text: 'Cobras más rápido'},
        {icon: 'edit', text: 'A tus reglas'},
        {icon: 'check-circle', text: 'Cero captura'},
      ],
      len: 175,
      chipsAt: 100,
      sub: 'Y tu empresa gana en tres cosas.',
    }),

    // 2 — Beneficio 1
    chapterScene({n: 1, title: 'Cobras', accent: 'más rápido'}),

    // 3 — Tu ERP → Aelika → liga de pago por correo y WhatsApp
    erpSyncScene({invoices: FACTURAS}),

    // 4 — Cliente: le llega el correo con la imagen del negocio
    emailInvoice({
      from: NOMBRE,
      fromEmail: 'cobranza@altamira.mx',
      to: 'Restaurante El Patio',
      cover: A('portada.jpg'),
      invoice: FACTURA,
      promo: 'Paga antes del 25 nov y obtén 2% de descuento',
      perspective: CLIENTE,
      sub: 'Le llega con tu imagen, por correo…',
    }),

    // 5 — Cliente: o por WhatsApp
    whatsappChat({
      title: NOMBRE,
      statusTime: '9:02',
      time: '9:02',
      notice: true,
      perspective: CLIENTE,
      script: [
        {
          from: 'bot',
          text: `Hola, *Restaurante El Patio*. Tu factura *A-1042* por *$18,450.00* vence el *15 dic*. Págala aquí con tarjeta, transferencia u OXXO.`,
          card: {image: A('portada.jpg'), footer: URL, button: 'Pagar factura'},
          tap: true,
          zoom: true,
          typing: 10,
          sub: '…o por WhatsApp, lo que mejor te acomode.',
        },
      ],
    }),

    // 6 — Cliente: la liga de pago
    payLinkScene({
      url: URL,
      cover: A('portada.jpg'),
      business: NOMBRE,
      invoice: FACTURA,
      terms: 'Crédito 30 días',
      discount: {label: 'Pronto pago · 2%', pct: 2},
      pick: 1,
      perspective: CLIENTE,
    }),

    // 7 — Beneficio 2
    chapterScene({n: 2, title: 'Se adapta a', accent: 'tus reglas'}),

    // 8 — Empresa: reglas de cobranza
    rulesTablet({storeName: NOMBRE, perspective: EMPRESA}),

    // 9 — Beneficio 3
    chapterScene({n: 3, title: 'Cero', accent: 'captura'}),

    // 10 — Empresa: el pago regresa al ERP, ya conciliado
    tabletPayments({
      storeName: NOMBRE,
      clock: '9:04',
      perspective: EMPRESA,
      kicker: 'TU PANEL · COBRANZA',
      title: 'Cada pago',
      accent: 'regresa a tu ERP',
      labels: {
        order: 'Factura',
        paid: 'Facturas pagadas',
        paidPill: 'En tu ERP',
        newPill: 'Conciliado',
        kpi3: ['Capturados a mano', '0'],
        nav: B2B_NAV,
        section: 'Cobranza',
        toast: (o) => `Pago de ${o} registrado en tu ERP · ya conciliado`,
      },
      collected: 248630,
      paidCount: 23,
      incoming: {time: '9:03', order: 'A-1042', customer: 'El Patio', method: 'Transferencia', amount: 18081},
      rows: [
        {time: '8:51', order: 'A-1038', customer: 'Café Central', method: 'Tarjeta', amount: 6280},
        {time: '8:30', order: 'A-1035', customer: 'Hotel Real', method: 'Transferencia', amount: 32900},
        {time: '8:12', order: 'A-1031', customer: 'Abarrotes Lupita', method: 'OXXO', amount: 4150},
        {time: '7:58', order: 'A-1029', customer: 'Taquería Don Beto', method: 'Transferencia', amount: 9870},
        {time: '7:40', order: 'A-1027', customer: 'Fonda La Güera', method: 'Tarjeta', amount: 5320},
      ],
      subtitles: {open: 'Cada pago queda registrado en tu ERP…', arrive: '…con su factura, sin capturar nada…', paid: '…y ya conciliado contra tu banco.'},
    }),

    // 11 — Antes vs. con Aelika
    beforeAfterScene({
      kicker: 'TU COBRANZA',
      rows: [
        {before: 'Llamar y mandar correos para cobrar', after: 'La liga le llega sola, con tu imagen'},
        {before: 'Pedir y revisar comprobantes', after: 'Paga con tarjeta, transferencia u OXXO'},
        {before: 'Capturar cada pago en el ERP', after: 'Regresa solo a tu ERP'},
        {before: 'Reglas en una hoja de Excel', after: 'Recordatorios y descuentos automáticos'},
      ],
    }),
  ],

  // Chill House · Sunset Groove (TurtleBeats, Pixabay). No va en el repo: public/musica/sunset-groove.mp3
  music: {src: 'musica/sunset-groove.mp3', volume: 0.14, startAt: 0.25},

  // Voz en off: Eric (ElevenLabs). Guion en ./narracion.json; se regenera con
  //   NODE_USE_ENV_PROXY=1 node scripts/narrate.mjs src/videos/demos/b2b-cobranza/narracion.json public/narracion/b2b-cobranza [--only 2,4]
  // Escenas: 0 dolor · 1 solución · 2 cap. 1 · 3 ERP · 4 correo · 5 WhatsApp · 6 liga · 7 cap. 2 · 8 reglas · 9 cap. 3 · 10 pagos · 11 antes/después
  narration: {
    clips: [
      {src: 'narracion/b2b-cobranza/01.mp3', anchor: 'intro', offset: 0.3},
      {src: 'narracion/b2b-cobranza/02.mp3', anchor: {scene: 0, mark: 'chats'}, offset: 0.6},
      {src: 'narracion/b2b-cobranza/03.mp3', anchor: {scene: 1, mark: 'open'}, offset: 0.2},
      {src: 'narracion/b2b-cobranza/04.mp3', anchor: {scene: 2, mark: 'open'}, offset: 0.1},
      {src: 'narracion/b2b-cobranza/05.mp3', anchor: {scene: 4, mark: 'open'}, offset: 0.3},
      {src: 'narracion/b2b-cobranza/06.mp3', anchor: {scene: 6, mark: 'open'}, offset: 0.3},
      {src: 'narracion/b2b-cobranza/07.mp3', anchor: {scene: 7, mark: 'open'}, offset: 0.1},
      {src: 'narracion/b2b-cobranza/08.mp3', anchor: {scene: 9, mark: 'open'}, offset: 0.1},
      {src: 'narracion/b2b-cobranza/09.mp3', anchor: {scene: 11, mark: 'rows'}, offset: 0.2},
      {src: 'narracion/b2b-cobranza/10.mp3', anchor: 'outro', offset: 0.4},
    ],
  },

  cover: {useOutro: true},

  outro: {
    tagline: ['Tu cobranza en automático,', 'conectada a tu ERP.'],
    cta: 'Agendemos 15 minutos',
  },
};
