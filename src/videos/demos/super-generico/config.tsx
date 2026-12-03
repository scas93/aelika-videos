import {Perspective, VideoConfig} from '../../../core/types';
import {beforeAfterScene, chapterScene, painScene, solutionScene, tabletCampaign, tabletPayments} from '../../../scenes/negocio';
import {OrdersData, ORDERS_T, ordersHome, ordersStorefront} from '../../../scenes/storefront/orders';
import {tabletOrders} from '../../../scenes/tablet-orders';
import {trimScene, withSubs} from '../../../scenes/trim';
import {whatsappChat} from '../../../scenes/whatsapp';

/**
 * SÚPER GENÉRICO · demo con ESTRUCTURA DE BENEFICIOS (le habla al dueño, no a su cliente).
 *   dolor de hoy (WhatsApp y teléfono) → la solución en una frase → 3 beneficios para el negocio, cada uno con su
 *   prueba en pantalla → antes vs. con Aelika → llamada.
 *   1 · Tu equipo deja de tomar pedidos: WhatsApp → el cliente arma su súper (storefront RECORTADO) → llega completo al iPad.
 *   2 · Cobras antes de surtir: panel de pagos (tarjeta, Apple Pay, transferencia que se confirma sola).
 *   3 · Vendes más: campaña por WhatsApp desde el panel → al cliente le llega la oferta y vuelve a pedir.
 * Sin precio (se deja para la llamada). Marca ficticia "Súper La Esquina"; la voz no dice el nombre del negocio.
 * Fotos de producto y portada generadas con Gemini; logo hecho a mano (public/super-generico/CREDITOS.md).
 */
const A = (f: string) => `super-generico/${f}`;

const CLIENTE: Perspective = {label: 'TU CLIENTE', sub: 'desde su celular', icon: 'person'};
const NEGOCIO: Perspective = {label: 'TU SÚPER', sub: 'en el iPad del mostrador', icon: 'store'};

const NOMBRE = 'Súper La Esquina';
const URL = 'pide.aelika.com/super-la-esquina';

const items = [
  {aisle: 'Frutas y verduras', name: 'Aguacate Hass', detail: 'Por kilo', price: 69, photo: A('aguacate.jpg'), qty: 1},
  {aisle: 'Frutas y verduras', name: 'Jitomate saladet', detail: 'Por kilo', price: 32, photo: A('jitomate.jpg'), qty: 2},
  {aisle: 'Frutas y verduras', name: 'Plátano', detail: 'Por kilo', price: 26, photo: A('platano.jpg')},
  {aisle: 'Carnicería', name: 'Bistec de res', detail: 'Por kilo', price: 239, photo: A('bistec.jpg'), qty: 1},
  {aisle: 'Carnicería', name: 'Pechuga de pollo', detail: 'Por kilo', price: 159, photo: A('pechuga.jpg'), qty: 1},
  {aisle: 'Lácteos y huevo', name: 'Leche entera', detail: '1 litro', price: 29, photo: A('leche.jpg'), qty: 3},
  {aisle: 'Lácteos y huevo', name: 'Huevo blanco', detail: '18 piezas', price: 68, photo: A('huevo.jpg')},
  {aisle: 'Panadería', name: 'Pan de caja', detail: 'Grande', price: 52, photo: A('pan.jpg')},
];
const pedidas = items.filter((i) => i.qty).map((i) => ({qty: i.qty!, name: i.name, price: i.price, photo: i.photo}));

// El storefront completo dura ~34 s; aquí solo importa probar que el cliente lo hace solo: menú → envío → pago → listo.
const T = ORDERS_T;
const tiendaData: OrdersData = {
  url: URL,
  coverPhoto: A('portada.jpg'),
  title: NOMBRE,
  subtitle: 'Súper a domicilio · Abierto hasta las 22:00',
  items,
  customer: 'Laura',
  cartNote: '8 productos de tu súper 🛒',
  delivery: {address: 'Av. Patria 1891, Zapopan', uberPrice: 39, uberEta: '25–35 min', arrival: '1:35 p. m.'},
  pickup: {address: 'Av. Guadalupe 2140', ready: '30 min'},
  orderNumber: '#2148',
  from: NOMBRE,
  statusTime: '12:40',
  // inicio con pasillos de súper en cuadrícula (pedido del usuario, como el diseño de la página)
  home: {
    aisles: [
      {name: 'Carnicería', icon: 'meat'},
      {name: 'Salchichonería', icon: 'sausage'},
      {name: 'Lácteos y huevo', icon: 'milk'},
      {name: 'Frutas y verduras', icon: 'apple'},
      {name: 'Panadería', icon: 'bread'},
      {name: 'Abarrotes', icon: 'jar'},
      {name: 'Botanas y dulces', icon: 'snack'},
      {name: 'Bebidas', icon: 'bottle'},
      {name: 'Limpieza y hogar', icon: 'spray'},
    ],
    pick: 3,
    promo: {title: 'Ofertas de la semana', sub: '12 productos con precio especial'},
    search: 'Busca aguacate, leche, pan…',
  },
};
const tienda = trimScene(
  {...ordersStorefront(tiendaData), enter: 'left'},
  [
    [30, 285], // menú: agrega productos y toca el carrito
    [488, 640], // a domicilio: cotización del envío
    [715, 830], // Apple Pay
    [860, 890], // confirmado
  ],
  {id: 'tienda-recorte'},
);
// subtítulos dichos desde el lado del negocio (frames de la escena ya recortada)
const tiendaSubs = withSubs(tienda, [
  {at: 0, text: 'Elige su pasillo y arma su súper solo.'},
  {at: 150, text: 'Nadie de tu equipo anota nada.'},
  {at: 255, text: 'El envío se cotiza al momento.'},
  {at: 405, text: 'Y paga en línea, antes de que surtas.'},
]);

export const superGenerico: VideoConfig = {
  id: 'SuperGenerico',
  intro: {len: 140},

  brand: {
    name: NOMBRE,
    logo: A('logo.png'),
    colors: {
      dark: '#143322',
      dark2: '#1b4029',
      dark3: '#245234',
      accent: '#1f7a3e',
      accentLight: '#8fd0a1',
      accentDark: '#145a2c',
      light: '#f2f1e6',
      paper: '#f9f8f1',
      line: '#e3e1d3',
      muted: '#7a8578',
    },
    displayFont: 'Inter, sans-serif',
    canvas: 'light',
  },

  scenes: [
    // 0 — El dolor de hoy: WhatsApp y teléfono saturados
    painScene({
      kicker: 'HOY, EN TU SÚPER',
      messages: [
        {who: 'Cliente · 33 1847 2290', text: '¿Tienen pechuga? Me manda 2 kilos'},
        {who: 'Cliente · 33 2210 7741', text: 'Hola, ¿ya salió mi pedido?'},
        {who: 'Llamada entrante', text: '33 3615 0098 · Cliente', call: true},
        {who: 'Cliente · 33 1902 5532', text: 'Le mandé el comprobante 🧾'},
        {who: 'Cliente · 33 2788 0121', text: 'Agréguele una leche y un pan porfa'},
        {who: 'Cliente · 33 1450 6677', text: '¿A cómo el aguacate?'},
        {who: 'Cliente · 33 3091 2284', text: 'Me llegó jitomate en vez de tomate verde'},
      ],
      unread: 47,
      pains: [
        {icon: 'clock', title: 'Contestar uno por uno', desc: 'Cada mensaje es alguien de tu equipo pegado al teléfono.'},
        {icon: 'edit', title: 'Anotar a mano', desc: 'Y equivocarse de producto o de cantidad.'},
        {icon: 'box', title: 'Confirmar qué hay', desc: 'Ir al pasillo, regresar y volver a escribir.'},
        {icon: 'receipt', title: 'Perseguir pagos', desc: 'Revisar comprobantes contra el banco.'},
      ],
      subtitles: ['Mensajes y llamadas a todas horas…', '…y todo pasa por alguien de tu equipo.'],
    }),

    // 1 — La solución en una frase
    solutionScene({
      line1: 'Tu WhatsApp se convierte en',
      line2: 'tu súper en línea',
      chips: [
        {icon: 'clock', text: 'Ahorras tiempo'},
        {icon: 'card', text: 'Cobras seguro'},
        {icon: 'trending', text: 'Vendes más'},
      ],
      len: 185,
      chipsAt: 100,
      sub: 'Y tu negocio gana en tres cosas.',
    }),

    // 2 — Beneficio 1
    chapterScene({n: 1, title: 'Tu equipo deja de', accent: 'tomar pedidos'}),

    // 3 — Cliente: WhatsApp → el asistente manda la tienda
    whatsappChat({
      title: NOMBRE,
      statusTime: '12:39',
      time: '12:39',
      notice: true,
      perspective: CLIENTE,
      script: [
        {from: 'user', text: 'Hola', sub: 'Tu cliente te escribe por WhatsApp…'},
        {
          from: 'bot',
          text: `¡Hola! 👋 Bienvenido a *${NOMBRE}*. ¿En qué te ayudo?`,
          buttons: ['Hacer pedido', 'Preguntas frecuentes'],
          tapButton: 0,
          typing: 12,
          sub: '…tu asistente le contesta al instante…',
        },
        {
          from: 'bot',
          text: 'Arma tu súper aquí y te lo llevamos a casa.',
          card: {image: A('portada.jpg'), footer: URL, button: 'Hacer mi súper'},
          tap: true,
          zoom: true,
          typing: 10,
          sub: '…y le manda tu tienda.',
        },
      ],
    }),

    // 4 — Cliente: se abre la tienda (sin descargar aplicaciones) y elige pasillo
    ordersHome(tiendaData),

    // 5 — Cliente: arma su súper, envío y pago (recortado)
    tiendaSubs,

    // 6 — Negocio: el pedido llega completo y pagado al iPad
    trimScene(
      tabletOrders({
        storeName: NOMBRE,
        clock: '12:41',
        idleIcon: 'cart',
        perspective: NEGOCIO,
        queue: [
          {number: '#2147', customer: 'Jorge M.', items: 11, time: '12:31', status: 'prep'},
          {number: '#2146', customer: 'Ana P.', items: 6, time: '12:24', status: 'prep'},
          {number: '#2145', customer: 'Rosa L.', items: 14, time: '12:10', status: 'ready'},
        ],
        order: {number: '#2148', customer: 'Laura R.', time: '12:41', delivery: 'A domicilio · Av. Patria 1891', readyLabel: 'Llega', ready: '1:35 p. m.', lines: pedidas, payment: 'Apple Pay'},
        subtitles: {open: 'Y del lado de tu súper…', arrive: '…el pedido llega completo…', detail: '…y pagado, listo para surtir.'},
      }),
      [[16, 200]],
    ),

    // 7 — Beneficio 2
    chapterScene({n: 2, title: 'Cobras antes', accent: 'de surtir'}),

    // 8 — Negocio: panel de pagos
    tabletPayments({
      storeName: NOMBRE,
      clock: '13:20',
      perspective: NEGOCIO,
      collected: 18420,
      paidCount: 32,
      incoming: {time: '13:19', order: '#2163', customer: 'Marco T.', method: 'Transferencia', amount: 742},
      rows: [
        {time: '13:12', order: '#2162', customer: 'Lucía V.', method: 'Apple Pay', amount: 518},
        {time: '13:04', order: '#2161', customer: 'Pedro S.', method: 'Tarjeta', amount: 1236},
        {time: '12:55', order: '#2160', customer: 'Carmen R.', method: 'Transferencia', amount: 389},
        {time: '12:41', order: '#2148', customer: 'Laura R.', method: 'Apple Pay', amount: 609},
        {time: '12:31', order: '#2147', customer: 'Jorge M.', method: 'Tarjeta', amount: 954},
      ],
      subtitles: {open: 'Cada pedido llega pagado: tarjeta o Apple Pay.', arrive: 'Las transferencias se confirman solas…', paid: '…sin revisar comprobantes.'},
    }),

    // 9 — Beneficio 3
    chapterScene({n: 3, title: 'Vendes', accent: 'más'}),

    // 10 — Negocio: campaña por WhatsApp
    tabletCampaign({
      storeName: NOMBRE,
      clock: '11:05',
      perspective: {...NEGOCIO, sub: 'desde tu panel'},
      audiences: [
        {name: 'Todos tus clientes', count: 1284},
        {name: 'No compran hace 15 días', count: 214},
        {name: 'Compraron carnes este mes', count: 131},
      ],
      pick: 1,
      template: {
        image: A('portada.jpg'),
        text: '🛒 *Ofertas de la semana*\nAguacate $49/kg · Pechuga $139/kg · Leche 3×$75\n¿Te armamos tu súper de siempre?',
        buttons: ['Repetir mi pedido', 'Ver ofertas'],
      },
      results: {orders: 29, sales: 16940},
      subtitles: {open: 'Eliges a quién escribirle…', send: '…y les llega tu oferta por WhatsApp.', results: 'Y ves cuánto vendió cada campaña.'},
    }),

    // 11 — Cliente: le llega la oferta y vuelve a pedir
    whatsappChat({
      title: NOMBRE,
      statusTime: '11:06',
      time: '11:06',
      perspective: CLIENTE,
      history: [{from: 'bot', text: '¡Gracias por tu compra, Laura! Tu pedido #2148 fue entregado ✅', time: '1:36 p. m.'}],
      script: [
        {
          from: 'bot',
          text: '🛒 *Ofertas de la semana*\nAguacate $49/kg · Pechuga $139/kg · Leche 3×$75\n¿Te armamos tu súper de siempre?',
          card: {image: A('portada.jpg'), footer: URL, button: 'Repetir mi pedido'},
          tap: true,
          zoom: true,
          typing: 10,
          sub: 'Tu cliente recibe la oferta… y vuelve a pedir.',
        },
      ],
    }),

    // 12 — Antes vs. con Aelika
    beforeAfterScene({
      kicker: 'TU SÚPER',
      rows: [
        {before: 'Tu equipo contesta y anota cada pedido', after: 'El cliente arma su pedido solo'},
        {before: 'Pedidos con errores', after: 'Llega completo al iPad'},
        {before: 'Perseguir comprobantes', after: 'Llega pagado'},
        {before: 'Esperar a que regresen', after: 'Les escribes y vuelven'},
      ],
    }),
  ],

  // Chill House · Sunset Groove (TurtleBeats, Pixabay). No va en el repo: public/musica/sunset-groove.mp3
  music: {src: 'musica/sunset-groove.mp3', volume: 0.14, startAt: 0.25},

  // Voz en off: Eric (ElevenLabs). Guion en ./narracion.json; se regenera con
  //   NODE_USE_ENV_PROXY=1 node scripts/narrate.mjs src/videos/demos/super-generico/narracion.json public/narracion/super-generico [--only 2,4]
  // Escenas: 0 dolor · 1 solución · 2 cap. 1 · 3 WhatsApp · 4 inicio (pasillos) · 5 tienda · 6 iPad · 7 cap. 2 · 8 pagos · 9 cap. 3 · 10 campaña · 11 oferta · 12 antes/después
  narration: {
    clips: [
      {src: 'narracion/super-generico/01.mp3', anchor: 'intro', offset: 0.3},
      {src: 'narracion/super-generico/02.mp3', anchor: {scene: 0, mark: 'chats'}, offset: 0.6},
      {src: 'narracion/super-generico/03.mp3', anchor: {scene: 1, mark: 'open'}, offset: 0.2},
      {src: 'narracion/super-generico/04.mp3', anchor: {scene: 2, mark: 'open'}, offset: 0.1},
      {src: 'narracion/super-generico/05.mp3', anchor: {scene: 4, mark: 'open'}, offset: 0.2},
      {src: 'narracion/super-generico/06.mp3', anchor: {scene: 5, mark: 'quote'}, offset: -2.6},
      {src: 'narracion/super-generico/07.mp3', anchor: 6, offset: 0.1},
      {src: 'narracion/super-generico/08.mp3', anchor: {scene: 7, mark: 'open'}, offset: 0.1},
      {src: 'narracion/super-generico/09.mp3', anchor: {scene: 9, mark: 'open'}, offset: 0.1},
      {src: 'narracion/super-generico/10.mp3', anchor: {scene: 11, mark: 'turn0'}, offset: 0.8},
      {src: 'narracion/super-generico/11.mp3', anchor: {scene: 12, mark: 'rows'}, offset: 0.2},
      {src: 'narracion/super-generico/12.mp3', anchor: 'outro', offset: 0.4},
    ],
  },

  cover: {useOutro: true},

  outro: {
    tagline: ['Tu súper en línea,', 'sin tomar pedidos.'],
    cta: 'Agendemos 15 minutos',
  },
};
