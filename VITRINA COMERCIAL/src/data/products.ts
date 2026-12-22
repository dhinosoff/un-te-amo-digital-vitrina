export type ProductCategory = 'experiencias' | 'ediciones';
export type ProductTier = 'Express' | 'Premium';

export const BRAND = {
  name: 'Una Sorpresa Digital',
  shortTagline: 'Regalos y páginas interactivas',
  whatsappDisplay: '+51 997090960',
  whatsappNumber: '51997090960',
  email: 'dhinosoff@gmail.com',
  instagram: { handle: 'Una Sorpresa Digital', url: 'https://instagram.com/' },
  facebook: { handle: 'Una Sorpresa Digital', url: 'https://facebook.com/' },
  tiktok: { handle: 'Una Sorpresa Digital', url: 'https://tiktok.com/' },
  location: 'Lima, PE',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface ProductItem {
  slug: string;
  name: string;
  cat: ProductCategory;
  pitch: string;
  tags: string[];
  delivery: string;
  format: string;
  overview: string;
  tier: ProductTier;
  includes: string[];
  img: string;
  cropY?: number;
  palette: [string, string, string];
  sampleDedication?: string;
  /** Ruta directa de la experiencia digital (se conectará con los 11 proyectos reales) */
  experienceUrl?: string;
}

export interface StripCard {
  name: string;
  tag: string;
  img: string;
  cropY?: number;
  c: [string, string, string];
  slug: string;
  /** Ruta directa opcional para navegación desde el carrusel 3D o la rueda inferior */
  experienceUrl?: string;
}

export const CATALOG_IMAGES = {
  tuDiaEspecial: '/assets/aistudio/tu-d_a-especial-_-p_gina-interactiva-personalizable_4e838fc0.jpg',
  cartaCumpleanos: '/assets/aistudio/carta-de-cumplea_os-interactiva_96e65400.jpg',
  soplarVela: '/assets/aistudio/carta-de-cumplea_os-interactiva_solplar_vela_bdef59da.jpg',
  azulVichy: '/assets/aistudio/carta-digital-azul-vichy_c5ff7c88.jpg',
  galaxiaAmor: '/assets/aistudio/Galaxia_de_Amor___P_gina_Digital_Personalizable_ae26a6ad.jpg',
  cieloNoche: '/assets/aistudio/el-cielo-de-esa-noche_04fcdbce.jpg',
  albumCdr: '/assets/aistudio/_lbum_CD-R_Digital_Personalizable_31c514e4.jpg',
  modeloCumpleanos: '/assets/aistudio/modelo-cumpleanos_9d2508a1.jpg',
  helloKittyClave: '/assets/aistudio/HELLO-KITTY-CLAVE_755b2232.jpg',
  cartaAniversario: '/assets/aistudio/carta-de-aniversario-personalizable_fc50ea40.jpg',
  cartaFloral: '/assets/aistudio/carta-floral-interactiva_c6e50cfc.jpg',
} as const;

/** Exact order of the 11 attached images for the 3D slider and spinning wheel */
export const STRIP_CARDS: StripCard[] = [
  {
    name: 'Tu Día Especial',
    tag: 'Contador',
    img: CATALOG_IMAGES.tuDiaEspecial,
    cropY: 0.5,
    c: ['#3d2734', '#c98ca0', '#1c1218'],
    slug: 'tu-dia-especial',
  },
  {
    name: 'Carta de Cumpleaños',
    tag: 'Interactiva',
    img: CATALOG_IMAGES.cartaCumpleanos,
    cropY: 0.45,
    c: ['#174a8b', '#e5edf7', '#0d2240'],
    slug: 'carta-de-cumpleanos',
  },
  {
    name: 'Soplar la Vela',
    tag: 'Cumpleaños',
    img: CATALOG_IMAGES.soplarVela,
    cropY: 0.42,
    c: ['#2b1345', '#d97fb5', '#10081c'],
    slug: 'soplar-vela',
  },
  {
    name: 'Carta Azul Vichy',
    tag: 'Amor',
    img: CATALOG_IMAGES.azulVichy,
    cropY: 0.5,
    c: ['#2b5492', '#cfe2f7', '#132a4d'],
    slug: 'carta-azul-vichy',
  },
  {
    name: 'Galaxia de Amor',
    tag: '3D',
    img: CATALOG_IMAGES.galaxiaAmor,
    cropY: 0.42,
    c: ['#1e0d2e', '#d6456b', '#08050d'],
    slug: 'galaxia-de-amor',
  },
  {
    name: 'El Cielo de Esa Noche',
    tag: 'Mapa estelar',
    img: CATALOG_IMAGES.cieloNoche,
    cropY: 0.48,
    c: ['#0c1220', '#c7b897', '#05070d'],
    slug: 'el-cielo-de-esa-noche',
  },
  {
    name: 'Álbum CD-R Digital',
    tag: 'Mixtape',
    img: CATALOG_IMAGES.albumCdr,
    cropY: 0.5,
    c: ['#111111', '#d98c42', '#000000'],
    slug: 'album-cd-r',
  },
  {
    name: 'Cumpleaños Estelar',
    tag: 'Vintage',
    img: CATALOG_IMAGES.modeloCumpleanos,
    cropY: 0.35,
    c: ['#535529', '#2b1e1b', '#202110'],
    slug: 'modelo-cumpleanos',
  },
  {
    name: 'Hello Kitty Clave',
    tag: 'Regalo',
    img: CATALOG_IMAGES.helloKittyClave,
    cropY: 0.45,
    c: ['#f7e7ec', '#3e91b0', '#2b2226'],
    slug: 'hello-kitty-clave',
  },
  {
    name: 'Carta de Aniversario',
    tag: 'Especial',
    img: CATALOG_IMAGES.cartaAniversario,
    cropY: 0.35,
    c: ['#faf5ef', '#8f1d38', '#4a1220'],
    slug: 'carta-de-aniversario',
  },
  {
    name: 'Carta Floral Interactiva',
    tag: 'Flores',
    img: CATALOG_IMAGES.cartaFloral,
    cropY: 0.4,
    c: ['#d86f78', '#f6f0e4', '#1d3247'],
    slug: 'carta-floral-interactiva',
  },
];

export const FEATURED_EXPERIENCE_SLUGS = [
  'tu-dia-especial',
  'carta-de-cumpleanos',
  'soplar-vela',
  'carta-azul-vichy',
  'modelo-cumpleanos',
  'hello-kitty-clave',
];

export const FEATURED_EDITION_SLUGS = [
  'galaxia-de-amor',
  'el-cielo-de-esa-noche',
  'album-cd-r',
  'carta-floral-interactiva',
];

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'tu-dia-especial',
    name: 'Tu Día Especial',
    cat: 'experiencias',
    pitch: 'Página interactiva con contador regresivo, carta, recuerdos, video y deseos en un solo enlace.',
    tags: ['celebración', 'cumpleaños', 'amor', 'especial'],
    delivery: 'Entrega en 12–24 h',
    format: 'Enlace privado + QR',
    overview:
      'Una experiencia completa con menú de capítulos (Contador, Regalo, Portada, Carta, Recuerdos, Video, Deseos y Final) ideal para preparar la emoción antes de la fecha señalada.',
    tier: 'Express',
    includes: ['Contador en vivo', 'Sección de recuerdos', 'Integración de video', 'Código QR de regalo'],
    img: CATALOG_IMAGES.tuDiaEspecial,
    cropY: 0.5,
    palette: ['#3d2734', '#c98ca0', '#1c1218'],
    sampleDedication: 'Hay alguien que espera este momento con todo su corazón. ¡Hoy es tu día especial!',
  },
  {
    slug: 'carta-de-cumpleanos',
    name: 'Carta de Cumpleaños',
    cat: 'experiencias',
    pitch: 'Tarjeta móvil con música, pastel, ramo floral, controles interactivos y diseño listo para personalizar.',
    tags: ['cumpleaños', 'celebración', 'amor'],
    delivery: 'Entrega en 12–24 h',
    format: 'Enlace privado + QR',
    overview:
      'Pensada para verse perfecta desde cualquier celular. Incluye botón de música, varias escenas navegables y estilo ilustrado alegre.',
    tier: 'Express',
    includes: ['Música integrada', 'Escenas navegables', 'Nombres personalizados', 'Lista para compartir'],
    img: CATALOG_IMAGES.cartaCumpleanos,
    cropY: 0.45,
    palette: ['#174a8b', '#e5edf7', '#0d2240'],
    sampleDedication: '¡Feliz cumpleaños! Que este nuevo año llegue lleno de alegrías, salud y buenos momentos.',
  },
  {
    slug: 'soplar-vela',
    name: 'Soplar la Vela',
    cat: 'experiencias',
    pitch: 'Pastel luminoso nocturno con vela encendida que se apaga tocando la pantalla o soplando al micrófono.',
    tags: ['cumpleaños', 'oscuro', 'celebración', 'especial'],
    delivery: 'Entrega en 12–24 h',
    format: 'Enlace privado + QR',
    overview:
      'Una sorpresa interactiva inolvidable: pide un deseo y sopla la llama real con el micrófono del celular para revelar el mensaje secreto.',
    tier: 'Express',
    includes: ['Vela con micrófono', 'Efecto de partículas', 'Mensaje sorpresa', 'Enlace móvil y PC'],
    img: CATALOG_IMAGES.soplarVela,
    cropY: 0.42,
    palette: ['#2b1345', '#d97fb5', '#10081c'],
    sampleDedication: 'Pide un deseo y sopla fuerte la vela para abrir tu sorpresa especial.',
  },
  {
    slug: 'carta-azul-vichy',
    name: 'Carta Digital Azul Vichy',
    cat: 'experiencias',
    pitch: 'Estilo scrapbook a cuadros azules con fotos tipo polaroid, stickers y 9 escenas dedicadas.',
    tags: ['amor', 'fotos', 'aniversario', 'editorial'],
    delivery: 'Entrega en 24 h',
    format: 'Enlace privado + QR',
    overview:
      'Recorrido de 9 escenas con estética vichy azul pastel, música de fondo y espacio para tus mejores fotografías en pareja.',
    tier: 'Express',
    includes: ['9 escenas interactivas', 'Fotos tipo polaroid', 'Música personalizada', 'Modo móvil y PC'],
    img: CATALOG_IMAGES.azulVichy,
    cropY: 0.5,
    palette: ['#2b5492', '#cfe2f7', '#132a4d'],
    sampleDedication: 'Tú eres tan especial para mí. Le das vida a todo lo que veo y a cada día juntos.',
  },
  {
    slug: 'galaxia-de-amor',
    name: 'Galaxia de Amor',
    cat: 'ediciones',
    pitch: 'Universo 3D interactivo con corazón facetado brillante y tarjetas flotantes con tus recuerdos.',
    tags: ['amor', '3d', 'oscuro', 'premium'],
    delivery: 'Entrega en 48 h',
    format: 'Experiencia 3D a medida',
    overview:
      'Una edición inmersiva donde tus fotos, dedicatorias y recuerdos orbitan alrededor de un corazón 3D luminoso bajo una lluvia de estrellas.',
    tier: 'Premium',
    includes: ['Escena 3D interactiva', 'Tarjetas flotantes', 'Frases y título propio', 'Código QR de lujo'],
    img: CATALOG_IMAGES.galaxiaAmor,
    cropY: 0.42,
    palette: ['#1e0d2e', '#d6456b', '#08050d'],
    sampleDedication: 'En medio de todo el universo, mi lugar favorito siempre eres tú.',
  },
  {
    slug: 'el-cielo-de-esa-noche',
    name: 'El Cielo de Esa Noche',
    cat: 'ediciones',
    pitch: 'Mapa estelar romántico con constelación de corazón, estrellas reales y botón para abrir tu carta.',
    tags: ['amor', 'aniversario', 'oscuro', 'premium'],
    delivery: 'Entrega en 48 h',
    format: 'Experiencia a medida',
    overview:
      'Inmortaliza la fecha que lo cambió todo con una constelación personalizada de estrellas (Aldebarán, Rigel, Sirio) que da paso a tu carta íntima.',
    tier: 'Premium',
    includes: ['Mapa estelar con fecha', 'Carta revelable', 'Estética nocturna', 'Versión imprimible QR'],
    img: CATALOG_IMAGES.cieloNoche,
    cropY: 0.48,
    palette: ['#0c1220', '#c7b897', '#05070d'],
    sampleDedication: 'Así brillaba el cielo la noche en que nuestras historias se encontraron.',
  },
  {
    slug: 'album-cd-r',
    name: 'Álbum CD-R Digital',
    cat: 'ediciones',
    pitch: 'Estuche CD-R nostálgico con disco giratorio, fotos polaroid, galería, postal y dedicatoria.',
    tags: ['cumpleaños', 'fotos', 'oscuro', 'premium'],
    delivery: 'Entrega en 48 h',
    format: 'Experiencia a medida',
    overview:
      'Un mixtape digital inspirado en los discos de colección: incluye portada editable, galería de fotos, postal dedicada y reproducción musical.',
    tier: 'Premium',
    includes: ['Disco CD-R animado', 'Galería y postal', 'Stickers personalizados', 'Enlace sin expiración'],
    img: CATALOG_IMAGES.albumCdr,
    cropY: 0.5,
    palette: ['#111111', '#d98c42', '#000000'],
    sampleDedication: 'Armé este disco digital con nuestras canciones y momentos favoritos.',
  },
  {
    slug: 'modelo-cumpleanos',
    name: 'Cumpleaños Estelar',
    cat: 'experiencias',
    pitch: 'Diseño vintage en verde oliva y estrellas con tipografía editorial para felicitar con personalidad.',
    tags: ['cumpleaños', 'editorial', 'celebración'],
    delivery: 'Entrega en 12–24 h',
    format: 'Enlace privado + QR',
    overview:
      'Una propuesta diferente y cálida con fondo oliva, estrellas gráficas y secuencia interactiva de mensajes para cumpleaños memorables.',
    tier: 'Express',
    includes: ['Estética vintage', 'Secuencia interactiva', 'Texto personalizable', 'Código QR'],
    img: CATALOG_IMAGES.modeloCumpleanos,
    cropY: 0.35,
    palette: ['#535529', '#2b1e1b', '#202110'],
    sampleDedication: 'Preparé algo especial para ti. ¡Feliz cumpleaños!',
  },
  {
    slug: 'hello-kitty-clave',
    name: 'Hello Kitty Clave',
    cat: 'experiencias',
    pitch: 'Invitación tierna en tonos pastel con pregunta interactiva y acceso protegido por clave secreta.',
    tags: ['amor', 'flores', 'especial', 'regalo'],
    delivery: 'Entrega en 12–24 h',
    format: 'Enlace privado + clave',
    overview:
      'Abre con un tierno personaje pastel que pregunta si deseas abrir tu regalo. Solo quien tenga la clave secreta accede a la dedicatoria interior.',
    tier: 'Express',
    includes: ['Acceso con clave', 'Botones interactivos', 'Diseño pastel tierno', 'Música suave'],
    img: CATALOG_IMAGES.helloKittyClave,
    cropY: 0.45,
    palette: ['#f7e7ec', '#3e91b0', '#2b2226'],
    sampleDedication: 'Hola, mi amor. ¿Te gustaría abrir tu regalo? Está hecho con todo mi corazón.',
  },
  {
    slug: 'carta-de-aniversario',
    name: 'Carta de Aniversario',
    cat: 'experiencias',
    pitch: 'Tarjeta cream y borgoña con contador de tiempo juntos, reproductor musical y detalles scrapbook.',
    tags: ['aniversario', 'amor', 'celebración'],
    delivery: 'Entrega en 24 h',
    format: 'Enlace privado + QR',
    overview:
      'Celebra un mes más o un año más juntos con contador de tiempo compartido, diseño tipo libreta con cinta adhesiva pastel y reproductor musical integrado.',
    tier: 'Express',
    includes: ['Contador de tiempo juntos', 'Reproductor musical', 'Diseño scrapbook', 'Código QR imprimible'],
    img: CATALOG_IMAGES.cartaAniversario,
    cropY: 0.35,
    palette: ['#faf5ef', '#8f1d38', '#4a1220'],
    sampleDedication: 'Cada capítulo contigo es mejor que el anterior. Feliz aniversario, mi amor.',
  },
  {
    slug: 'carta-floral-interactiva',
    name: 'Carta Floral Interactiva',
    cat: 'ediciones',
    pitch: 'Sobre botánico coral con hoja crema, tipografía manuscrita, reproductor musical y polaroids.',
    tags: ['flores', 'amor', 'aniversario', 'premium'],
    delivery: 'Entrega en 24–48 h',
    format: 'Experiencia a medida',
    overview:
      'Un jardín digital en forma de sobre abierto: combina música romántica, hoja editorial desplegable, pétalos suaves y tira de fotografías abajo.',
    tier: 'Premium',
    includes: ['Sobre floral animado', 'Reproductor musical', 'Tira de fotos polaroid', 'Tarjeta QR imprimible'],
    img: CATALOG_IMAGES.cartaFloral,
    cropY: 0.4,
    palette: ['#d86f78', '#f6f0e4', '#1d3247'],
    sampleDedication:
      'No pude elegir solo una flor para ti, así que preparé todo un jardín con cada recuerdo que amo de ti.',
  },
];

export const FAQ_ITEMS = [
  {
    q: '¿Cómo hago mi pedido en Una Sorpresa Digital?',
    a: 'Elige el diseño que más te guste, pulsa en “Pedir por WhatsApp” y nos escribes al +51 997090960 con los nombres, fotos, fecha especial y mensaje que deseas incluir.',
  },
  {
    q: '¿Cuánto tarda la entrega?',
    a: 'Las Experiencias Express están listas entre 12 y 24 horas. Las Ediciones a Medida se entregan en 48 horas con revisión incluida antes de publicar.',
  },
  {
    q: '¿Cómo se entrega la sorpresa?',
    a: 'Recibes un enlace privado listo para abrir desde cualquier celular o computadora, junto con un código QR en alta calidad por si deseas imprimirlo en una tarjeta física o regalo.',
  },
  {
    q: '¿Puedo revisar mi sorpresa antes de la entrega final?',
    a: 'Sí, te enviamos una vista previa completa antes de finalizar para confirmar que los nombres, fotos, música y dedicatoria queden exactamente como lo imaginaste.',
  },
];
