import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, MessageCircle, Play, Volume2 } from 'lucide-react';
import { BRAND, buildWhatsAppUrl } from '../data/products';
import { DEMO_SHOWCASE, UPCOMING_DEMO_SLOTS, type DemoShowcaseItem } from '../data/demos';

interface DemosShowcaseProps {
  onOpenProduct: (slug: string) => void;
  /** Pausa los videos activos si el usuario abre un modal encima */
  externalPause?: boolean;
  /** Contador que al incrementarse inicia ambos videos en orden (en silencio para respetar autoplay y evitar doble audio) */
  playAllTrigger?: number;
}

/**
 * Sección 03 — Demostraciones Digitales (reemplaza el antiguo bloque de precios).
 *
 * - Conserva el ritmo visual del par de tarjetas contrastadas (una clara y una oscura)
 *   integrando en cada una un reproductor de video real con póster nítido y audio opcional.
 * - Al pulsar una tarjeta individual se reproduce con sonido pausando la otra.
 * - Al llegar desde el botón «Mirar los regalos en acción» se inician ambos videos simultáneamente
 *   en silencio (compatible con políticas de autoplay y sin mezclar dos canciones).
 * - Debajo incluye una fila compacta y discreta con espacios preparados para futuros demos,
 *   alimentada directamente desde `UPCOMING_DEMO_SLOTS` en `src/data/demos.ts`.
 */
export function DemosShowcase({
  onOpenProduct,
  externalPause = false,
  playAllTrigger = 0,
}: DemosShowcaseProps) {
  const [activeIds, setActiveIds] = useState<string[]>([]);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  useEffect(() => {
    if (!externalPause) return;
    Object.values(videoRefs.current).forEach((v) => {
      if (v && !v.paused) v.pause();
    });
  }, [externalPause]);

  useEffect(() => {
    if (playAllTrigger === 0) return;

    const orderedIds = DEMO_SHOWCASE.map((item) => item.id);
    setActiveIds(orderedIds);

    orderedIds.forEach((id) => {
      const vid = videoRefs.current[id];
      if (!vid) return;
      vid.muted = true;
      vid.play().catch(() => {
        // Si el navegador bloquea autoplay, los controles nativos permanecen disponibles.
      });
    });
  }, [playAllTrigger]);

  const handleActivate = (id: string) => {
    // Pausa cualquier otra demostración en reproducción para evitar audios superpuestos
    Object.entries(videoRefs.current).forEach(([key, vid]) => {
      if (key !== id && vid) {
        vid.pause();
      }
    });
    setActiveIds([id]);

    requestAnimationFrame(() => {
      const target = videoRefs.current[id];
      if (!target) return;
      target.muted = false;
      target.play().catch(() => {
        // Si el navegador exige un segundo toque, los controles nativos quedan visibles
      });
    });
  };

  const featuredUpcoming = UPCOMING_DEMO_SLOTS.filter((slot) => slot.featuredInRow);

  return (
    <section
      id="planes"
      className="relative overflow-hidden bg-[#141414] px-5 pb-24 pt-24 text-white sm:pb-32 sm:pt-32"
    >
      <div className="mx-auto max-w-[1100px]">
        {/* Encabezado de sección coherente con 01 y 02 */}
        <div className="reveal mx-auto max-w-[760px] text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/[.07] px-4 py-1.5 text-[13px] tracking-[.04em] text-white/70">
            <span className="text-white/40">03</span>Demostraciones Digitales
          </span>
          <h2 className="text-[clamp(32px,4.6vw,64px)] font-medium leading-[1.04] tracking-[-0.045em]">
            Míralas en acción. <span className="text-white/45">Antes de regalar.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[50ch] text-[16px] leading-[1.55] text-white/45 sm:text-[18px]">
            Recorre en video cada experiencia real: animaciones, cartas, fotos y música. Pulsa
            reproducir para ver cómo se siente abrir una sorpresa personalizada.
          </p>
        </div>

        {/* Dos tarjetas protagonistas — conserva el contraste visual blanco / oscuro */}
        <div className="mx-auto mt-14 grid max-w-[1020px] gap-5 lg:grid-cols-2">
          {DEMO_SHOWCASE.map((item, idx) => (
            <DemoCard
              key={item.id}
              item={item}
              delay={`${idx * 0.08}s`}
              isActive={activeIds.includes(item.id)}
              onActivate={() => handleActivate(item.id)}
              registerRef={(el) => {
                videoRefs.current[item.id] = el;
              }}
              onEnded={() => {
                setActiveIds((curr) => curr.filter((id) => id !== item.id));
              }}
            />
          ))}
        </div>

        {/* Fila compacta con espacios preparados para próximas demostraciones en video */}
        <div className="reveal mx-auto mt-12 max-w-[1020px]" style={{ ['--d' as string]: '0.12s' }}>
          <div className="mb-4 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-white/40">
                Próximas demostraciones
              </p>
              <p className="mt-1 text-[14px] text-white/60">
                Más videos en camino. Mientras tanto, pídenos una vista previa por WhatsApp.
              </p>
            </div>
            <a
              href={buildWhatsAppUrl(
                `Hola ${BRAND.name}, me gustaría ver una vista previa en video de otro diseño del catálogo.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-white/80 transition hover:text-white"
            >
              Solicitar preview
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {featuredUpcoming.map((slot) => (
              <div
                key={slot.id}
                onClick={() => onOpenProduct(slot.productSlug)}
                data-demo-slot={slot.id}
                data-experience-slug={slot.productSlug}
                data-planned-src={slot.plannedVideoPath}
                className="group flex items-center gap-3.5 rounded-[14px] border border-white/10 bg-[#1a1a1a] p-2.5 text-left transition duration-300 hover:border-white/25 hover:bg-[#1f1f1f]"
              >
                <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-[9px] bg-[#0e0e10]">
                  <img
                    src={slot.poster}
                    alt={slot.name}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-75 transition duration-500 group-hover:scale-105 group-hover:opacity-95"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 grid place-items-center bg-black/30"
                  >
                    <span className="grid h-6 w-6 place-items-center rounded-full border border-white/30 bg-black/45 text-white/90">
                      <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
                    </span>
                  </span>
                </div>
                <div className="min-w-0 flex-1 pr-1">
                  <p className="text-[11px] text-white/40">{slot.categoryLabel}</p>
                  <p className="truncate text-[14px] font-medium tracking-[-0.02em] text-white/90">
                    {slot.name}
                  </p>
                  <p className="mt-0.5 truncate text-[12px] text-white/45">Demo próximamente</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-8 text-center text-[13px] text-white/40">
          Coordinación directa por WhatsApp {BRAND.whatsappDisplay}
        </p>
      </div>
    </section>
  );
}

interface DemoCardProps {
  item: DemoShowcaseItem;
  delay: string;
  isActive: boolean;
  onActivate: () => void;
  registerRef: (el: HTMLVideoElement | null) => void;
  onEnded: () => void;
}

function DemoCard({
  item,
  delay,
  isActive,
  onActivate,
  registerRef,
  onEnded,
}: DemoCardProps) {
  const isLight = item.surface === 'light';
  const waUrl = buildWhatsAppUrl(
    `Hola ${BRAND.name}, vi la demostración de "${item.name}" y quiero personalizar una.`,
  );

  return (
    <article
      style={{ ['--d' as string]: delay }}
      className={`reveal flex flex-col overflow-hidden rounded-[18px] p-4 sm:p-5 ${
        isLight
          ? 'bg-white text-[#141414] shadow-[0_30px_80px_rgba(255,255,255,.08)]'
          : 'border border-white/10 bg-[#1c1c1c] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.07)]'
      }`}
    >
      {/* Escenario audiovisual con proporción uniforme 16:10 */}
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden rounded-[12px] ${
          isLight
            ? 'bg-[#111113] ring-1 ring-black/10'
            : 'bg-[#0c0c0e] ring-1 ring-white/10'
        }`}
      >
        <video
          ref={registerRef}
          controls={isActive}
          playsInline
          preload="metadata"
          poster={item.poster}
          onEnded={onEnded}
          aria-label={`Demostración en video de ${item.name}`}
          className={`h-full w-full ${
            isActive && item.videoFit === 'contain'
              ? 'bg-[#0b0b0d] object-contain'
              : 'object-cover'
          }`}
          style={{ objectPosition: item.posterPosition ?? '50% 50%' }}
        >
          <source src={item.videoSrc} type="video/mp4" />
          {item.fallbackVideoSrc && <source src={item.fallbackVideoSrc} type="video/mp4" />}
          Tu navegador no admite la reproducción de video HTML5.
        </video>

        {/* Portada interactiva previa: evita autoplay con sonido y unifica la estética */}
        {!isActive && (
          <button
            type="button"
            onClick={onActivate}
            aria-label={`Reproducir demo de ${item.name} (${item.durationLabel})`}
            className="group absolute inset-0 overflow-hidden text-left"
          >
            <img
              src={item.poster}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
              style={{ objectPosition: item.posterPosition ?? '50% 50%' }}
            />
            <span className="relative flex h-full w-full flex-col justify-between bg-gradient-to-t from-black/75 via-black/20 to-black/25 p-3.5 transition duration-300 group-hover:via-black/30">
              <span className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white/95 backdrop-blur-md">
                  <Volume2 className="h-3 w-3" />
                  {item.formatLabel}
                </span>
                <span className="rounded-full bg-black/60 px-2.5 py-1 font-mono text-[11px] tabular-nums text-white/90 backdrop-blur-md">
                  {item.durationLabel}
                </span>
              </span>

              <span className="grid flex-1 place-items-center">
                <span className="grid h-14 w-14 place-items-center rounded-full border border-white/40 bg-white/90 text-[#141414] shadow-[0_14px_34px_rgba(0,0,0,0.45)] transition duration-300 group-hover:scale-105 group-hover:bg-white">
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </span>
              </span>

              <span className="text-[12px] font-medium text-white/90">
                Pulsa para ver el recorrido completo
              </span>
            </span>
          </button>
        )}
      </div>

      {/* Información comercial del producto */}
      <div className="mt-5 flex flex-1 flex-col px-1">
        <div>
          <p
            className={`text-[12px] font-medium tracking-[0.02em] ${
              isLight ? 'text-[#141414]/55' : 'text-white/45'
            }`}
          >
            {item.categoryLabel}
          </p>
          <h3 className="mt-0.5 text-[23px] font-medium leading-tight tracking-[-0.035em]">
            {item.name}
          </h3>
        </div>

        <p
          className={`mt-3 text-[14.5px] leading-[1.55] ${
            isLight ? 'text-[#141414]/70' : 'text-white/60'
          }`}
        >
          {item.description}
        </p>

        {/* Qué puedes personalizar */}
        <ul className="mt-5 grid gap-2 text-[14px] sm:grid-cols-2">
          {item.highlights.map((h) => (
            <li
              key={h}
              className={`flex items-start gap-2 ${
                isLight ? 'text-[#141414]/80' : 'text-white/80'
              }`}
            >
              <Check
                className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                  isLight ? 'text-[#141414]/65' : 'text-white/55'
                }`}
              />
              <span className="leading-snug">{h}</span>
            </li>
          ))}
        </ul>

        {/* Acciones */}
        <div className="mt-6 flex pt-1">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex h-[48px] w-full items-center justify-center gap-2 rounded-full text-[15px] font-medium transition hover:scale-[1.01] ${
              isLight
                ? 'bg-[#141414] text-white shadow-[0_12px_26px_rgba(20,20,20,.22)]'
                : 'bg-white text-[#141414] shadow-[0_12px_26px_rgba(0,0,0,.3)]'
            }`}
          >
            <MessageCircle className="h-4 w-4" />
            Pedir por WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
