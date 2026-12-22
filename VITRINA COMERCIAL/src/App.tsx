import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Mail, MessageCircle } from 'lucide-react';
import {
  BRAND,
  buildWhatsAppUrl,
  FEATURED_EDITION_SLUGS,
  FEATURED_EXPERIENCE_SLUGS,
  PRODUCTS,
  type ProductCategory,
  type ProductItem,
} from './data/products';
import { Header } from './components/Header';
import { HeroStrip } from './components/HeroStrip';
import { MacBookFrame } from './components/MacBookFrame';
import { RingCarousel } from './components/RingCarousel';
import { ArtemisaStepsCard } from './components/ArtemisaStepsCard';
import { DemosShowcase } from './components/DemosShowcase';
import { InfoModal, LibraryModal } from './components/Modals';

interface LimaStatus {
  time: string;
  open: boolean;
}

function getLimaStatus(): LimaStatus {
  const now = new Date();
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('es-PE', {
      timeZone: 'America/Lima',
      hour: '2-digit',
      minute: '2-digit',
      weekday: 'short',
      hour12: false,
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  const h = Number(parts.hour);
  const day = String(parts.weekday || '').toLowerCase();
  const isSunday = day.startsWith('dom');
  const open = !isSunday && h >= 9 && h < 20;
  return {
    time: `${parts.hour}:${parts.minute}`,
    open,
  };
}

function SocialGlyph({ type }: { type: 'instagram' | 'facebook' | 'tiktok' }) {
  if (type === 'instagram') {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (type === 'facebook') {
    return (
      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

export default function App() {
  const [status, setStatus] = useState<LimaStatus>(() => getLimaStatus());
  const [libraryState, setLibraryState] = useState<{
    open: boolean;
    cat: ProductCategory | 'all';
    tag: string;
  }>({ open: false, cat: 'all', tag: 'all' });
  const [infoTab, setInfoTab] = useState<
    'como-funciona' | 'faq' | 'nosotros' | 'contacto' | 'legal' | null
  >(null);
  const [toast, setToast] = useState<string | null>(null);
  const [playAllTrigger, setPlayAllTrigger] = useState(0);
  const lenisRef = useRef<Lenis | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2800);
  }, []);

  // Live Lima, PE clock (every 15s)
  useEffect(() => {
    const id = window.setInterval(() => setStatus(getLimaStatus()), 15000);
    return () => window.clearInterval(id);
  }, []);

  // Lenis smooth scrolling matching original physics (lerp: 0.045)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      lerp: 0.045,
      wheelMultiplier: 1,
      smoothWheel: true,
      anchors: true,
    });
    lenisRef.current = lenis;
    let rafId = 0;
    const raf = (t: number) => {
      lenis.raf(t);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // IntersectionObserver for .reveal animations
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Close active modals on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLibraryState((s) => ({ ...s, open: false }));
        setInfoTab(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const featuredExperiences = useMemo(
    () =>
      FEATURED_EXPERIENCE_SLUGS.map((slug) => PRODUCTS.find((p) => p.slug === slug)).filter(
        Boolean,
      ) as ProductItem[],
    [],
  );

  const featuredEditions = useMemo(
    () =>
      FEATURED_EDITION_SLUGS.map((slug) => PRODUCTS.find((p) => p.slug === slug)).filter(
        Boolean,
      ) as ProductItem[],
    [],
  );

  // Enlazado directo preparado: cuando se asignen las 11 rutas reales en `experienceUrl`,
  // cada tarjeta y miniatura navegará directamente sin abrir ventanas intermedias.
  const openExperience = useCallback((slug: string) => {
    const found = PRODUCTS.find((p) => p.slug === slug);
    if (found?.experienceUrl) {
      window.location.assign(found.experienceUrl);
    }
  }, []);

  const handleOpenLibrary = useCallback((cat: ProductCategory | 'all' = 'all', tag = 'all') => {
    setLibraryState({ open: true, cat, tag });
  }, []);

  const handleWatchGifts = useCallback(() => {
    setPlayAllTrigger((n) => n + 1);
    const target = document.getElementById('planes');
    if (lenisRef.current && target) {
      lenisRef.current.scrollTo(target, { duration: 1.05 });
    } else {
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const waGeneral = buildWhatsAppUrl(
    `Hola ${BRAND.name}, quisiera asesoría para regalar una sorpresa digital personalizada.`,
  );

  return (
    <main className="min-h-screen bg-[#141414]">
      {/* ============ 1. HERO (100dvh: romantic plum bar + warm cream rounded frame, 3D cylinder strip) ============ */}
      <section
        id="hero"
        className="hero-font flex h-[100dvh] min-h-[600px] flex-col bg-[linear-gradient(180deg,#251133_0%,#2f1842_55%,#231031_100%)] sm:h-svh"
      >
        <Header
          onOpenLibrary={handleOpenLibrary}
          onOpenInfo={(tab) => setInfoTab(tab)}
        />

        {/* Warm cream rounded gallery frame */}
        <div className="relative mx-[5px] mb-[5px] flex flex-1 flex-col overflow-hidden rounded-[16px] bg-[#fbf4f2] sm:rounded-[20px]">
          <div className="hero-glow hero-glow--romantic" aria-hidden="true">
            <b>
              <i />
            </b>
            <b>
              <i />
            </b>
          </div>

          {/* 3D Curved photo strip */}
          <div className="absolute inset-0">
            <HeroStrip onOpenCard={openExperience} />
          </div>

          {/* Top: live support status + headline */}
          <div className="pointer-events-none relative z-10 px-6 pt-[clamp(28px,6vh,72px)] text-center">
            <p className="rise flex flex-wrap items-center justify-center gap-x-2 text-[15px] text-[#523059] sm:text-[16px]">
              <span className="flex items-center gap-2">
                <span
                  id="statusDot"
                  className={`h-2 w-2 rounded-full ${status.open ? 'bg-emerald-500' : 'bg-[#a98ea0]'}`}
                />
                <span id="statusText">{status.open ? 'Atención en línea' : 'Atención offline'}</span>
              </span>
              <span className="text-[#cfa6b8]">·</span>
              <span id="clock" className="tabular-nums">
                {status.time}
              </span>
              <span className="text-[#cfa6b8]">·</span>
              <span>{BRAND.location}</span>
            </p>
            <h1
              className="rise mt-[clamp(14px,2.4vh,26px)] text-[clamp(32px,min(3.7vw,6.4vh),74px)] font-medium leading-[1.06] tracking-[-0.045em]"
              style={{ ['--d' as string]: '.06s' }}
            >
              <span className="block text-[#2a123b]">Un regalo digital.</span>
              <span className="block text-[#8d5270]">Personalízable, descárgable y consérvable</span>
            </h1>
            <button
              type="button"
              onClick={() => handleOpenLibrary('experiencias')}
              className="rise pointer-events-auto mt-5 inline-flex rounded-full bg-[#2d163d] px-6 py-3 text-[15px] font-medium tracking-[-0.02em] text-[#fff8f5] shadow-[0_10px_24px_rgba(45,22,61,.26)] sm:hidden"
              style={{ ['--d' as string]: '.12s' }}
            >
              Ver sorpresas →
            </button>
          </div>

          {/* Middle spacer so the 3D strip breathes cleanly */}
          <div className="pointer-events-none min-h-[60px] flex-1 sm:min-h-[160px]" />

          {/* Bottom center: Border Beam card (Artemisa 3-step panel) */}
          <div className="pointer-events-none relative z-10 flex justify-center px-5 pb-[22px] sm:px-6">
            <div
              data-beam="hero"
              data-active=""
              className="rise pointer-events-auto w-[min(100%,350px)] rounded-[16px] shadow-[0_18px_40px_rgba(42,18,59,.34),0_4px_12px_rgba(42,18,59,.22),inset_0_1px_0_rgba(255,232,240,.18)] transition-transform duration-300 hover:scale-[1.02] sm:w-[min(100%,380px)] xl:w-[min(100%,410px)]"
              style={{ ['--d' as string]: '.18s', ['--beam-strength' as string]: 1 }}
            >
              <ArtemisaStepsCard />
              <div data-beam-bloom="true" />
            </div>
          </div>

          {/* Bottom right: Browse CTA */}
          <button
            type="button"
            onClick={() => handleOpenLibrary('all')}
            style={{ ['--d' as string]: '.24s' }}
            className="rise absolute bottom-[22px] right-[22px] z-10 hidden whitespace-nowrap rounded-full border border-[#2d163d] px-6 py-[10px] text-[15px] font-medium tracking-[-0.02em] text-[#2d163d] transition-colors duration-300 hover:bg-[#2d163d] hover:text-[#fff8f5] sm:block sm:px-5 sm:py-[10px] sm:text-[15px] xl:px-[30px] xl:py-[14px] xl:text-[18px]"
          >
            Explorar catálogo
          </button>

          {/* Bottom left: Watch gifts CTA (aligned horizontally with Explorar catálogo) */}
          <button
            type="button"
            onClick={handleWatchGifts}
            style={{ ['--d' as string]: '.24s' }}
            className="rise absolute bottom-[22px] left-[22px] z-10 hidden whitespace-nowrap rounded-full border border-[#2d163d] px-6 py-[10px] text-[15px] font-medium tracking-[-0.02em] text-[#2d163d] transition-colors duration-300 hover:bg-[#2d163d] hover:text-[#fff8f5] md:block md:px-3.5 md:py-[10px] md:text-[13px] lg:px-5 lg:py-[10px] lg:text-[15px] xl:px-[30px] xl:py-[14px] xl:text-[18px]"
          >
            Mirar los regalos en acción
          </button>

          {/* Bottom left intro (positioned above button on xl+) */}
          <p
            className="rise absolute bottom-[92px] left-[22px] z-10 hidden max-w-[31ch] text-[18px] leading-[1.38] tracking-[-0.02em] text-[#2a123b] xl:block"
            style={{ ['--d' as string]: '.24s' }}
          >
            {BRAND.name}: cartas interactivas, álbumes y regalos con código QR en un solo lugar.{' '}
            <span className="text-[#8e667b]">Desliza o haz clic para ver cada diseño.</span>
          </p>
        </div>
      </section>

      {/* ============ 2. EXPERIENCIAS EXPRESS (01) ============ */}
      <section
        id="experiencias"
        className="relative overflow-hidden bg-[#141414] px-5 pb-24 pt-24 text-white sm:pb-32 sm:pt-32"
      >
        <div className="relative z-[2] mx-auto max-w-[1240px]">
          <div className="mb-12 flex flex-col items-center text-center sm:mb-16">
            <span className="reveal mb-5 inline-flex items-center gap-2 rounded-full bg-white/[.07] px-4 py-1.5 text-[13px] tracking-[.04em] text-white/70">
              <span className="text-white/40">01</span>Experiencias Express
            </span>
            <h2 className="reveal max-w-[22ch] text-[clamp(30px,4.2vw,56px)] font-medium leading-[1.05] tracking-[-0.045em]">
              Detalles digitales hechos <span className="text-white/45">para emocionar al instante.</span>
            </h2>
            <p className="reveal mt-6 max-w-[52ch] text-[16px] leading-[1.55] text-white/45 sm:text-[18px]">
              Elige tu diseño favorito, envíanos tus fotos y mensaje por WhatsApp y recíbelo listo para
              compartir en enlace privado o código QR.
            </p>
          </div>

          <ul id="promptGrid" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredExperiences.map((p, idx) => (
              <li
                key={p.slug}
                data-experience-slug={p.slug}
                onClick={() => openExperience(p.slug)}
                style={{ ['--d' as string]: `${(idx % 3) * 0.06}s` }}
                className="reveal group relative flex flex-col rounded-[18px] border border-white/10 bg-[#1c1c1c] p-4 pb-5 shadow-[inset_0_1px_0_rgba(255,255,255,.07)] transition-transform duration-500 hover:-translate-y-1"
              >
                {p.experienceUrl && (
                  <a
                    href={p.experienceUrl}
                    className="absolute inset-0 z-10 rounded-[18px]"
                    aria-label={p.name}
                  />
                )}
                <MacBookFrame product={p} />
                <div className="mt-5 px-1.5">
                  <h3 className="text-[20px] font-medium tracking-[-0.03em]">{p.name}</h3>
                  <p className="mt-1 text-[14px] leading-snug text-white/45">{p.pitch}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => handleOpenLibrary('experiencias')}
              className="dot-fill-button flex items-center gap-3 rounded-full bg-[#1f1f1f] py-4 pl-6 pr-8 text-[16px] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.08)]"
            >
              <span className="dot-fill-button__dot h-2.5 w-2.5 shrink-0 rounded-full" />
              <span>Ver todas las experiencias</span>
            </button>
          </div>
        </div>
      </section>

      {/* ============ 3. EDICIONES A MEDIDA (02) ============ */}
      <section
        id="ediciones"
        className="relative overflow-hidden bg-[#141414] px-5 pb-24 pt-8 text-white sm:pb-32"
      >
        <div className="relative z-[2] mx-auto max-w-[1240px]">
          <div className="mb-12 flex flex-col items-center text-center sm:mb-16">
            <span className="reveal mb-5 inline-flex items-center gap-2 rounded-full bg-white/[.07] px-4 py-1.5 text-[13px] tracking-[.04em] text-white/70">
              <span className="text-white/40">02</span>Ediciones a Medida
            </span>
            <h2 className="reveal max-w-[22ch] text-[clamp(30px,4.2vw,56px)] font-medium leading-[1.05] tracking-[-0.045em]">
              Historias interactivas, <span className="text-white/45">creadas solo para ustedes.</span>
            </h2>
            <p className="reveal mt-6 max-w-[52ch] text-[16px] leading-[1.55] text-white/45 sm:text-[18px]">
              Experiencias más completas con carrusel 3D, capítulos desbloqueables por fecha, video homenajes
              y tarjetas QR listas para imprimir.
            </p>
          </div>

          <ul id="shopGrid" className="grid gap-4 sm:grid-cols-2">
            {featuredEditions.map((p, idx) => (
              <li
                key={p.slug}
                data-experience-slug={p.slug}
                onClick={() => openExperience(p.slug)}
                style={{ ['--d' as string]: `${(idx % 2) * 0.08}s` }}
                className="reveal group relative flex flex-col rounded-[18px] border border-white/10 bg-[#1c1c1c] p-4 pb-5 shadow-[inset_0_1px_0_rgba(255,255,255,.07)] transition-transform duration-500 hover:-translate-y-1"
              >
                {p.experienceUrl && (
                  <a
                    href={p.experienceUrl}
                    className="absolute inset-0 z-10 rounded-[18px]"
                    aria-label={p.name}
                  />
                )}
                <MacBookFrame product={p} />
                <div className="mt-5 px-1.5">
                  <h3 className="text-[20px] font-medium tracking-[-0.03em]">{p.name}</h3>
                  <p className="mt-1 text-[14px] leading-snug text-white/45">{p.pitch}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => handleOpenLibrary('ediciones')}
              className="dot-fill-button flex items-center gap-3 rounded-full bg-[#1f1f1f] py-4 pl-6 pr-8 text-[16px] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.08)]"
            >
              <span className="dot-fill-button__dot h-2.5 w-2.5 shrink-0 rounded-full" />
              <span>Ver ediciones a medida</span>
            </button>
          </div>
        </div>
      </section>

      {/* ============ 4. DEMOSTRACIONES DIGITALES (#planes) ============ */}
      <DemosShowcase
        onOpenProduct={openExperience}
        externalPause={Boolean(libraryState.open || infoTab)}
        playAllTrigger={playAllTrigger}
      />

      {/* ============ 5. SPINNING WHEEL CTA (#comienza) ============ */}
      <section id="comienza" className="bg-[#141414]">
        <div className="relative isolate h-[88svh] min-h-[560px] overflow-hidden rounded-[20px] bg-white [clip-path:inset(0_round_20px)] [transform:translateZ(0)] sm:rounded-[28px] sm:[clip-path:inset(0_round_28px)]">
          <div className="hero-glow" aria-hidden="true" />
          <RingCarousel onSelectTile={openExperience} />

          <div className="pointer-events-none absolute inset-0 z-20 grid place-items-center px-5">
            <div className="pointer-events-auto w-[min(440px,100%)] rounded-[22px] border border-white/70 bg-gradient-to-br from-white/55 to-white/15 p-7 text-center shadow-[0_30px_80px_rgba(20,20,20,.18),inset_0_1px_0_rgba(255,255,255,.9),inset_0_0_40px_rgba(255,255,255,.45)] backdrop-blur-xl backdrop-saturate-150 sm:p-9">
              <p className="text-[13px] font-medium uppercase tracking-[.14em] text-[#141414]/50">
                {BRAND.name}
              </p>
              <h3 className="mt-3 text-[clamp(26px,3.2vw,38px)] font-medium leading-[1.05] tracking-[-0.045em] text-[#141414]">
                Empieza con
                <br />
                un detalle único.
              </h3>
              <p className="mx-auto mt-3 max-w-[34ch] text-[15px] leading-[1.5] text-[#141414]/60">
                Elige tu diseño favorito y escríbenos por WhatsApp para personalizarlo con tus fotos y
                dedicatoria.
              </p>
              <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => handleOpenLibrary('all')}
                  className="rounded-full bg-[#141414] px-6 py-3.5 text-[15px] font-medium text-white shadow-[0_10px_24px_rgba(20,20,20,.25)] transition hover:-translate-y-0.5"
                >
                  Ver catálogo
                </button>
                <a
                  href={waGeneral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#141414]/15 bg-white/60 px-6 py-3.5 text-[15px] font-medium text-[#141414] transition hover:-translate-y-0.5 hover:bg-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 6. FOOTER ============ */}
      <footer id="footer" className="bg-[#141414] px-5 pb-8 pt-20 text-white sm:pt-28">
        <div className="mx-auto max-w-[1240px]">
          <div className="grid gap-14 lg:grid-cols-[1.35fr_2fr]">
            <div>
              <a
                href="#hero"
                className="inline-flex items-start text-[30px] font-semibold tracking-[-0.05em] sm:text-[34px]"
                aria-label={`${BRAND.name} inicio`}
              >
                {BRAND.name}
              </a>
              <p className="mt-5 max-w-[36ch] text-[17px] leading-[1.5] text-white/45">
                Regalos digitales, cartas interactivas, álbumes de aniversario y sorpresas personalizadas
                con código QR.
              </p>

              {/* Social icons & direct WhatsApp */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                <a
                  href={waGeneral}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-[13px] font-medium text-white transition hover:bg-white hover:text-[#141414]"
                >
                  <MessageCircle className="h-4 w-4" />
                  {BRAND.whatsappDisplay}
                </a>
                <a
                  href={BRAND.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram ${BRAND.instagram.handle}`}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/80 transition hover:bg-white hover:text-[#141414]"
                >
                  <SocialGlyph type="instagram" />
                </a>
                <a
                  href={BRAND.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Facebook ${BRAND.facebook.handle}`}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/80 transition hover:bg-white hover:text-[#141414]"
                >
                  <SocialGlyph type="facebook" />
                </a>
                <a
                  href={BRAND.tiktok.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`TikTok ${BRAND.tiktok.handle}`}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/80 transition hover:bg-white hover:text-[#141414]"
                >
                  <SocialGlyph type="tiktok" />
                </a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
              <div>
                <h3 className="text-[14px] font-medium text-white/45">Catálogo</h3>
                <ul className="mt-5 grid gap-3 text-[16px]">
                  <li>
                    <button
                      type="button"
                      onClick={() => handleOpenLibrary('all')}
                      className="text-white/85 transition-colors hover:text-white"
                    >
                      Ver todo
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleOpenLibrary('experiencias')}
                      className="text-white/85 transition-colors hover:text-white"
                    >
                      Experiencias Express
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleOpenLibrary('ediciones')}
                      className="text-white/85 transition-colors hover:text-white"
                    >
                      Ediciones a Medida
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleOpenLibrary('all', 'amor')}
                      className="text-white/85 transition-colors hover:text-white"
                    >
                      Cartas de amor
                    </button>
                  </li>
                  <li>
                    <a href="#planes" className="text-white/85 transition-colors hover:text-white">
                      Demostraciones
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-[14px] font-medium text-white/45">Atención</h3>
                <ul className="mt-5 grid gap-3 text-[16px]">
                  <li>
                    <button
                      type="button"
                      onClick={() => setInfoTab('como-funciona')}
                      className="text-white/85 transition-colors hover:text-white"
                    >
                      Cómo funciona
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setInfoTab('faq')}
                      className="text-white/85 transition-colors hover:text-white"
                    >
                      Preguntas frecuentes
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setInfoTab('nosotros')}
                      className="text-white/85 transition-colors hover:text-white"
                    >
                      Sobre nosotros
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setInfoTab('legal')}
                      className="text-white/85 transition-colors hover:text-white"
                    >
                      Privacidad y condiciones
                    </button>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-[14px] font-medium text-white/45">Redes y Contacto</h3>
                <ul className="mt-5 grid gap-3 text-[16px]">
                  <li>
                    <a
                      href={BRAND.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/85 transition-colors hover:text-white"
                    >
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a
                      href={BRAND.facebook.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/85 transition-colors hover:text-white"
                    >
                      Facebook
                    </a>
                  </li>
                  <li>
                    <a
                      href={BRAND.tiktok.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/85 transition-colors hover:text-white"
                    >
                      TikTok
                    </a>
                  </li>
                  <li>
                    <a
                      href={waGeneral}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/85 transition-colors hover:text-white"
                    >
                      {BRAND.whatsappDisplay}
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${BRAND.email}`}
                      className="inline-flex items-center gap-1.5 text-white/85 transition-colors hover:text-white"
                    >
                      <Mail className="h-3.5 w-3.5 opacity-60" />
                      {BRAND.email}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-5 border-t border-white/10 pt-7 text-[14px] text-white/40 sm:flex-row sm:items-center">
            <p>© 2026 {BRAND.name}. Todos los derechos reservados.</p>
            <p className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Lima, Perú · WhatsApp {BRAND.whatsappDisplay}
            </p>
          </div>
        </div>
      </footer>

      {/* ============ INTERACTIVE MODALS ============ */}
      {libraryState.open && (
        <LibraryModal
          initialCat={libraryState.cat}
          initialTag={libraryState.tag}
          onClose={() => setLibraryState((s) => ({ ...s, open: false }))}
          onOpenExperience={(p) => openExperience(p.slug)}
        />
      )}

      {infoTab && <InfoModal tab={infoTab} onClose={() => setInfoTab(null)} onNotify={notify} />}

      {/* Subtle toast feedback */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-[#171717] px-5 py-2.5 text-[14px] text-white shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
        >
          {toast}
        </div>
      )}
    </main>
  );
}
