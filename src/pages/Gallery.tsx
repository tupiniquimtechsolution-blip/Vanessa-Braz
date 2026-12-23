import { ArrowRight, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';
import { galleryImages } from '../lib/media';
import { serviceGalleries } from '../lib/service-photos';
import Gallery from '../components/Gallery';

export default function GalleryPage() {
  const waxing = serviceGalleries.find(album => album.slug === 'depilacao');
  return (
    <div className="salon-sections bg-brand-background">
      <section className="salon-grid bg-brand-ink text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-3 text-brand-secondary">
              <Camera size={19} />
              <p className="text-[10px] uppercase tracking-[0.24em]">Portfólio</p>
            </div>
            <h1 className="font-display text-5xl font-light leading-[1.02] md:text-6xl">Cabelos, unhas e depilação</h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
              Toque em uma foto para ampliar. Deslize ou use as setas para ver outros trabalhos.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Gallery images={galleryImages} allowGrid />
          {waxing?.illustrative && (
            <section className="wax-showcase" aria-label="Depilação">
              <div>
                <p className="salon-kicker">Imagens ilustrativas</p>
                <h2 className="salon-title">Depilação</h2>
                <Link to="/servicos/depilacao">Escolher áreas <ArrowRight size={17} /></Link>
              </div>
              <Gallery images={waxing.photos} />
            </section>
          )}

          <div className="mx-auto mt-20 max-w-2xl border-t border-brand-text/10 pt-10 text-center">
            <p className="text-sm leading-relaxed text-brand-muted">
              Gostou de um resultado? Leve a foto como referência e converse com a Vanessa sobre o que você tem em mente.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/agendar"
                className="inline-flex items-center justify-center gap-2 bg-brand-wine px-7 py-4 text-sm font-medium text-white transition hover:bg-brand-accent"
              >
                Agendar horário <ArrowRight size={16} />
              </Link>
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 border border-brand-text/15 px-7 py-4 text-sm text-brand-text transition hover:border-brand-wine hover:text-brand-wine"
              >
                Voltar ao início
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
