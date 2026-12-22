import { useCallback, useEffect, useRef, useState } from 'react';

const ARTEMISA_VIDEO_SRC =
  '/assets/aistudio/f8aaa271-33d7-4a58-8002-6b0ef5209d90-video_6d8e7ae0.mp4';

interface PhraseSlide {
  badge: string;
  title: string;
  desc: string;
  isClosing?: boolean;
}

const SLIDES: PhraseSlide[] = [
  {
    badge: '01',
    title: 'ELIGE TU SORPRESA',
    desc: 'Encuentra el detalle digital perfecto para esa persona especial.',
  },
  {
    badge: '02',
    title: 'PERSONALÍZALA A TU MANERA',
    desc: 'Agrega sus nombres, fotos, videos y palabras que salgan de tu corazón.',
  },
  {
    badge: '03',
    title: 'ENVÍA Y SORPRENDE',
    desc: 'Comparte tu creación y convierte un momento especial en un recuerdo inolvidable.',
  },
  {
    badge: '✦',
    title: 'UNA SORPRESA HECHA POR TI',
    desc: 'Un recuerdo para siempre.',
    isClosing: true,
  },
];

interface SparkleSpec {
  left: string;
  top: string;
  size: number;
  dur: string;
  delay: string;
  peak: number;
  star?: boolean;
}

const SPARKLES: SparkleSpec[] = [
  { left: '14%', top: '20%', size: 8, dur: '4.4s', delay: '0.2s', peak: 0.9, star: true },
  { left: '84%', top: '22%', size: 7, dur: '5.1s', delay: '1.9s', peak: 0.85, star: true },
  { left: '62%', top: '76%', size: 6, dur: '4.8s', delay: '3.1s', peak: 0.8, star: true },
  { left: '28%', top: '14%', size: 2.5, dur: '6.2s', delay: '0.6s', peak: 0.6 },
  { left: '49%', top: '18%', size: 2, dur: '5.6s', delay: '2.4s', peak: 0.55 },
  { left: '74%', top: '42%', size: 2.5, dur: '6.8s', delay: '1.1s', peak: 0.5 },
  { left: '38%', top: '74%', size: 2, dur: '5.9s', delay: '2.9s', peak: 0.5 },
  { left: '88%', top: '66%', size: 2.5, dur: '7.1s', delay: '0.4s', peak: 0.6 },
  { left: '20%', top: '64%', size: 2, dur: '6.4s', delay: '3.7s', peak: 0.45 },
];

export function ArtemisaStepsCard() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [active, setActive] = useState(0);
  const [exiting, setExiting] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const exitTimerRef = useRef<number | null>(null);

  const goTo = useCallback(
    (nextIdx: number) => {
      if (nextIdx === active) return;
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
      setExiting(active);
      setActive(nextIdx);
      exitTimerRef.current = window.setTimeout(() => {
        setExiting(null);
      }, 700);
    },
    [active],
  );

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const applyMotionPref = () => {
      if (mq.matches) {
        vid.pause();
        try {
          if (vid.readyState >= 1) {
            vid.currentTime = Math.min(3.8, vid.duration || 3.8);
          }
        } catch {
          // ignore seek error before metadata ready
        }
      } else {
        vid.play().catch(() => {});
      }
    };

    vid.addEventListener('loadedmetadata', applyMotionPref, { once: true });
    mq.addEventListener('change', applyMotionPref);
    applyMotionPref();

    return () => {
      vid.removeEventListener('loadedmetadata', applyMotionPref);
      mq.removeEventListener('change', applyMotionPref);
    };
  }, []);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const id = window.setInterval(() => {
      goTo((active + 1) % SLIDES.length);
    }, 3800);

    return () => window.clearInterval(id);
  }, [active, paused, goTo]);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  return (
    <article
      aria-label="Tu sorpresa en 3 sencillos pasos"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      className="relative flex h-[126px] w-full items-stretch overflow-hidden rounded-[16px] bg-[#040407] text-white sm:h-[132px]"
    >
      {/* Subtle lunar blue/violet glow + faint warm gold ambient behind copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 95% at 18% 50%, rgba(142, 168, 255, 0.14), transparent 72%), radial-gradient(ellipse 42% 65% at 86% 24%, rgba(246, 217, 138, 0.08), transparent 72%)',
        }}
      />

      {/* LADO IZQUIERDO — Personaje Artemisa (~38%) */}
      <div className="relative h-full w-[38%] shrink-0 overflow-hidden bg-black">
        <video
          ref={videoRef}
          src={ARTEMISA_VIDEO_SRC}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="h-full w-full object-cover object-[10%_12%]"
        />
        {/* Seamless blend from video black into card background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#040407]"
        />
      </div>

      {/* LADO DERECHO — Carrusel vertical de frases (arriba → abajo, ~62%) */}
      <div className="relative z-10 flex flex-1 flex-col justify-between overflow-hidden py-3 pl-2.5 pr-5 sm:py-3.5 sm:pl-3 sm:pr-6">
        {/* Golden stardust & delicate sparkles */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {SPARKLES.map((s, idx) =>
            s.star ? (
              <svg
                key={idx}
                viewBox="0 0 16 16"
                width={s.size}
                height={s.size}
                className="artemisa-sparkle absolute"
                style={{
                  left: s.left,
                  top: s.top,
                  ['--tw-dur' as string]: s.dur,
                  ['--tw-delay' as string]: s.delay,
                  ['--tw-peak' as string]: s.peak,
                }}
              >
                <path
                  d="M8 0l1.6 6.4L16 8l-6.4 1.6L8 16l-1.6-6.4L0 8l6.4-1.6z"
                  fill="#fae29c"
                />
              </svg>
            ) : (
              <span
                key={idx}
                className="artemisa-dust absolute rounded-full bg-[#f6d98a]"
                style={{
                  left: s.left,
                  top: s.top,
                  width: `${s.size}px`,
                  height: `${s.size}px`,
                  boxShadow: '0 0 5px rgba(246, 217, 138, 0.7)',
                  ['--tw-dur' as string]: s.dur,
                  ['--tw-delay' as string]: s.delay,
                  ['--tw-peak' as string]: s.peak,
                }}
              />
            ),
          )}
        </div>

        {/* Eyebrow */}
        <header className="relative z-10 flex items-center justify-between gap-2">
          <p className="truncate text-[8.5px] font-medium uppercase tracking-[0.16em] text-[#b9c8ff] sm:text-[9px]">
            Tu sorpresa, en 3 sencillos pasos
          </p>
        </header>

        {/* Vertical top-to-bottom animated phrase slot */}
        <div
          className="relative z-10 flex-1 overflow-hidden"
          aria-live="polite"
          aria-atomic="true"
        >
          {exiting !== null && (
            <div
              key={`exit-${exiting}`}
              aria-hidden="true"
              className="artemisa-slide-exit absolute inset-0 flex flex-col justify-center"
            >
              <SlideBody slide={SLIDES[exiting]} />
            </div>
          )}
          <div
            key={`active-${active}`}
            className="artemisa-slide-enter absolute inset-0 flex flex-col justify-center"
          >
            <SlideBody slide={SLIDES[active]} />
          </div>
        </div>

        {/* Subtle interactive step dots pinned right */}
        <nav
          aria-label="Seleccionar paso"
          className="absolute right-2.5 top-1/2 z-20 flex -translate-y-1/2 flex-col gap-1.5"
        >
          {SLIDES.map((s, idx) => (
            <button
              key={s.badge}
              type="button"
              onClick={() => goTo(idx)}
              aria-label={`Ver paso ${idx + 1}: ${s.title}`}
              aria-current={active === idx ? 'true' : undefined}
              className={`rounded-full transition-all duration-300 ${
                active === idx
                  ? 'h-3 w-1 bg-[#f6d98a] shadow-[0_0_6px_rgba(246,217,138,0.65)]'
                  : 'h-1 w-1 bg-white/25 hover:bg-white/55'
              }`}
            />
          ))}
        </nav>
      </div>
    </article>
  );
}

function SlideBody({ slide }: { slide: PhraseSlide }) {
  return (
    <div className="pr-1">
      <div className="flex items-baseline gap-1.5">
        <span
          className={`shrink-0 font-mono text-[10.5px] font-medium tabular-nums sm:text-[11px] ${
            slide.isClosing ? 'text-[#f6d98a]' : 'text-[#c7d0e6]/80'
          }`}
        >
          {slide.badge}
        </span>
        <h2 className="artemisa-shimmer text-[10.5px] font-semibold uppercase leading-tight tracking-[0.04em] sm:text-[11.5px]">
          {slide.title}
        </h2>
      </div>
      <p
        className={`mt-1 line-clamp-2 text-[10.5px] leading-[1.35] sm:text-[11px] ${
          slide.isClosing ? 'italic text-[#e6d9b8]/90' : 'text-[#c7cddc]/90'
        }`}
      >
        {slide.desc}
      </p>
    </div>
  );
}
