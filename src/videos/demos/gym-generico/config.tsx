import {Perspective, VideoConfig} from '../../../core/types';
import {classFullPanel} from '../../../scenes/class-panel';
import {beforeAfterScene, chapterScene, painScene, solutionScene, tabletCampaign, tabletPayments} from '../../../scenes/negocio';
import {classesStorefront} from '../../../scenes/storefront/classes';
import {conGloboSinApp} from '../../../scenes/storefront/shell';
import {trimScene, withSubs} from '../../../scenes/trim';
import {whatsappChat} from '../../../scenes/whatsapp';

/**
 * GIMNASIO GENÉRICO · demo con ESTRUCTURA DE BENEFICIOS (misma fórmula que `super-generico`, le habla al dueño).
 *   dolor de hoy (WhatsApp y teléfono para apartar lugares) → la solución en una frase → 3 beneficios con su prueba
 *   → antes vs. con Aelika → llamada.
 *   1 · Tu equipo deja de apartar lugares: WhatsApp (Hola → Reservar clase / Preguntas frecuentes) → el cliente reserva
 *       solo en la página (RECORTADA, con globo "Sin descargar aplicaciones") → en el panel, "¡Clase llena!".
 *   2 · Cobras por adelantado: panel de pagos (paquetes y mensualidades; transferencia que se confirma sola).
 *   3 · Llenas tus clases: campaña a quienes no vienen hace 15 días → al socio le llega y vuelve a reservar.
 * Del lado del gimnasio no hay WhatsApp: todo pasa en el panel de Aelika (aprendizaje de Fuerza Gym).
 * Sin precio de Aelika. Marca ficticia "Fuerza Gym" (logo y fotos de la demo fuerza-gym); la voz no dice el nombre.
 */
const A = (f: string) => `gym-generico/${f}`;

const CLIENTE: Perspective = {label: 'TU CLIENTE', sub: 'desde su celular', icon: 'person'};
const GYM: Perspective = {label: 'TU GIMNASIO', sub: 'en tu panel de Aelika', icon: 'store'};

const NOMBRE = 'Fuerza Gym';
const URL = 'reservas.fuerzagym.mx';

// Página de reservas completa (~35 s); aquí solo importa probar que el cliente reserva y paga solo.
const reserva = classesStorefront({
  url: URL,
  coverPhoto: A('photo-gym.jpg'),
  classPhoto: A('photo-class.jpg'),
  title: 'FUERZA',
  subtitle: 'Gym · Fuerza, cardio y clases',
  days: [
    ['HOY', '24'],
    ['MIÉ', '25'],
    ['JUE', '26'],
    ['VIE', '27'],
    ['SÁB', '28'],
  ],
  pickDay: 1,
  today: [
    {time: '18:00', name: 'Funcional', coach: 'Diego', spots: 4},
    {time: '19:15', name: 'HIIT', coach: 'Carla', spots: 2},
    {time: '20:30', name: 'Yoga', coach: 'Sofía', spots: 6},
  ],
  classes: [
    {time: '06:00', name: 'Funcional', coach: 'Diego', spots: 3, tags: ['Funcional']},
    {time: '07:15', name: 'Spinning', coach: 'Carla', spots: 1, tags: ['Spinning']},
    {time: '08:30', name: 'HIIT', coach: 'Mauricio', spots: 5, tags: ['HIIT']},
    {time: '18:00', name: 'Box', coach: 'Diego', spots: 6},
    {time: '19:15', name: 'Spinning', coach: 'Mauricio', spots: 4, tags: ['Spinning']},
  ],
  filters: ['Todas', 'Funcional', 'Spinning', 'HIIT', 'Diego'],
  pickFilter: 2,
  pickClass: 1,
  detail: {
    duration: '1 h 15 min',
    level: 'Todos los niveles',
    focus: 'Cardio',
    description: 'Ritmo, música y resistencia sobre la bici: 75 minutos de cardio para salir con todo.',
    dayLong: 'Mié 25 nov',
    coachRole: 'Coach',
  },
  customer: {name: 'Andrea López', phone: '33 1987 6543', code: '4827'},
  codeFrom: NOMBRE,
  statusTime: '10:14',
  pay: {
    options: [
      {title: 'Usar mi paquete', sub: 'No tienes un paquete activo', disabled: true},
      {title: 'Clase suelta', sub: 'Solo esta clase', price: '$150'},
      {title: 'Paquete 10 clases', sub: '$120 por clase · vigencia 60 días', price: '$1,200', badge: 'MÁS POPULAR'},
      {title: 'Mensualidad ilimitada', sub: 'Todas las clases que quieras por 30 días', price: '$1,490'},
    ],
    pick: 2,
    remainingAfter: 'Te quedan 9 clases en tu paquete',
  },
});
const reservaCorta = conGloboSinApp(
  withSubs(
    trimScene(
      reserva,
      [
        [0, 95], // portada de la página (globo "sin descargar aplicaciones") y toque en Reservar
        [282, 372], // filtra Spinning y abre la clase
        [455, 482], // toca "Reservar"
        [690, 870], // paga su paquete con Apple Pay
        [900, 965], // lugar apartado
      ],
      {id: 'reserva-recorte'},
    ),
    [
      {at: 0, text: 'Se abre al instante, sin descargar aplicaciones.'},
      {at: 95, text: 'Ve los lugares disponibles y aparta el suyo solo.'},
      {at: 212, text: 'Paga su paquete en línea.'},
      {at: 392, text: 'Nadie de tu equipo anota nada.'},
    ],
  ),
  8,
  72,
);

export const gymGenerico: VideoConfig = {
  id: 'GymGenerico',
  intro: {len: 140},

  brand: {
    name: NOMBRE,
    logo: A('logo.png'),
    colors: {
      dark: '#121417',
      dark2: '#1b1e22',
      dark3: '#262a30',
      accent: '#7cb518',
      accentLight: '#dff7a8',
      accentDark: '#4d7a06',
      light: '#f2f3ee',
      paper: '#f7f8f4',
      line: '#e3e5de',
      muted: '#7d8278',
    },
    displayFont: 'Inter, sans-serif',
    canvas: 'light',
  },

  scenes: [
    // 0 — El dolor de hoy: WhatsApp y teléfono para apartar lugares
    painScene({
      kicker: 'HOY, EN TU GIMNASIO',
      title: 'Así te llegan',
      accent: 'las reservas',
      messages: [
        {who: 'Cliente · 33 1847 2290', text: '¿Hay lugar en Spinning de las 7?'},
        {who: 'Cliente · 33 2210 7741', text: 'Apártame en HIIT mañana porfa'},
        {who: 'Llamada entrante', text: '33 3615 0098 · Cliente', call: true},
        {who: 'Cliente · 33 1902 5532', text: 'Ya le transferí la mensualidad 🧾'},
        {who: 'Cliente · 33 2788 0121', text: 'Hoy no llego, ¿me liberan el lugar?'},
        {who: 'Cliente · 33 1450 6677', text: '¿Cuánto cuesta el paquete de 10?'},
        {who: 'Cliente · 33 3091 2284', text: '¿A qué hora abren el sábado?'},
      ],
      unread: 38,
      pains: [
        {icon: 'calendar', title: 'Apartar lugares a mano', desc: 'Cada mensaje es alguien de recepción pegado al teléfono.'},
        {icon: 'chat', title: 'Contestar lo mismo', desc: 'Horarios, precios y ubicación, una y otra vez.'},
        {icon: 'edit', title: 'Lista en libreta', desc: 'Clases sobrevendidas o con lugares vacíos.'},
        {icon: 'receipt', title: 'Perseguir mensualidades', desc: 'Revisar transferencias y quién ya pagó.'},
      ],
      subtitles: ['Mensajes y llamadas a todas horas…', '…y todo pasa por tu recepción.'],
    }),

    // 1 — La solución en una frase
    solutionScene({
      line1: 'Tu WhatsApp se convierte en',
      line2: 'tu recepción en línea',
      chips: [
        {icon: 'clock', text: 'Ahorras tiempo'},
        {icon: 'card', text: 'Cobras por adelantado'},
        {icon: 'users', text: 'Llenas tus clases'},
      ],
      len: 185,
      chipsAt: 100,
      sub: 'Y tu gimnasio gana en tres cosas.',
    }),

    // 2 — Beneficio 1
    chapterScene({n: 1, title: 'Tu equipo deja de', accent: 'apartar lugares'}),

    // 3 — Cliente: WhatsApp → Reservar clase → la página de reservas
    whatsappChat({
      title: NOMBRE,
      statusTime: '10:13',
      time: '10:13',
      notice: true,
      perspective: CLIENTE,
      script: [
        {from: 'user', text: 'Hola', sub: 'Tu cliente te escribe por WhatsApp…'},
        {
          from: 'bot',
          text: `¡Hola! 💪 Bienvenido a *${NOMBRE}*. ¿En qué te ayudo?`,
          buttons: ['Reservar clase', 'Preguntas frecuentes'],
          tapButton: 0,
          typing: 12,
          sub: '…tu asistente le contesta al instante…',
        },
        {
          from: 'bot',
          text: 'Aparta tu lugar aquí: elige tu clase, tu horario y tu coach.',
          card: {image: A('photo-gym.jpg'), footer: URL, button: 'Reservar mi clase'},
          tap: true,
          zoom: true,
          typing: 10,
          sub: '…y le manda tus horarios.',
        },
      ],
    }),

    // 4 — Cliente: reserva y paga solo (recortado)
    reservaCorta,

    // 5 — Gimnasio, en el panel: "¡Clase llena!" → quién va y con qué paquete
    classFullPanel({
      business: NOMBRE,
      cls: {name: 'Spinning', date: 'Mié 25 nov', time: '7:15 – 8:30 a. m.', duration: '1 h 15 min', coach: 'Carla', room: 'Sala de bicis', capacity: 8},
      attendees: [
        {name: 'Andrea López', plan: 'Paquete 10', isNew: true},
        {name: 'Mariana Ruiz', plan: 'Mensualidad'},
        {name: 'Luis García', plan: 'Paquete 10'},
        {name: 'Paola Méndez', plan: 'Clase suelta'},
        {name: 'Jorge Salas', plan: 'Mensualidad'},
        {name: 'Fernanda Ortiz', plan: 'Paquete 10'},
        {name: 'Ricardo Peña', plan: 'Mensualidad'},
        {name: 'Valeria Soto', plan: 'Clase suelta'},
      ],
      waitlist: 2,
      today: [
        ['18:00', 'Funcional', 'Diego', 4, 8],
        ['19:15', 'HIIT', 'Carla', 6, 8],
      ],
      statusTime: '10:16',
      perspective: GYM,
      subtitles: {home: 'Y del lado de tu gimnasio…', notif: '…te avisa cuando una clase se llena…', detail: '…con quién va y con qué paquete.'},
    }),

    // 6 — Beneficio 2
    chapterScene({n: 2, title: 'Cobras', accent: 'por adelantado'}),

    // 7 — Gimnasio: panel de pagos (paquetes y mensualidades)
    tabletPayments({
      storeName: NOMBRE,
      clock: '13:20',
      perspective: GYM,
      kicker: 'TU PANEL · PAGOS',
      title: 'Nadie entra',
      accent: 'sin haber pagado',
      labels: {order: 'Concepto', paid: 'Pagos de hoy', toast: (o) => `Transferencia de ${o} recibida · sin comprobante`},
      collected: 14860,
      paidCount: 18,
      incoming: {time: '13:19', order: 'Mensual', customer: 'Luis G.', method: 'Transferencia', amount: 1490},
      rows: [
        {time: '13:12', order: 'Paq. 10', customer: 'Fernanda O.', method: 'Tarjeta', amount: 1200},
        {time: '13:04', order: 'Mensual', customer: 'Jorge S.', method: 'Apple Pay', amount: 1490},
        {time: '12:55', order: 'Clase', customer: 'Paola M.', method: 'Apple Pay', amount: 150},
        {time: '12:41', order: 'Mensual', customer: 'Mariana R.', method: 'Transferencia', amount: 1490},
        {time: '10:15', order: 'Paq. 10', customer: 'Andrea L.', method: 'Apple Pay', amount: 1200},
      ],
      subtitles: {open: 'Cada lugar se aparta pagado: paquete o mensualidad.', arrive: 'Las transferencias se confirman solas…', paid: '…sin revisar comprobantes.'},
    }),

    // 8 — Beneficio 3
    chapterScene({n: 3, title: 'Llenas', accent: 'tus clases'}),

    // 9 — Gimnasio: campaña por WhatsApp a quienes dejaron de venir
    tabletCampaign({
      storeName: NOMBRE,
      clock: '11:05',
      perspective: {...GYM, sub: 'desde tu panel'},
      kicker: 'TU PANEL · CAMPAÑAS',
      title: 'Les escribes',
      accent: 'y se quedan contigo',
      audiences: [
        {name: 'Todos tus socios', count: 642},
        {name: 'No vienen hace 15 días', count: 87},
        {name: 'Clase de prueba sin paquete', count: 46},
      ],
      pick: 2,
      template: {
        image: A('photo-class.jpg'),
        text: '💪 *¿Te gustó tu clase de prueba?*\nEsta semana tu primer paquete de 10 clases tiene *10% de descuento*.',
        buttons: ['Comprar mi paquete', 'Ver horarios'],
      },
      results: {orders: 12, sales: 12960},
      resultLabels: ['paquetes', 'en ventas'],
      subtitles: {open: 'Les escribes a quienes tomaron su clase de prueba…', send: '…y les llega tu oferta por WhatsApp.', results: 'Y ves cuántos compraron su paquete.'},
    }),

    // 10 — Cliente: le llega el mensaje y vuelve a reservar
    whatsappChat({
      title: NOMBRE,
      statusTime: '11:06',
      time: '11:06',
      perspective: CLIENTE,
      history: [{from: 'bot', text: '¡Gracias por venir a tu clase de prueba, Paola! Te esperamos pronto 💪', time: 'ayer'}],
      script: [
        {
          from: 'bot',
          text: '💪 *¿Te gustó tu clase de prueba?*\nEsta semana tu primer paquete de 10 clases tiene *10% de descuento*.',
          card: {image: A('photo-class.jpg'), footer: URL, button: 'Comprar mi paquete'},
          tap: true,
          zoom: true,
          typing: 10,
          sub: 'Le llega tu oferta… y compra su paquete.',
        },
      ],
    }),

    // 11 — Antes vs. con Aelika
    beforeAfterScene({
      kicker: 'TU GIMNASIO',
      rows: [
        {before: 'Recepción aparta cada lugar a mano', after: 'Tu cliente reserva solo'},
        {before: 'Lista en libreta', after: 'Cupo al día en tu panel'},
        {before: 'Perseguir mensualidades', after: 'Paga al reservar'},
        {before: 'Clases de prueba que no regresan', after: 'Les escribes y compran su paquete'},
      ],
    }),
  ],

  // Chill House · Sunset Groove (TurtleBeats, Pixabay). No va en el repo: public/musica/sunset-groove.mp3
  music: {src: 'musica/sunset-groove.mp3', volume: 0.14, startAt: 0.25},

  // Voz en off: Eric (ElevenLabs). Guion en ./narracion.json; se regenera con
  //   NODE_USE_ENV_PROXY=1 node scripts/narrate.mjs src/videos/demos/gym-generico/narracion.json public/narracion/gym-generico [--only 2,4]
  // Escenas: 0 dolor · 1 solución · 2 cap. 1 · 3 WhatsApp · 4 reserva · 5 panel · 6 cap. 2 · 7 pagos · 8 cap. 3 · 9 campaña · 10 mensaje · 11 antes/después
  narration: {
    clips: [
      {src: 'narracion/gym-generico/01.mp3', anchor: 'intro', offset: 0.3},
      {src: 'narracion/gym-generico/02.mp3', anchor: {scene: 0, mark: 'chats'}, offset: 0.6},
      {src: 'narracion/gym-generico/03.mp3', anchor: {scene: 1, mark: 'open'}, offset: 0.2},
      {src: 'narracion/gym-generico/04.mp3', anchor: {scene: 2, mark: 'open'}, offset: 0.1},
      {src: 'narracion/gym-generico/05.mp3', anchor: {scene: 4, mark: 'cover'}, offset: 0.2},
      {src: 'narracion/gym-generico/06.mp3', anchor: {scene: 4, mark: 'pay'}, offset: 0.2},
      {src: 'narracion/gym-generico/07.mp3', anchor: 5, offset: 0.2},
      {src: 'narracion/gym-generico/08.mp3', anchor: {scene: 6, mark: 'open'}, offset: 0.1},
      {src: 'narracion/gym-generico/09.mp3', anchor: {scene: 8, mark: 'open'}, offset: 0.1},
      {src: 'narracion/gym-generico/10.mp3', anchor: {scene: 10, mark: 'turn0'}, offset: 0.8},
      {src: 'narracion/gym-generico/11.mp3', anchor: {scene: 11, mark: 'rows'}, offset: 0.2},
      {src: 'narracion/gym-generico/12.mp3', anchor: 'outro', offset: 0.4},
    ],
  },

  cover: {useOutro: true},

  outro: {
    tagline: ['Tu gimnasio en línea,', 'sin apartar lugares a mano.'],
    cta: 'Agendemos 15 minutos',
  },
};
