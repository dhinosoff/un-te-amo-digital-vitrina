import { useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Mail,
  MessageCircle,
  Search,
  X,
} from 'lucide-react';
import {
  BRAND,
  buildWhatsAppUrl,
  FAQ_ITEMS,
  PRODUCTS,
  type ProductCategory,
  type ProductItem,
} from '../data/products';
import { MacBookFrame } from './MacBookFrame';

interface OverlayShellProps {
  title: string;
  subtitle?: string;
  onClose: () => void;
  wide?: boolean;
  children: React.ReactNode;
}

function OverlayShell({ title, subtitle, onClose, wide, children }: OverlayShellProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
    >
      <div
        data-lenis-prevent
        className={`relative flex max-h-[90vh] w-full flex-col overflow-hidden rounded-[22px] border border-white/10 bg-[#171717] text-white shadow-[0_32px_100px_rgba(0,0,0,0.65)] ${
          wide ? 'max-w-[1040px]' : 'max-w-[540px]'
        }`}
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-white/10 px-6 py-5">
          <div>
            <h2 className="text-[22px] font-medium tracking-[-0.03em]">{title}</h2>
            {subtitle && <p className="mt-1 text-[14px] text-white/45">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/80 transition hover:bg-white/[0.12] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="overflow-y-auto px-6 py-5">{children}</div>
      </div>
    </div>
  );
}

interface LibraryModalProps {
  initialCat: ProductCategory | 'all';
  initialTag: string;
  onClose: () => void;
  onOpenExperience: (p: ProductItem) => void;
}

export function LibraryModal({
  initialCat,
  initialTag,
  onClose,
  onOpenExperience,
}: LibraryModalProps) {
  const [cat, setCat] = useState<ProductCategory | 'all'>(initialCat);
  const [tag, setTag] = useState<string>(initialTag);
  const [query, setQuery] = useState('');

  const availableTags = [
    { id: 'all', label: 'Todas' },
    { id: 'amor', label: 'Amor' },
    { id: 'aniversario', label: 'Aniversario' },
    { id: 'cumpleaños', label: 'Cumpleaños' },
    { id: 'flores', label: 'Flores' },
    { id: '3d', label: '3D' },
    { id: 'oscuro', label: 'Oscuro' },
    { id: 'celebración', label: 'Celebración' },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (cat !== 'all' && p.cat !== cat) return false;
      if (tag !== 'all' && tag && !p.tags.includes(tag)) return false;
      if (q && !`${p.name} ${p.pitch} ${p.tags.join(' ')}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [cat, tag, query]);

  return (
    <OverlayShell
      title={`Catálogo de ${BRAND.name}`}
      subtitle={`${filtered.length} diseños disponibles · personalizados para ti`}
      onClose={onClose}
      wide
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5 rounded-full bg-white/[0.05] p-1">
          {(
            [
              { id: 'all', label: 'Todo el catálogo' },
              { id: 'experiencias', label: 'Experiencias Express' },
              { id: 'ediciones', label: 'Ediciones a Medida' },
            ] as const
          ).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition ${
                cat === c.id ? 'bg-white text-[#141414]' : 'text-white/65 hover:text-white'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <label className="relative block sm:w-[260px]">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar ocasión o diseño..."
            className="w-full rounded-full border border-white/10 bg-[#121212] py-2 pl-10 pr-4 text-[14px] text-white placeholder:text-white/35 focus:border-white/30 focus:outline-none"
          />
        </label>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {availableTags.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTag(t.id)}
            className={`rounded-full border px-3 py-1 text-[12px] transition ${
              tag === t.id || (!tag && t.id === 'all')
                ? 'border-white bg-white/15 text-white'
                : 'border-white/10 text-white/50 hover:border-white/25 hover:text-white/80'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[16px] border border-dashed border-white/15 py-16 text-center text-white/50">
          No hay diseños que coincidan con tu búsqueda.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => {
            const cardBody = (
              <>
                <MacBookFrame product={p} />
                <div className="mt-4 px-1">
                  <h3 className="text-[17px] font-medium tracking-[-0.03em]">{p.name}</h3>
                  <p className="mt-1 line-clamp-2 text-[13px] leading-snug text-white/45">{p.pitch}</p>
                </div>
              </>
            );
            const cardClass =
              'group flex flex-col rounded-[16px] border border-white/10 bg-[#1e1e1e] p-3 pb-4 text-left transition duration-300 hover:-translate-y-0.5 hover:border-white/20';

            if (p.experienceUrl) {
              return (
                <a
                  key={p.slug}
                  href={p.experienceUrl}
                  data-experience-slug={p.slug}
                  className={cardClass}
                >
                  {cardBody}
                </a>
              );
            }

            return (
              <div
                key={p.slug}
                data-experience-slug={p.slug}
                onClick={() => onOpenExperience(p)}
                className={cardClass}
              >
                {cardBody}
              </div>
            );
          })}
        </div>
      )}
    </OverlayShell>
  );
}

interface InfoModalProps {
  tab: 'como-funciona' | 'faq' | 'nosotros' | 'contacto' | 'legal';
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export function InfoModal({ tab, onClose, onNotify }: InfoModalProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState('');
  const [occasion, setOccasion] = useState('Aniversario');
  const [msg, setMsg] = useState('');
  const [readyWaUrl, setReadyWaUrl] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const titles: Record<typeof tab, { t: string; s: string }> = {
    'como-funciona': {
      t: 'Cómo funciona',
      s: 'Tu sorpresa digital personalizada en tres pasos simples.',
    },
    faq: {
      t: 'Preguntas frecuentes',
      s: 'Entregas, personalización, códigos QR y revisiones.',
    },
    nosotros: {
      t: `Sobre ${BRAND.name}`,
      s: 'Creamos regalos digitales memorables para celebrar a quienes más quieres.',
    },
    contacto: {
      t: 'Contacto y redes',
      s: `Escríbenos directamente o síguenos como ${BRAND.name}.`,
    },
    legal: {
      t: 'Condiciones y privacidad',
      s: `Información comercial de ${BRAND.name}.`,
    },
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND.email);
    } catch {
      // ignore if clipboard unavailable
    }
    setCopiedEmail(true);
    onNotify(`Correo copiado: ${BRAND.email}`);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <OverlayShell title={titles[tab].t} subtitle={titles[tab].s} onClose={onClose}>
      {tab === 'como-funciona' && (
        <ol className="grid gap-4 text-[14px] leading-relaxed text-white/75">
          <li className="rounded-[14px] border border-white/10 bg-[#121212] p-4">
            <b className="block text-white">1. Elige el estilo de sorpresa</b>
            Explora el carrusel 3D, las Experiencias Express o nuestras Ediciones a Medida según la ocasión.
          </li>
          <li className="rounded-[14px] border border-white/10 bg-[#121212] p-4">
            <b className="block text-white">2. Envíanos tus recuerdos por WhatsApp</b>
            Al {BRAND.whatsappDisplay} nos compartes nombres, fotos, tu canción favorita y el mensaje que deseas dedicar.
          </li>
          <li className="rounded-[14px] border border-white/10 bg-[#121212] p-4">
            <b className="block text-white">3. Recibe el enlace y código QR listos</b>
            Te enviamos una vista previa para aprobar y luego tu sorpresa lista para compartir o imprimir en segundos.
          </li>
        </ol>
      )}

      {tab === 'faq' && (
        <div className="divide-y divide-white/10">
          {FAQ_ITEMS.map((item, idx) => (
            <div key={item.q} className="py-3.5">
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="flex w-full items-center justify-between gap-4 text-left text-[15px] font-medium text-white"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-white/50 transition-transform ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <p className="mt-2.5 text-[14px] leading-relaxed text-white/55">{item.a}</p>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === 'nosotros' && (
        <div className="grid gap-4 text-[15px] leading-relaxed text-white/75">
          <p>
            En <b className="text-white">{BRAND.name}</b> transformamos tus palabras, fotografías y fechas
            importantes en páginas interactivas diseñadas con estética editorial, animaciones fluidas y
            máximo cuidado en cada detalle.
          </p>
          <p>
            Atendemos pedidos personalizados para todo el Perú y Latinoamérica por WhatsApp en{' '}
            <span className="text-white">{BRAND.whatsappDisplay}</span> y nos encuentras en Instagram,
            Facebook y TikTok como <b className="text-white">{BRAND.name}</b>.
          </p>
        </div>
      )}

      {tab === 'contacto' && (
        <div className="grid gap-5">
          <div className="grid gap-2.5 sm:grid-cols-2">
            <a
              href={buildWhatsAppUrl(`Hola ${BRAND.name}, deseo hacer una consulta.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-[14px] border border-white/15 bg-[#121212] p-3.5 transition hover:border-white/30"
            >
              <MessageCircle className="h-5 w-5 text-emerald-400 shrink-0" />
              <div className="min-w-0">
                <p className="text-[12px] text-white/45">WhatsApp directo</p>
                <p className="truncate text-[14px] font-medium text-white">{BRAND.whatsappDisplay}</p>
              </div>
            </a>

            <div className="flex items-center gap-2 rounded-[14px] border border-white/15 bg-[#121212] p-3.5 transition hover:border-white/30">
              <a
                href={`mailto:${BRAND.email}`}
                className="flex min-w-0 flex-1 items-center gap-3 text-left"
              >
                <Mail className="h-5 w-5 shrink-0 text-white/75" />
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] text-white/45">Correo comercial</p>
                  <p className="truncate text-[14px] font-medium text-white">{BRAND.email}</p>
                </div>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copiar correo electrónico"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 text-white/55 transition hover:bg-white/10 hover:text-white"
              >
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href={BRAND.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-[13px] text-white/85 transition hover:bg-white/[0.1]"
            >
              Instagram: {BRAND.instagram.handle}
            </a>
            <a
              href={BRAND.facebook.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-[13px] text-white/85 transition hover:bg-white/[0.1]"
            >
              Facebook: {BRAND.facebook.handle}
            </a>
            <a
              href={BRAND.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-[13px] text-white/85 transition hover:bg-white/[0.1]"
            >
              TikTok: {BRAND.tiktok.handle}
            </a>
          </div>

          {readyWaUrl ? (
            <div className="grid gap-3 border-t border-white/10 pt-4 text-center">
              <div className="rounded-[14px] border border-emerald-500/30 bg-emerald-500/10 p-4">
                <p className="text-[15px] font-medium text-emerald-300">Mensaje preparado</p>
                <p className="mt-1 text-[13px] text-white/60">
                  Pulsa el botón para enviarlo directamente a nuestro WhatsApp.
                </p>
              </div>
              <a
                href={readyWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-[46px] items-center justify-center gap-2 rounded-full bg-white text-[14px] font-medium text-[#141414] transition hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                Abrir en WhatsApp
              </a>
              <button
                type="button"
                onClick={() => setReadyWaUrl(null)}
                className="text-[13px] text-white/50 hover:text-white"
              >
                Editar mensaje
              </button>
            </div>
          ) : (
            <form
              className="grid gap-3 border-t border-white/10 pt-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (!name.trim() || !msg.trim()) {
                  onNotify('Completa tu nombre y tu mensaje.');
                  return;
                }
                const url = buildWhatsAppUrl(
                  `Hola ${BRAND.name}, soy ${name.trim()}. Motivo: ${occasion}.\n${msg.trim()}`,
                );
                setReadyWaUrl(url);
                onNotify('Tu mensaje está listo para enviar por WhatsApp');
              }}
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Tu nombre"
                  className="rounded-[12px] border border-white/15 bg-[#121212] px-4 py-2.5 text-[14px] text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none"
                />
                <select
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="rounded-[12px] border border-white/15 bg-[#121212] px-4 py-2.5 text-[14px] text-white focus:border-white/40 focus:outline-none"
                >
                  <option value="Aniversario">Aniversario</option>
                  <option value="Cumpleaños">Cumpleaños</option>
                  <option value="Carta de amor">Carta de amor</option>
                  <option value="Propuesta">Propuesta especial</option>
                  <option value="Graduación">Graduación</option>
                  <option value="Otra ocasión">Otra ocasión</option>
                </select>
              </div>
              <textarea
                rows={3}
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Cuéntanos brevemente la sorpresa que tienes en mente..."
                className="rounded-[12px] border border-white/15 bg-[#121212] px-4 py-2.5 text-[14px] text-white placeholder:text-white/30 focus:border-white/40 focus:outline-none"
              />
              <button
                type="submit"
                className="flex h-[46px] items-center justify-center gap-2 rounded-full bg-white text-[14px] font-medium text-[#141414] transition hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                Preparar mensaje para WhatsApp
              </button>
            </form>
          )}
        </div>
      )}

      {tab === 'legal' && (
        <div className="grid gap-3 text-[14px] leading-relaxed text-white/65">
          <p>
            <b className="text-white">Propiedad de marca:</b> {BRAND.name}. Contacto comercial en{' '}
            <a
              href={buildWhatsAppUrl(`Hola ${BRAND.name}, deseo hacer una consulta.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline decoration-white/30 underline-offset-2 hover:decoration-white"
            >
              {BRAND.whatsappDisplay}
            </a>{' '}
            y{' '}
            <a
              href={`mailto:${BRAND.email}`}
              className="text-white underline decoration-white/30 underline-offset-2 hover:decoration-white"
            >
              {BRAND.email}
            </a>
            .
          </p>
          <p>
            <b className="text-white">Privacidad de tus fotos:</b> Los recuerdos, textos y fotografías
            enviados para personalizar tu regalo se utilizan únicamente para construir tu enlace privado y
            nunca se comparten ni publican sin autorización expresa.
          </p>
          <p>
            <b className="text-white">Cambios y revisiones:</b> Cada pedido incluye revisión previa antes
            de la entrega final para asegurar que el nombre, fechas y dedicatorias estén perfectos.
          </p>
        </div>
      )}
    </OverlayShell>
  );
}
