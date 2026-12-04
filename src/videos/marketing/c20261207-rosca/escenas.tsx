import {Brand} from '../../../core/brand';
import {pickupStorefront} from '../../../scenes/storefront/pickup';
import {pickupPay} from '../../../scenes/storefront/pickup-pay';
import {whatsappChat} from '../../../scenes/whatsapp';

/**
 * Campaña c20261207-pedidos-de-rosca-de-reyes: escenas de la app que comparten las 7 piezas.
 * Negocio de ejemplo FICTICIO: "Panadería La Espiga" (fotos de producto de Gemini, logo hecho en el repo).
 * Flujo `encargos`: WhatsApp contesta solo con el menú → el cliente encarga sus roscas para el 6 de enero
 * (solicitud sin cobro) → el negocio confirma → el cliente paga con tarjeta → pedido confirmado.
 * Assets compartidos en public/marketing/c20261207-rosca/.
 */
export const C = (f: string) => `marketing/c20261207-rosca/${f}`;

export const laEspiga: Brand = {
  name: 'Panadería La Espiga',
  logo: C('logo.png'),
  colors: {
    dark: '#1c1714',
    dark2: '#27201b',
    dark3: '#332a23',
    accent: '#8a4b22',
    accentLight: '#d69a62',
    accentDark: '#6a3815',
    light: '#f5efe6',
    paper: '#f8f5f0',
    line: '#e7e0d6',
    muted: '#8a8075',
  },
  displayFont: 'Inter, sans-serif',
  canvas: 'light',
};

const URL = 'pide.aelika.com/laespiga';
const DIRECCION = 'Av. Hidalgo 214, Centro';

/** WhatsApp: el cliente pregunta por roscas para el 6, el asistente contesta solo con el menú y le manda el enlace. */
export const chatRosca = whatsappChat({
  title: 'Panadería La Espiga',
  statusTime: '19:42',
  time: '19:42',
  notice: true,
  script: [
    {from: 'user', text: 'Hola, ¿todavía toman pedidos de rosca para el 6?', pause: 8},
    {
      from: 'bot',
      text: '¡Hola! 👑 Bienvenido a *Panadería La Espiga*. ¿Qué quieres hacer?',
      menu: {items: ['Encargar roscas', 'Ver mis pedidos', 'Horarios y ubicación']},
      typing: 14,
      pause: 54,
      tapMenu: 0,
    },
    {
      from: 'bot',
      text: '*¡Claro!* 🥐\nElige tus roscas y para qué día y hora las quieres. Te confirmamos por aquí.',
      card: {image: C('rosca-grande.png'), footer: URL, button: 'Hacer mi encargo'},
      tap: true,
      typing: 12,
    },
  ],
  hold: 16,
});

/** Storefront: arma el encargo (roscas y chocolate), pone su nombre, elige el miércoles 6 de enero a las 9:00 y lo envía. */
export const encargoRosca = pickupStorefront({
  url: URL,
  title: 'La Espiga',
  categories: ['Roscas de Reyes', 'Chocolate', 'Pan dulce', 'Para empresas'],
  items: [
    {name: 'Rosca de Reyes grande (20 personas)', price: 620, photo: C('rosca-grande.png'), badge: '👑 Temporada', qty: 4, short: 'roscas grandes'},
    {name: 'Rosca rellena de nata', price: 480, photo: C('rosca-rellena.png'), qty: 2, short: 'roscas de nata'},
    {name: 'Mini roscas (charola de 3)', price: 150, photo: C('rosca-mini.png')},
    {name: 'Rosca familiar en caja', price: 390, photo: C('caja-rosca.png')},
    {name: 'Chocolate caliente 1 L', price: 120, photo: C('chocolate.png'), qty: 3, short: 'chocolates'},
    {name: 'Conchas', price: 18, photo: C('conchas.png')},
    {name: 'Rosca de nuez', price: 540, photo: C('rosca-rellena.png')},
    {name: 'Pan dulce surtido (12)', price: 210, photo: C('conchas.png')},
  ],
  customer: {name: 'Laura Méndez', phone: '55 2481 3376'},
  phonePrefilled: true,
  pickup: {address: DIRECCION},
  days: [
    ['Lun', '4'],
    ['Mar', '5'],
    ['Mié', '6'],
    ['Jue', '7'],
    ['Vie', '8'],
  ],
  pickDay: 2,
  month: 'ene',
  dayLong: 'Miércoles 6 ene',
  slots: [['7:00', true], ['7:30', true], ['8:00'], ['8:30'], ['9:00'], ['9:30'], ['10:00'], ['10:30'], ['11:00']],
  pickSlot: 4,
  scheduleNote: 'Encarga con anticipación. La Espiga te confirma la hora por WhatsApp.',
  orderNumber: '#241',
  from: 'La Espiga',
  payNote: '💳 No se cobra nada todavía: La Espiga confirma y te manda por WhatsApp el enlace para pagar.',
  sendLabel: 'Enviar encargo',
  sentTitle: '¡Encargo enviado!',
  sentPill: 'Encargo #241 · Por confirmar',
  sentNote: 'La Espiga confirma tu encargo para el miércoles 6 a las 9:00 y te manda por WhatsApp el enlace de pago.',
  sentBanner: 'Recibimos tu encargo #241 👑 Te confirmamos por aquí.',
  statusTime: '19:43',
});

export const ITEMS_ENCARGO = [
  {qty: 4, name: 'Rosca de Reyes grande', price: 620},
  {qty: 2, name: 'Rosca rellena de nata', price: 480},
  {qty: 3, name: 'Chocolate caliente 1 L', price: 120},
];

/** El negocio ya confirmó: el cliente abre el enlace, paga con tarjeta y su encargo queda confirmado. */
export const pagoRosca = pickupPay({
  url: URL,
  title: 'La Espiga',
  orderNumber: '#241',
  items: ITEMS_ENCARGO,
  address: DIRECCION,
  agreed: 'Mié 6 ene · 9:00 a. m.',
  card: {number: '4242 4242 4242 4242', exp: '08/28', cvc: '123'},
  doneNote: 'Te esperamos el miércoles 6 de enero a las 9:00 a. m. en Av. Hidalgo 214.',
  banner: 'Encargo #241 confirmado ✅ Te esperamos el mié 6 a las 9:00 a. m.',
  statusTime: '19:58',
});
