import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, GalleryHorizontal, LayoutGrid, X } from 'lucide-react';
import type { PortfolioImage } from '../lib/media';

export default function Gallery({ images, service, to, state, allowGrid = false }: { images: PortfolioImage[]; state?: string[] } & (
  | { service: PortfolioImage['category']; to: string; allowGrid?: never }
  | { service?: undefined; to?: undefined; allowGrid?: boolean }
)) {
  const rail = useRef<HTMLDivElement | HTMLAnchorElement | null>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const [grid, setGrid] = useState(allowGrid);
  const [active, setActive] = useState(0);
  const [range, setRange] = useState({ first: 0, last: 0 });

  useEffect(() => {
    const track = rail.current;
    if (!track || grid) return;
    const measure = () => {
      const frame = track.getBoundingClientRect();
      const visible = Array.from(track.children).flatMap((child, i) => {
        const rect = child.getBoundingClientRect();
        return rect.left >= frame.left - 1 && rect.right <= frame.right + 1 ? [i] : [];
      });
      if (visible.length) {
        const first = visible[0];
        const last = visible[visible.length - 1];
        setRange((old) => old.first === first && old.last === last ? old : { first, last });
      }
    };
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    track.addEventListener('scroll', measure, { passive: true });
    measure();
    return () => {
      track.removeEventListener('scroll', measure);
      observer.disconnect();
    };
  }, [images, grid]);

  function move(step: number) {
    const track = rail.current;
    if (!track) return;
    const positions = [...new Set(Array.from(track.children, (node) =>
      Math.min((node as HTMLElement).offsetLeft, track.scrollWidth - track.clientWidth)))];
    const left = step > 0
      ? positions.find(x => x > track.scrollLeft + 2) ?? 0
      : positions.slice().reverse().find(x => x < track.scrollLeft - 2) ?? positions[positions.length - 1];
    track.scrollTo({ left });
  }

  function advance(step: number) {
    setActive((index) => (index + step + images.length) % images.length);
  }

  if (!images.length) return null;
  return (
    <section className={service ? 'service-album' : undefined}
      aria-label={service ? 'Trabalhos de ' + service : 'Galeria de trabalhos'} aria-roledescription={grid ? undefined : 'carrossel'}>
      {allowGrid && (
        <div className="portfolio-toolbar">
          <span>{images.length} fotos</span>
          <div role="group" aria-label="Visualização da galeria">
            <button aria-pressed={grid} onClick={() => setGrid(true)}><LayoutGrid size={16} aria-hidden /> Grade</button>
            <button aria-pressed={!grid} onClick={() => setGrid(false)}><GalleryHorizontal size={17} aria-hidden /> Carrossel</button>
          </div>
        </div>
      )}
      {!grid && (
        <div className="mb-4 flex items-center gap-2 text-brand-wine">
          {service && <h2 className="mr-auto font-display text-3xl text-brand-text">{service}</h2>}
          <span className="gallery-count mr-auto text-sm tabular-nums" aria-live="polite" aria-atomic="true">
            {range.first + 1}{range.last !== range.first && `–${range.last + 1}`} de {images.length}
          </span>
          <button className="gallery-arrow" onClick={() => move(-1)} aria-label="Foto anterior">
            <ChevronLeft aria-hidden />
          </button>
          <button className="gallery-arrow" onClick={() => move(1)} aria-label="Próxima foto">
            <ChevronRight aria-hidden />
          </button>
        </div>
      )}
      {service ? (
        <Link ref={node => { rail.current = node; }} state={state} to={to} aria-label={'Ver serviços de ' + service.toLowerCase()}
          className="photo-rail scrollbar-hide" onKeyDown={event => {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            event.preventDefault();
            move(event.key === 'ArrowLeft' ? -1 : 1);
          }}>
          {images.map(image => (
            <span key={image.src} className="hair-card relative overflow-hidden bg-brand-surface">
              <img src={image.src} alt={image.alt} loading="lazy" draggable={false} className="size-full object-cover" />
            </span>
          ))}
        </Link>
      ) : (
        <>
          <div ref={node => { rail.current = node; }} className={grid ? 'portfolio-grid' : 'photo-rail scrollbar-hide'} onKeyDown={(event) => {
            const step = event.key === 'ArrowLeft' ? -1
              : event.key === 'ArrowRight' ? 1 : 0;
            if (!step) return;
            event.preventDefault();
            const items = Array.from(event.currentTarget.querySelectorAll('button'));
            const next = (items.indexOf(event.target as HTMLButtonElement) + step + items.length) % items.length;
            items[next].focus({ preventScroll: true });
            items[next].scrollIntoView({ block: 'nearest', inline: 'nearest' });
          }}>
            {images.map((image, i) => (
              <button key={image.src} data-category={image.category}
                className={`hair-card relative overflow-hidden bg-brand-surface ${grid ? '' : 'aspect-[4/5]'}`}
                aria-label={`Ampliar foto ${i + 1} de ${images.length}, ${image.alt}`}
                aria-haspopup="dialog"
                onClick={(event) => {
                  event.currentTarget.focus({ preventScroll: true });
                  setActive(i);
                  modal.current?.showModal();
                }}>
                <img src={image.src} alt={image.alt} loading="lazy" className="size-full object-cover" />
              </button>
            ))}
          </div>
          <dialog ref={modal} className="photo-dialog" aria-label="Foto ampliada"
            onClick={(event) => { if (event.target === event.currentTarget) modal.current?.close(); }}
            onKeyDown={(event) => {
              if (event.key === 'ArrowRight') advance(1);
              if (event.key === 'ArrowLeft') advance(-1);
            }}>
            <button className="absolute right-3 top-2 p-3" aria-label="Fechar" onClick={() => modal.current?.close()}>
              <X aria-hidden />
            </button>
            <img src={images[active].src} alt={images[active].alt} draggable={false}
              className="min-h-0 w-full flex-1 object-contain [touch-action:pan-y_pinch-zoom]"
              onPointerDown={(event) => {
                start.current = event.isPrimary ? { x: event.clientX, y: event.clientY } : null;
                event.currentTarget.setPointerCapture(event.pointerId);
              }}
              onPointerCancel={() => { start.current = null; }}
              onPointerUp={(event) => {
                if (!start.current) return;
                const dx = event.clientX - start.current.x;
                const dy = event.clientY - start.current.y;
                start.current = null;
                if (Math.abs(dx) > Math.max(42, Math.abs(dy))) advance(dx < 0 ? 1 : -1);
              }} />
            <div className="flex shrink-0 items-center justify-center gap-6 pt-4">
              <button className="gallery-arrow" aria-label="Imagem anterior" onClick={() => advance(-1)}>
                <ChevronLeft aria-hidden />
              </button>
              <span className="text-sm tabular-nums" aria-live="polite" aria-atomic="true">
                {active + 1} de {images.length}<span className="sr-only">, {images[active].alt}</span>
              </span>
              <button className="gallery-arrow" aria-label="Próxima imagem" onClick={() => advance(1)}>
                <ChevronRight aria-hidden />
              </button>
            </div>
          </dialog>
        </>
      )}
    </section>
  );
}
