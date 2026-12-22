import { useEffect, useRef } from 'react';
import { STRIP_CARDS } from '../data/products';

const RING_TILES = Array.from(
  { length: 24 },
  (_, i) => STRIP_CARDS[i % STRIP_CARDS.length],
);

interface RingCarouselProps {
  onSelectTile: (slug: string) => void;
}

export function RingCarousel({ onSelectTile }: RingCarouselProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const wheelRef = useRef<HTMLDivElement | null>(null);
  const onSelectRef = useRef(onSelectTile);
  onSelectRef.current = onSelectTile;

  useEffect(() => {
    const mount = mountRef.current;
    const wheel = wheelRef.current;
    if (!mount || !wheel) return;

    const N = RING_TILES.length;
    const step = 360 / N;
    const tiles = Array.from(wheel.children) as HTMLDivElement[];

    let cx = 0;
    let cy = 0;
    let lastY = window.scrollY;
    let ang = 0;
    let vel = 0;
    let drag: { a: number; t: number; moved: boolean } | null = null;
    let vis = true;
    let raf = 0;
    let last = 0;
    const SPIN = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 5;

    const render = () => {
      wheel.style.transform = `translate(${cx}px,${cy}px) rotate(${ang}deg)`;
    };

    const layout = () => {
      const W = mount.clientWidth;
      const H = mount.clientHeight;
      const R = Math.min(W * 0.46, H * 0.86);
      const T = Math.max(90, Math.min(240, ((2 * Math.PI * R) / N) * 1.14));
      cx = W / 2;
      cy = H + T * 0.1 + H * 0.1;
      tiles.forEach((d, i) => {
        d.style.width = `${T}px`;
        d.style.height = `${T}px`;
        d.style.fontSize = `${T}px`;
        d.style.marginLeft = `${-T / 2}px`;
        d.style.marginTop = `${-T / 2}px`;
        d.style.borderRadius = `${T * 0.14}px`;
        d.style.zIndex = String(i);
        d.style.boxShadow = '-5px 0 16px rgba(0,0,0,0.14)';
        d.style.transform = `rotate(${i * step}deg) translateY(${-R}px)`;
      });
      render();
    };

    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const sy = window.scrollY;
      const ds = sy - lastY;
      lastY = sy;
      ang += ds * 0.1;
      if (!drag) {
        vel += (SPIN - vel) * Math.min(1, dt * 1.6);
        ang += vel * dt;
      }
      render();
      if (vis) raf = requestAnimationFrame(loop);
    };

    const wake = () => {
      if (!raf && vis) {
        lastY = window.scrollY;
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };

    const ang0 = (e: PointerEvent) => {
      const r = mount.getBoundingClientRect();
      return (Math.atan2(e.clientY - r.top - cy, e.clientX - r.left - cx) * 180) / Math.PI;
    };

    const onDown = (e: PointerEvent) => {
      drag = { a: ang0(e), t: performance.now(), moved: false };
      mount.setPointerCapture(e.pointerId);
      mount.style.cursor = 'grabbing';
    };

    const onMove = (e: PointerEvent) => {
      if (!drag) return;
      const a = ang0(e);
      let d = a - drag.a;
      if (d > 180) d -= 360;
      if (d < -180) d += 360;
      if (Math.abs(d) > 0.3) drag.moved = true;
      const now = performance.now();
      vel = d / Math.max(0.008, (now - drag.t) / 1000);
      ang += d;
      drag.a = a;
      drag.t = now;
    };

    const onUp = (e: PointerEvent) => {
      if (drag && !drag.moved) {
        const tileEl = (e.target as HTMLElement | null)?.closest('[data-slug]') as HTMLElement | null;
        if (tileEl?.dataset.slug) {
          onSelectRef.current(tileEl.dataset.slug);
        }
      }
      drag = null;
      mount.style.cursor = '';
      vel = Math.max(-240, Math.min(240, vel));
    };

    mount.addEventListener('pointerdown', onDown);
    mount.addEventListener('pointermove', onMove);
    mount.addEventListener('pointerup', onUp);
    mount.addEventListener('pointercancel', onUp);

    const io = new IntersectionObserver((entries) => {
      vis = entries[0].isIntersecting;
      wake();
    });
    io.observe(mount);

    const ro = new ResizeObserver(layout);
    ro.observe(mount);

    layout();
    wake();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mount.removeEventListener('pointerdown', onDown);
      mount.removeEventListener('pointermove', onMove);
      mount.removeEventListener('pointerup', onUp);
      mount.removeEventListener('pointercancel', onUp);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      id="ringMount"
      className="relative h-full w-full cursor-grab touch-pan-y select-none"
    >
      <div
        ref={wheelRef}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 0,
          height: 0,
          willChange: 'transform',
        }}
      >
        {RING_TILES.map((t, i) => (
          <div
            key={`${t.slug}-${i}`}
            data-slug={t.slug}
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              overflow: 'hidden',
              background: '#141414',
              transformOrigin: '50% 50%',
            }}
          >
            <img
              src={t.img}
              alt={t.name}
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: `50% ${Math.round((t.cropY ?? 0.5) * 100)}%` }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
