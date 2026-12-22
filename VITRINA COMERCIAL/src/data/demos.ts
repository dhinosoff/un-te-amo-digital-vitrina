import { CATALOG_IMAGES } from './products';

export interface DemoShowcaseItem {
  id: string;
  /** Enlaza con `slug` en `PRODUCTS` (src/data/products.ts) para abrir detalles o WhatsApp */
  productSlug: string;
  name: string;
  categoryLabel: string;
  /** Resumen comercial breve orientado a mostrar el valor antes de comprar */
  description: string;
  /** Qué incluye y qué puede personalizar el comprador */
  highlights: string[];
  /** Ruta web optimizada (H.264 / avc1 + faststart) para reproducción universal */
  videoSrc: string;
  /** Ruta original adjuntada como respaldo secundario */
  fallbackVideoSrc?: string;
  /** Imagen JPG original usada como póster antes de reproducir */
  poster: string;
  /** Encuadre del póster y del video */
  posterPosition?: string;
  /** `contain` evita recortar textos en videos grabados en formato vertical */
  videoFit?: 'cover' | 'contain';
  durationLabel: string;
  formatLabel: string;
  /** Tono de superficie de la tarjeta dentro de la vitrina */
  surface: 'dark' | 'light';
}

export interface UpcomingDemoSlot {
  id: string;
  productSlug: string;
  name: string;
  categoryLabel: string;
  shortPitch: string;
  poster: string;
  /** Ruta sugerida para cuando se agregue el nuevo video en `/public/assets/aistudio/` */
  plannedVideoPath: string;
  /** Indica si se muestra en la fila compacta inferior de la vitrina */
  featuredInRow?: boolean;
}

/**
 * VITRINA AUDIOVISUAL — VIDEOS ACTIVOS (SECCIÓN "DEMOSTRACIONES DIGITALES")
 * -------------------------------------------------------------------------
 * Para incorporar un nuevo video ya listo:
 *   1. Guarda el archivo en `/public/assets/aistudio/` (idealmente H.264 / avc1 con faststart).
 *   2. Copia el registro desde `UPCOMING_DEMO_SLOTS` hacia `DEMO_SHOWCASE`
 *      completando `videoSrc`, `durationLabel`, `description` y `highlights`.
 *   3. La sección se actualizará automáticamente sin modificar componentes.
 */
export const DEMO_SHOWCASE: DemoShowcaseItem[] = [
  {
    id: 'demo-tu-dia-especial',
    productSlug: 'tu-dia-especial',
    name: 'Tu Día Especial',
    categoryLabel: 'Experiencia Express',
    description:
      'Una página interactiva por capítulos que prepara la emoción desde días antes: contador regresivo, caja de regalo animada, carta desplegable, recuerdos polaroid, video homenaje y deseos finales.',
    highlights: [
      'Fecha y contador regresivo en vivo',
      'Carta personalizada y dedicatoria final',
      'Galería polaroid y tu propio video',
      'Música dedicada + enlace privado y QR',
    ],
    videoSrc: '/assets/aistudio/tu-dia-especial-demo-web.mp4',
    fallbackVideoSrc:
      '/assets/aistudio/tu-d_a-especial-_-p_gina-interactiva-personalizable_55f7cccd.mp4',
    poster: CATALOG_IMAGES.tuDiaEspecial,
    posterPosition: '50% 42%',
    videoFit: 'contain',
    durationLabel: '0:50',
    formatLabel: 'Demo real con música',
    surface: 'light',
  },
  {
    id: 'demo-carta-floral-interactiva',
    productSlug: 'carta-floral-interactiva',
    name: 'Carta Floral Interactiva',
    categoryLabel: 'Edición a Medida',
    description:
      'Un jardín digital en forma de sobre sellado que florece al abrirse: despliega un ramo animado, carta manuscrita, tira de fotografías polaroid, mapa interactivo de recuerdos y música romántica.',
    highlights: [
      'Sobre con sello y explosión floral animada',
      'Carta completa con nombres y mensaje propio',
      'Mapa interactivo de recuerdos y fotos',
      'Reproductor musical + código QR imprimible',
    ],
    // Nota: aunque el archivo adjunto lleva el nombre "carta-de-cumplea_os-interactiva",
    // el contenido real corresponde a la experiencia "Carta Floral Interactiva".
    videoSrc: '/assets/aistudio/carta-floral-interactiva-demo-web.mp4',
    fallbackVideoSrc: '/assets/aistudio/carta-de-cumplea_os-interactiva_a267f6d2.mp4',
    poster: CATALOG_IMAGES.cartaFloral,
    posterPosition: '50% 45%',
    videoFit: 'cover',
    durationLabel: '0:27',
    formatLabel: 'Demo real con música',
    surface: 'dark',
  },
];

/**
 * ESPACIOS PREPARADOS PARA FUTUROS VIDEOS DEMOSTRATIVOS
 * -----------------------------------------------------
 * Cada modelo del catálogo ya tiene identificada su ruta sugerida para que puedas
 * subir los siguientes videos de forma ordenada y sin reconstruir la sección.
 */
export const UPCOMING_DEMO_SLOTS: UpcomingDemoSlot[] = [
  {
    id: 'slot-galaxia-de-amor',
    productSlug: 'galaxia-de-amor',
    name: 'Galaxia de Amor',
    categoryLabel: 'Edición a Medida',
    shortPitch: 'Corazón 3D luminoso con tarjetas flotantes y tus recuerdos en órbita.',
    poster: CATALOG_IMAGES.galaxiaAmor,
    plannedVideoPath: '/assets/aistudio/galaxia-de-amor-demo.mp4',
    featuredInRow: true,
  },
  {
    id: 'slot-el-cielo-de-esa-noche',
    productSlug: 'el-cielo-de-esa-noche',
    name: 'El Cielo de Esa Noche',
    categoryLabel: 'Edición a Medida',
    shortPitch: 'Mapa estelar con constelación de corazón y carta revelable.',
    poster: CATALOG_IMAGES.cieloNoche,
    plannedVideoPath: '/assets/aistudio/el-cielo-de-esa-noche-demo.mp4',
    featuredInRow: true,
  },
  {
    id: 'slot-album-cd-r',
    productSlug: 'album-cd-r',
    name: 'Álbum CD-R Digital',
    categoryLabel: 'Edición a Medida',
    shortPitch: 'Disco giratorio nostálgico con galería, postal y playlist.',
    poster: CATALOG_IMAGES.albumCdr,
    plannedVideoPath: '/assets/aistudio/album-cd-r-demo.mp4',
    featuredInRow: true,
  },
  {
    id: 'slot-carta-de-cumpleanos',
    productSlug: 'carta-de-cumpleanos',
    name: 'Carta de Cumpleaños',
    categoryLabel: 'Experiencia Express',
    shortPitch: 'Tarjeta móvil ilustrada con música, pastel y escenas navegables.',
    poster: CATALOG_IMAGES.cartaCumpleanos,
    plannedVideoPath: '/assets/aistudio/carta-de-cumpleanos-demo.mp4',
  },
  {
    id: 'slot-soplar-vela',
    productSlug: 'soplar-vela',
    name: 'Soplar la Vela',
    categoryLabel: 'Experiencia Express',
    shortPitch: 'Pastel nocturno con vela que se apaga soplando al micrófono.',
    poster: CATALOG_IMAGES.soplarVela,
    plannedVideoPath: '/assets/aistudio/soplar-vela-demo.mp4',
  },
  {
    id: 'slot-carta-azul-vichy',
    productSlug: 'carta-azul-vichy',
    name: 'Carta Digital Azul Vichy',
    categoryLabel: 'Experiencia Express',
    shortPitch: 'Scrapbook pastel de 9 escenas con polaroids y música.',
    poster: CATALOG_IMAGES.azulVichy,
    plannedVideoPath: '/assets/aistudio/carta-azul-vichy-demo.mp4',
  },
  {
    id: 'slot-modelo-cumpleanos',
    productSlug: 'modelo-cumpleanos',
    name: 'Cumpleaños Estelar',
    categoryLabel: 'Experiencia Express',
    shortPitch: 'Estética vintage oliva con tipografía editorial y estrellas.',
    poster: CATALOG_IMAGES.modeloCumpleanos,
    plannedVideoPath: '/assets/aistudio/modelo-cumpleanos-demo.mp4',
  },
  {
    id: 'slot-hello-kitty-clave',
    productSlug: 'hello-kitty-clave',
    name: 'Hello Kitty Clave',
    categoryLabel: 'Experiencia Express',
    shortPitch: 'Diseño pastel tierno con acceso protegido por clave secreta.',
    poster: CATALOG_IMAGES.helloKittyClave,
    plannedVideoPath: '/assets/aistudio/hello-kitty-clave-demo.mp4',
  },
  {
    id: 'slot-carta-de-aniversario',
    productSlug: 'carta-de-aniversario',
    name: 'Carta de Aniversario',
    categoryLabel: 'Experiencia Express',
    shortPitch: 'Libreta cream y borgoña con contador juntos y reproductor.',
    poster: CATALOG_IMAGES.cartaAniversario,
    plannedVideoPath: '/assets/aistudio/carta-de-aniversario-demo.mp4',
  },
];
