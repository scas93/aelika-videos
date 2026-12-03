import {Perspective, VideoConfig} from '../../../core/types';
import {B2B_NAV, emailInvoice, erpSyncScene, Invoice, payLinkScene, rulesTablet} from '../../../scenes/cobranza';
import {beforeAfterScene, chapterScene, painScene, solutionScene, tabletPayments} from '../../../scenes/negocio';

/**
 * COBRANZA B2B GENÉRICA · demo con ESTRUCTURA DE BENEFICIOS (misma fórmula que `super-generico`), le habla a la empresa que cobra.
 *   dolor de hoy (perseguir pagos, comprobantes, conciliar y capturar) → la solución en una frase → 3 beneficios → antes vs. con Aelika.
 *   1 · Cobras más rápido: nos conectamos a su ERP (Odoo, SAP, CONTPAQi…) → cada pedido por cobrar sale con su liga de pago con la
 *       imagen del negocio, por correo o WhatsApp (solo es el canal) → el cliente paga con tarjeta, transferencia o en tienda de conveniencia.
 *   2 · Se adapta a tus reglas: crédito y vencimientos, pagos parciales, recordatorios programados, descuento por pronto pago.
 *   3 · Cero captura: le regresamos la info de cada pago al ERP, ya conciliado, y el ERP timbra la factura (la factura NO la hacemos).
 * El dolor es que la empresa persigue a sus clientes (correos, llamadas); el pronto pago solo se menciona en las reglas.
 * Marca ficticia "Distribuidora Altamira" (mayorista); el cliente que paga es "Restaurante El Patio". Sin precio de Aelika.
 */
const A = (f: string) => `b2b-cobranza/${f}`;

const CLIENTE: Perspective = {label: 'TU CLIENTE', sub: 'el negocio que te compra', icon: 'person'};
const EMPRESA: Perspective = {label: 'TU EMPRESA', sub: 'en tu panel de Aelika', icon: 'store'};

const NOMBRE = 'Distribuidora Altamira';
const URL = 'pagar.aelika.com/altamira';

const FACTURA: Invoice = {folio: 'P-1042', customer: 'Restaurante El Patio', amount: 18450, due: '15 dic'};
const FACTURAS: Invoice[] = [
  FACTURA,
  {folio: 'P-1043', customer: 'Café Central', amount: 6280, due: '18 dic'},
  {folio: 'P-1044', customer: 'Hotel Real del Valle', amount: 32900, due: '20 dic'},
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
      inbox: {label: 'Por cobrar esta semana', icon: 'receipt'},
      messages: [
        {who: 'Tú → Café Central', text: 'Buen día, le recuerdo su pago pendiente', via: 'mail'},
        {who: 'Llamando a Restaurante El Patio', text: 'Sin respuesta · 3er intento', call: true},
        {who: 'Tú → Hotel Real', text: '¿Nos confirma cuándo realiza su pago?', via: 'mail'},
        {who: 'Tú → Abarrotes Lupita', text: 'Le reenvío los datos para transferir'},
        {who: 'Tú → Café Central', text: 'Segundo aviso: su pago ya venció', via: 'mail'},
        {who: 'Llamando a Hotel Real', text: 'Buzón de voz', call: true},
        {who: 'Tú → El Patio', text: '¿Me manda su comprobante, por favor?', via: 'mail'},
      ],
      unread: 38,
      pains: [
        {icon: 'phone', title: 'Perseguir clientes', desc: 'Escribir y llamar a cada uno para cobrar.'},
        {icon: 'receipt', title: 'Pedir comprobantes', desc: 'Y revisar uno por uno contra el banco.'},
        {icon: 'clock', title: 'Cartera vencida', desc: 'Días de crédito que se alargan sin aviso.'},
        {icon: 'edit', title: 'Capturar en el ERP', desc: 'Cada pago se registra a mano.'},
      ],
      subtitles: ['Tu equipo escribiéndole y llamándole a cada cliente…', '…para poder cobrar.'],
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
      perspective: CLIENTE,
      sub: 'Le llega con tu imagen, por correo o WhatsApp.',
    }),

    // 5 — Cliente: la liga de pago
    payLinkScene({
      url: URL,
      cover: A('portada.jpg'),
      business: NOMBRE,
      invoice: FACTURA,
      terms: 'Crédito 30 días',
      pick: 1,
      perspective: CLIENTE,
    }),

    // 6 — Beneficio 2
    chapterScene({n: 2, title: 'Se adapta a', accent: 'tus reglas'}),

    // 7 — Empresa: reglas de cobranza
    rulesTablet({storeName: NOMBRE, perspective: EMPRESA}),

    // 8 — Beneficio 3
    chapterScene({n: 3, title: 'Cero', accent: 'captura'}),

    // 9 — Empresa: el pago regresa al ERP, ya conciliado
    tabletPayments({
      storeName: NOMBRE,
      clock: '9:04',
      perspective: EMPRESA,
      kicker: 'TU PANEL · COBRANZA',
      title: 'Cada pago',
      accent: 'regresa a tu ERP',
      labels: {
        order: 'Pedido',
        paid: 'Pedidos cobrados',
        paidPill: 'Factura timbrada',
        newPill: 'Enviado a tu ERP',
        kpi3: ['Capturados a mano', '0'],
        nav: B2B_NAV,
        section: 'Cobranza',
        toast: (o) => `Pago del pedido ${o} enviado a tu ERP · factura timbrada`,
      },
      collected: 248630,
      paidCount: 23,
      incoming: {time: '9:03', order: 'P-1042', customer: 'El Patio', method: 'Transferencia', amount: 18450},
      rows: [
        {time: '8:51', order: 'P-1038', customer: 'Café Central', method: 'Tarjeta', amount: 6280},
        {time: '8:30', order: 'P-1035', customer: 'Hotel Real', method: 'Transferencia', amount: 32900},
        {time: '8:12', order: 'P-1031', customer: 'Abarrotes Lupita', method: 'Tienda', amount: 4150},
        {time: '7:58', order: 'P-1029', customer: 'Taquería Don Beto', method: 'Transferencia', amount: 9870},
        {time: '7:40', order: 'P-1027', customer: 'Fonda La Güera', method: 'Tarjeta', amount: 5320},
      ],
      subtitles: {open: 'Te regresamos cada pago a tu ERP…', arrive: '…ya conciliado, sin capturar nada…', paid: '…y tu ERP timbra la factura.'},
    }),

    // 10 — Antes vs. con Aelika
    beforeAfterScene({
      kicker: 'TU COBRANZA',
      rows: [
        {before: 'Escribirle y llamarle a cada cliente', after: 'La liga le llega sola, con tu imagen'},
        {before: 'Pedir y revisar comprobantes', after: 'Paga con tarjeta, transferencia o en tienda'},
        {before: 'Capturar cada pago en el ERP', after: 'Tu ERP lo recibe y timbra la factura'},
        {before: 'Recordatorios a mano', after: 'Recordatorios con tus reglas, solos'},
      ],
    }),
  ],

  // Chill House · Sunset Groove (TurtleBeats, Pixabay). No va en el repo: public/musica/sunset-groove.mp3
  music: {src: 'musica/sunset-groove.mp3', volume: 0.14, startAt: 0.25},

  // Voz en off: Eric (ElevenLabs). Guion en ./narracion.json; se regenera con
  //   NODE_USE_ENV_PROXY=1 node scripts/narrate.mjs src/videos/demos/b2b-cobranza/narracion.json public/narracion/b2b-cobranza [--only 2,4]
  // Escenas: 0 dolor · 1 solución · 2 cap. 1 · 3 ERP · 4 correo · 5 liga · 6 cap. 2 · 7 reglas · 8 cap. 3 · 9 pagos · 10 antes/después
  narration: {
    clips: [
      {src: 'narracion/b2b-cobranza/01.mp3', anchor: 'intro', offset: 0.3},
      {src: 'narracion/b2b-cobranza/02.mp3', anchor: {scene: 0, mark: 'chats'}, offset: 0.6},
      {src: 'narracion/b2b-cobranza/03.mp3', anchor: {scene: 1, mark: 'open'}, offset: 0.2},
      {src: 'narracion/b2b-cobranza/04.mp3', anchor: {scene: 2, mark: 'open'}, offset: 0.1},
      {src: 'narracion/b2b-cobranza/05.mp3', anchor: {scene: 4, mark: 'open'}, offset: 0.3},
      {src: 'narracion/b2b-cobranza/06.mp3', anchor: {scene: 5, mark: 'open'}, offset: 0.3},
      {src: 'narracion/b2b-cobranza/07.mp3', anchor: {scene: 6, mark: 'open'}, offset: 0.1},
      {src: 'narracion/b2b-cobranza/08.mp3', anchor: {scene: 8, mark: 'open'}, offset: 0.1},
      {src: 'narracion/b2b-cobranza/09.mp3', anchor: {scene: 10, mark: 'rows'}, offset: 0.2},
      {src: 'narracion/b2b-cobranza/10.mp3', anchor: 'outro', offset: 0.4},
    ],
  },

  cover: {useOutro: true},

  outro: {
    tagline: ['Tu cobranza en automático,', 'conectada a tu ERP.'],
    cta: 'Agendemos 15 minutos',
  },
};
