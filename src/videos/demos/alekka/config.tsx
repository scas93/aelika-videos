import {Perspective, VideoConfig} from '../../../core/types';
import {entryPoints} from '../../../scenes/entry-points';
import {pickupStorefront} from '../../../scenes/storefront/pickup';
import {tabletOrders} from '../../../scenes/tablet-orders';
import {thermalPrinter} from '../../../scenes/thermal-printer';
import {whatsappChat} from '../../../scenes/whatsapp';

/**
 * Alekka Artisan Bakery · pedido para recoger hoy u otro día (personalizada, base Maké).
 * Cliente: llega desde Instagram (post o perfil), Facebook o un QR → WhatsApp → menú en línea →
 * checkout por pasos (datos → recogida: HOY u otro día, con hora → pago en tienda, tarjeta o Apple Pay) → confirmado.
 * Alekka: aviso en el teléfono del encargado → tablet con la app de Aelika → comanda en impresora térmica.
 * Productos y precios: menú de Alekka (imágenes que mandó el usuario). Fotos: sesión de fotos de Alekka (Drive del usuario).
 */
const A = (f: string) => `alekka/${f}`;

const NEGOCIO = '#20362d';
const CLIENTE: Perspective = {label: 'TU CLIENTE', sub: 'desde su celular', icon: 'person'};
const ENCARGADO: Perspective = {label: 'ALEKKA', sub: 'tu encargado, en su teléfono', icon: 'store', color: '#0b8cf3'};
const IPAD: Perspective = {label: 'ALEKKA', sub: 'en la tablet del mostrador', icon: 'store', color: '#0b8cf3'};
const IMPRESORA: Perspective = {label: 'ALEKKA', sub: 'en la impresora de la cocina', icon: 'store', color: '#0b8cf3'};

const URL = 'pide.aelika.com/alekka';
// TODO(usuario): dirección real de la sucursal e Instagram de Alekka (no se encontraron en la web)
const DIRECCION = 'Alekka Artisan Bakery';
const HANDLE = 'alekka.bakery';
const PASA = 'hoy a las 12:00 p. m.';
const AUTO = 'Mensaje automático de Aelika';
const CON_VOZ = true;
// Brownie Dubai (bestseller) va primero; los productos de las filas 1–2 se agregan antes del scroll y la Red Velvet después.
const items = [
  {name: 'Caja 10 Brownies Dubai', price: 310, photo: A('caja-brownies-dubai.jpg'), qty: 1, badge: '⭐ Bestseller'},
  {name: 'Brownie Dubai', price: 40, photo: A('brownie-dubai.jpg')},
  {name: 'Galleta Pistache grande', price: 80, photo: A('galleta-pistache.jpg'), qty: 1},
  {name: 'Blondie de Lotus', price: 38, photo: A('blondie-lotus.jpg')},
  {name: 'Red Velvet rellena grande', price: 74, photo: A('red-velvet-rellena.jpg'), qty: 1},
  {name: 'Brownie de chocolate', price: 32, photo: A('brownie-chocolate.jpg')},
  {name: 'Galleta Nutella grande', price: 75, photo: A('galleta-nutella.jpg')},
  {name: 'Galleta Lotus grande', price: 79, photo: A('galleta-lotus.jpg')},
];
const pedidas = items.filter((i) => i.qty).map((i) => ({qty: i.qty!, name: i.name, price: i.price, photo: i.photo}));
const total = pedidas.reduce((a, i) => a + i.qty * i.price, 0); // $464
const CLIENTA = {name: 'Daniela Ruiz', phone: '55 2841 7390'}; // de ejemplo
const avisoNuevo = `🔔 *Nuevo pedido #2318* de Daniela R.\nPasa a recogerlo *${PASA}*\n💳 Pagado con Apple Pay: $${total}.00`;

export const alekka: VideoConfig = {
  id: 'Alekka',

  brand: {
    name: 'Alekka',
    logo: A('logo.png'),
    colors: {
      dark: NEGOCIO,
      dark2: '#2b4a3c',
      dark3: '#3a5e4d',
      accent: '#5f8a72',
      accentLight: '#dfe8dc',
      accentDark: '#20362d',
      light: '#f7f1e3',
      paper: '#fbf8ee',
      line: '#e6e0cf',
      muted: '#7c8077',
    },
    displayFont: 'Inter, sans-serif',
    canvas: 'light',
  },

  intro: {len: 236},

  scenes: [
    // ESCENA 0 — Llegan desde donde sea: post de Instagram, perfil, Facebook o QR → WhatsApp
    entryPoints({
      channels: ['igpost', 'instagram', 'facebook', 'qr'],
      name: 'Alekka Artisan Bakery',
      handle: HANDLE,
      category: 'Panadería artesanal',
      postImage: A('portada.jpg'),
      postCaption: 'Tus brownies favoritos, listos cuando pases por ellos 🐻',
      time: '10:12',
      dateLabel: 'jueves, 3 de diciembre',
      copy: {qrTitle: 'Escanea para pedir', qrWhere: 'en el mostrador', labels: {qr: 'QR EN TU MOSTRADOR', instagram: 'TU PERFIL'}},
      subtitles: ['Tus clientes llegan de donde sea…', '…y todo empieza en tu WhatsApp.'],
    }),

    // ESCENA 1 — Cliente: menú del bot → Hacer un pedido → menú en línea
    whatsappChat({
      title: 'Alekka Artisan Bakery',
      statusTime: '10:13',
      time: '10:13',
      notice: true,
      perspective: CLIENTE,
      script: [
        {from: 'user', text: 'hola! quiero unos brownies', sub: 'Te escriben por WhatsApp…'},
        {
          from: 'bot',
          text: '¡Hola! Bienvenido a *Alekka Artisan Bakery* 🐻 Elige una opción para continuar:',
          menu: {items: ['Hacer un pedido', 'Ubicación', 'Horarios', 'Facturación'], note: 'Si prefieres atención personalizada, escribe la palabra "asesor" y con gusto te atenderemos.'},
          sub: 'Tu asistente les responde al instante.',
          pause: 60,
          tapMenu: 0,
        },
        {
          from: 'bot',
          text: '*¡Con gusto!* 🍫\nArma tu pedido y elige si pasas hoy mismo u otro día, y a qué hora.',
          card: {image: A('portada.jpg'), footer: URL, button: 'Hacer mi pedido'},
          tap: true,
          zoom: true,
          typing: 18,
          pause: 20,
          sub: 'Y los lleva a tu menú en línea.',
        },
      ],
    }),

    // ESCENA 2 — Cliente: productos → datos → recogida (HOY u otro día + hora) → pago → confirmado
    pickupStorefront({
      url: URL,
      title: 'Alekka Artisan Bakery',
      categories: ['Brownies', 'Galletas', 'Pasteles', 'Panqués', 'Café'],
      items,
      orderNumber: '#2318',
      from: 'Alekka Artisan Bakery',
      statusTime: '10:14',
      now: {
        ready: '',
        address: DIRECCION,
        steps: {
          customer: CLIENTA,
          month: 'DICIEMBRE',
          firstLabel: 'HOY',
          days: [['JUE', '3'], ['VIE', '4'], ['SÁB', '5'], ['DOM', '6'], ['LUN', '7']],
          pickDay: 0,
          slots: ['9:00 a. m.', '10:00 a. m.', '11:00 a. m.', '12:00 p. m.', '1:00 p. m.', '2:00 p. m.', '3:00 p. m.', '4:00 p. m.', '5:00 p. m.'],
          slotsOff: [0, 1, 2],
          pickSlot: 3,
          pickupLabel: 'Hoy, jue 3 de dic · 12:00 p. m.',
        },
        readyAt: PASA,
        banner: `Pedido #2318 confirmado ✅ Pasa por él ${PASA}. ¡Te esperamos! 🐻`,
      },
      subtitles: {
        menu: 'Arman su pedido en tu menú en línea.',
        cart: 'Revisan lo que van a llevar.',
        data: 'Dejan su nombre y su WhatsApp.',
        pickup: 'Eligen si pasan hoy u otro día, y a qué hora.',
        pay: 'Pagan en tienda, con tarjeta o con Apple Pay.',
        applePay: 'Con Apple Pay, en un toque.',
        done: 'Y les llega la confirmación por WhatsApp.',
      },
    }),

    // ESCENA 3 — Alekka: aviso en el teléfono del encargado
    whatsappChat({
      title: 'Alekka Chatbot',
      statusTime: '10:15',
      time: '10:15',
      perspective: ENCARGADO,
      enter: 'left',
      script: [{from: 'bot', text: avisoNuevo, footer: AUTO, cta: 'Ver pedido', cta2: 'Hablar con cliente', zoom: true, typing: 10, pause: 125, sub: 'Tu equipo recibe el pedido al instante…'}],
    }),

    // ESCENA 4 — Alekka: el mismo pedido en la tablet con la app de Aelika
    tabletOrders({
      storeName: 'Alekka Artisan Bakery',
      clock: '10:15',
      perspective: IPAD,
      queue: [
        {number: '#2317', customer: 'Mariana P.', items: 3, time: '10:02', status: 'prep'},
        {number: '#2316', customer: 'Luis R.', items: 2, time: '9:48', status: 'prep'},
        {number: '#2315', customer: 'Paola G.', items: 1, time: '9:30', status: 'ready'},
      ],
      order: {number: '#2318', customer: 'Daniela R.', time: '10:15', delivery: 'Para recoger · hoy', readyLabel: 'Pasa', ready: 'Hoy · 12:00', lines: pedidas, payment: 'Apple Pay'},
      subtitles: {open: '…en una tablet con la app de Aelika…', arrive: '…cada pedido llega con aviso…', detail: '…ya pagado y con su hora.'},
    }),

    // ESCENA 5 — Alekka: comanda impresa
    thermalPrinter({
      store: 'Alekka Artisan Bakery',
      orderNumber: '#2318',
      customer: 'Daniela R.',
      pickupAt: 'Hoy · 12:00 p. m.',
      items: [
        {qty: 1, name: 'Caja 10 Brownies Dubai'},
        {qty: 1, name: 'Galleta Pistache G'},
        {qty: 1, name: 'Red Velvet rellena G'},
      ],
      total: `$${total}.00`,
      payment: 'APPLE PAY',
      perspective: IMPRESORA,
      subtitles: {open: '…o impreso como comanda,', print: 'directo en tu cocina.'},
    }),
  ],

  addons: {
    kicker: 'Y PARA TU NEGOCIO',
    title: 'Todo lo que',
    titleAccent: 'puedes sumar',
    items: [
      {icon: '📣', title: 'Campañas de marketing', desc: 'Promociones y novedades para todos tus clientes.'},
      {icon: '📊', title: 'Reportes automáticos', desc: 'Tus ventas y pedidos, sin tener que pedirlos.'},
      {icon: '🛵', title: 'Pedidos a domicilio', desc: 'Con el envío cotizado al momento.'},
    ],
  },

  // Chill House · Sunset Groove (TurtleBeats, Pixabay). No va en el repo: public/musica/sunset-groove.mp3
  music: {src: 'musica/sunset-groove.mp3', volume: 0.14, startAt: 0.25},

  // Voz en off: Eric (ElevenLabs). Guion en ./narracion.json; se regenera con
  //   NODE_USE_ENV_PROXY=1 node scripts/narrate.mjs src/videos/demos/alekka/narracion.json public/narracion/alekka [--only 2,4]
  // Escenas: 0 entrada · 1 cliente WhatsApp · 2 cliente pide y paga · 3 aviso al encargado · 4 tablet · 5 impresora
  narration: !CON_VOZ ? undefined : {
    clips: [
      {src: 'narracion/alekka/01.mp3', anchor: 'intro', offset: 0.4},
      {src: 'narracion/alekka/02.mp3', anchor: {scene: 0, mark: 'cards'}, offset: 0.4},
      {src: 'narracion/alekka/03.mp3', anchor: {scene: 1, mark: 'turn1'}, offset: 0},
      {src: 'narracion/alekka/04.mp3', anchor: {scene: 2, mark: 'menu'}, offset: 0.8},
      {src: 'narracion/alekka/05.mp3', anchor: {scene: 2, mark: 'data'}, offset: 0.3},
      {src: 'narracion/alekka/06.mp3', anchor: {scene: 2, mark: 'pay'}, offset: 0.3},
      {src: 'narracion/alekka/07.mp3', anchor: {scene: 2, mark: 'done'}, offset: 0.3},
      {src: 'narracion/alekka/08.mp3', anchor: {scene: 3, mark: 'turn0'}, offset: 0.3},
      {src: 'narracion/alekka/09.mp3', anchor: {scene: 4, mark: 'open'}, offset: 0.3},
      {src: 'narracion/alekka/10.mp3', anchor: {scene: 5, mark: 'open'}, offset: 0.3},
      {src: 'narracion/alekka/11.mp3', anchor: 'addons', offset: 0.5},
      {src: 'narracion/alekka/12.mp3', anchor: 'outro', offset: 0.7},
    ],
  },

  cover: {useOutro: true},

  outro: {
    cta: 'Agendemos una llamada',
  },
};
