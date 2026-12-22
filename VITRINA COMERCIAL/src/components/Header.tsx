import { useEffect, useRef, useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { BRAND, buildWhatsAppUrl, type ProductCategory } from '../data/products';

interface HeaderProps {
  onOpenLibrary: (cat?: ProductCategory | 'all', tag?: string) => void;
  onOpenInfo: (tab: 'como-funciona' | 'faq' | 'nosotros' | 'contacto' | 'legal') => void;
}

export function Header({ onOpenLibrary, onOpenInfo }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (menuOpen) {
          setMenuOpen(false);
          btnRef.current?.focus();
        }
        setSheetOpen(false);
      }
    };
    const mq = window.matchMedia('(min-width: 1024px)');
    const onMq = () => setSheetOpen(false);

    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      clearTimer();
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [menuOpen]);

  useEffect(() => {
    document.documentElement.style.overflow = sheetOpen ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [sheetOpen]);

  const handleMenuKeyDown = (e: React.KeyboardEvent) => {
    if (!menuRef.current) return;
    const items = Array.from(menuRef.current.querySelectorAll<HTMLButtonElement>('[role="menuitem"]'));
    const idx = items.indexOf(document.activeElement as HTMLButtonElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setMenuOpen(true);
      (items[idx + 1] || items[0])?.focus();
    } else if (e.key === 'ArrowUp' && idx >= 0) {
      e.preventDefault();
      (items[idx - 1] || btnRef.current)?.focus();
    }
  };

  const waGeneral = buildWhatsAppUrl(
    `Hola ${BRAND.name}, quisiera información para crear un detalle digital personalizado.`,
  );

  return (
    <header className="relative z-30 flex h-[54px] shrink-0 items-center justify-between px-5 text-[#fff8f5] sm:h-[62px] sm:px-8">
      <a
        href="#hero"
        className="flex shrink-0 items-center gap-3 whitespace-nowrap"
        aria-label="Un Te Amo Digital inicio"
      >
        <span className="text-[20px] font-semibold tracking-[-0.035em] text-[#fff8f5] drop-shadow-[0_1px_12px_rgba(240,174,199,0.28)] sm:text-[23px] lg:text-[25px]">
          Un Te Amo Digital
        </span>
        <span className="hidden h-4 w-px bg-[#f3bfd2]/35 md:block" />
        <span className="hidden text-[14px] text-[#ecd8e1]/75 md:block">{BRAND.shortTagline}</span>
      </a>

      <nav
        className="ml-auto mr-8 hidden items-center gap-7 text-[15px] lg:flex"
        aria-label="Navegación principal"
      >
        <div
          ref={menuRef}
          className="relative"
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse' && window.matchMedia('(hover: hover)').matches) {
              clearTimer();
              setMenuOpen(true);
            }
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === 'mouse') {
              timerRef.current = window.setTimeout(() => setMenuOpen(false), 140);
            }
          }}
          onBlur={(e) => {
            if (menuRef.current && !menuRef.current.contains(e.relatedTarget as Node)) {
              setMenuOpen(false);
            }
          }}
          onKeyDown={handleMenuKeyDown}
        >
          <button
            ref={btnRef}
            type="button"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
            className="flex items-center gap-1.5 whitespace-nowrap text-[#f8eef2]/90 transition-colors hover:text-[#f6bed2]"
          >
            Catálogo
            <ChevronDown
              className={`h-3.5 w-3.5 opacity-60 transition-transform duration-300 ${
                menuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          <div
            role="menu"
            className={`absolute left-1/2 top-full z-50 w-[340px] pt-4 transition duration-200 [transform:translate(-50%,0)] ${
              menuOpen
                ? 'visible translate-y-0 opacity-100'
                : 'pointer-events-none invisible translate-y-1.5 opacity-0'
            }`}
          >
            <div className="rounded-[18px] border border-[#f4c6d7]/20 bg-[#2a153a] p-2.5 shadow-[0_24px_60px_rgba(24,8,38,0.52),inset_0_1px_0_rgba(255,232,240,0.12)]">
              <button
                role="menuitem"
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenLibrary('experiencias');
                }}
                className="flex w-full flex-col rounded-[12px] px-3.5 py-2.5 text-left transition-colors hover:bg-white/[0.06]"
              >
                <span className="text-[14px] font-medium text-white">Experiencias Express</span>
                <span className="mt-0.5 text-[12px] text-white/45">
                  Cartas, ramos QR y detalles listos en 12–24 h
                </span>
              </button>
              <button
                role="menuitem"
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenLibrary('ediciones');
                }}
                className="flex w-full flex-col rounded-[12px] px-3.5 py-2.5 text-left transition-colors hover:bg-white/[0.06]"
              >
                <span className="text-[14px] font-medium text-white">Ediciones a Medida</span>
                <span className="mt-0.5 text-[12px] text-white/45">
                  Historias 3D, propuestas y homenajes familiares
                </span>
              </button>
              <button
                role="menuitem"
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenLibrary('all');
                }}
                className="flex w-full flex-col rounded-[12px] px-3.5 py-2.5 text-left transition-colors hover:bg-white/[0.06]"
              >
                <span className="text-[14px] font-medium text-white">Todo el catálogo</span>
                <span className="mt-0.5 text-[12px] text-white/45">
                  Busca y filtra por ocasión especial
                </span>
              </button>
              <div className="my-2 h-px bg-white/10" />
              <div className="grid grid-cols-2 gap-1">
                <button
                  role="menuitem"
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenLibrary('all', 'amor');
                  }}
                  className="flex flex-col rounded-[10px] px-3 py-2 text-left transition-colors hover:bg-white/[0.06]"
                >
                  <span className="text-[13px] font-medium text-white/90">Amor</span>
                  <span className="text-[11px] text-white/40">Cartas y aniversarios</span>
                </button>
                <button
                  role="menuitem"
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenLibrary('all', 'celebración');
                  }}
                  className="flex flex-col rounded-[10px] px-3 py-2 text-left transition-colors hover:bg-white/[0.06]"
                >
                  <span className="text-[13px] font-medium text-white/90">Celebraciones</span>
                  <span className="text-[11px] text-white/40">Cumpleaños y logros</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <a href="#planes" className="whitespace-nowrap text-[#f8eef2]/90 transition-colors hover:text-[#f6bed2]">
          Demos
        </a>
        <button
          type="button"
          onClick={() => onOpenInfo('como-funciona')}
          className="whitespace-nowrap text-[#f8eef2]/90 transition-colors hover:text-[#f6bed2]"
        >
          Cómo funciona
        </button>
        <button
          type="button"
          onClick={() => onOpenInfo('faq')}
          className="whitespace-nowrap text-[#f8eef2]/90 transition-colors hover:text-[#f6bed2]"
        >
          Preguntas
        </button>
        <button
          type="button"
          onClick={() => onOpenInfo('contacto')}
          className="whitespace-nowrap text-[#f8eef2]/90 transition-colors hover:text-[#f6bed2]"
        >
          Contacto
        </button>
      </nav>

      <div className="hidden shrink-0 items-center lg:flex">
        <a
          href={waGeneral}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#fff6f2] px-4 py-1.5 text-[14px] font-medium text-[#2b143b] transition hover:bg-[#f7d6e2]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          WhatsApp
        </a>
      </div>

      {/* Mobile menu trigger */}
      <button
        type="button"
        aria-expanded={sheetOpen}
        aria-controls="navSheet"
        onClick={() => setSheetOpen((s) => !s)}
        className="rounded-full border border-[#f4c6d7]/35 px-3.5 py-1 text-[13px] font-medium text-[#fff6f2] transition hover:bg-[#f4c6d7]/15 lg:hidden"
      >
        {sheetOpen ? 'Cerrar' : 'Menú'}
      </button>

      {/* Mobile full-screen sheet */}
      {sheetOpen && (
        <div
          id="navSheet"
          className="fixed inset-x-0 bottom-0 top-[54px] z-50 overflow-y-auto bg-[#241133] px-5 pb-10 pt-6 sm:top-[62px] lg:hidden"
        >
          <div className="grid gap-1 border-b border-white/10 pb-6">
            <button
              type="button"
              onClick={() => {
                setSheetOpen(false);
                onOpenLibrary('experiencias');
              }}
              className="flex flex-col rounded-[14px] px-4 py-3 text-left hover:bg-white/[0.06]"
            >
              <span className="text-[18px] font-medium text-white">Experiencias Express</span>
              <span className="text-[13px] text-white/45">Cartas, cumpleaños y ramos QR</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSheetOpen(false);
                onOpenLibrary('ediciones');
              }}
              className="flex flex-col rounded-[14px] px-4 py-3 text-left hover:bg-white/[0.06]"
            >
              <span className="text-[18px] font-medium text-white">Ediciones a Medida</span>
              <span className="text-[13px] text-white/45">Historias 3D y propuestas exclusivas</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSheetOpen(false);
                onOpenLibrary('all');
              }}
              className="flex flex-col rounded-[14px] px-4 py-3 text-left hover:bg-white/[0.06]"
            >
              <span className="text-[18px] font-medium text-white">Todo el catálogo</span>
              <span className="text-[13px] text-white/45">Explora todas las ocasiones</span>
            </button>
          </div>
          <div className="grid gap-1 border-b border-white/10 py-5">
            <a
              href="#planes"
              onClick={() => setSheetOpen(false)}
              className="rounded-[12px] px-4 py-2.5 text-left text-[16px] text-white/85 hover:bg-white/[0.06]"
            >
              Demos
            </a>
            <button
              type="button"
              onClick={() => {
                setSheetOpen(false);
                onOpenInfo('como-funciona');
              }}
              className="rounded-[12px] px-4 py-2.5 text-left text-[16px] text-white/85 hover:bg-white/[0.06]"
            >
              Cómo funciona
            </button>
            <button
              type="button"
              onClick={() => {
                setSheetOpen(false);
                onOpenInfo('faq');
              }}
              className="rounded-[12px] px-4 py-2.5 text-left text-[16px] text-white/85 hover:bg-white/[0.06]"
            >
              Preguntas frecuentes
            </button>
            <button
              type="button"
              onClick={() => {
                setSheetOpen(false);
                onOpenInfo('contacto');
              }}
              className="rounded-[12px] px-4 py-2.5 text-left text-[16px] text-white/85 hover:bg-white/[0.06]"
            >
              Contacto y redes
            </button>
          </div>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href={waGeneral}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-center text-[15px] font-medium text-[#141414]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp {BRAND.whatsappDisplay}
            </a>
            <button
              type="button"
              onClick={() => {
                setSheetOpen(false);
                onOpenLibrary('all');
              }}
              className="rounded-full border border-white/15 px-5 py-3 text-center text-[15px] text-white/90"
            >
              Ver catálogo completo
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
