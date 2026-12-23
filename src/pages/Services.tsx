import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Instagram, MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { formatCurrency } from '../lib/store';
import Gallery from '../components/Gallery';
import { serviceGalleries } from '../lib/service-photos';
import type { CatalogService } from '../lib/catalog';
import { loadPublicCatalog } from '../lib/public-catalog';
import { businessInfo, isPublicHandleConfigured, isWhatsAppConfigured } from '../lib/data';

export default function Services() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [services, setServices] = useState<CatalogService[]>([]);

  useEffect(() => {
    void loadPublicCatalog().then((catalog) => setServices(catalog.services));
  }, []);

  const categories = [...new Set(services.map((item) => item.category))];
  const filteredServices = activeCategory === 'all'
    ? services
    : services.filter((item) => item.category === activeCategory);

  const whatsappUrl = isWhatsAppConfigured(businessInfo.whatsapp)
    ? `https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de conhecer os serviços disponíveis, valores e horários.')}`
    : null;

  return (
    <div>
      <section className="pt-10 md:pt-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="salon-kicker">Serviços</p>
            <h1 className="salon-title mb-4">
              Cabelos <em>e unhas</em>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-brand-muted">
              Deslize para ver mais trabalhos. Toque em uma foto para ampliar.
            </p>
          </div>
        </div>
      </section>

      {services.length > 0 && (
        <section className="sticky top-[var(--nav-space)] z-40 border-b border-brand-surface bg-white/95 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="scrollbar-hide flex items-center gap-1 overflow-x-auto py-4">
              <button
                onClick={() => setActiveCategory('all')}
                className={`whitespace-nowrap px-4 py-2 text-sm font-medium transition-colors ${
                  activeCategory === 'all'
                    ? 'border-b-2 border-brand-text text-brand-text'
                    : 'text-brand-muted hover:text-brand-text'
                }`}
              >
                Todos
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`whitespace-nowrap px-4 py-2 text-sm font-medium transition-colors ${
                    activeCategory === cat
                      ? 'border-b-2 border-brand-text text-brand-text'
                      : 'text-brand-muted hover:text-brand-text'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="pt-8 pb-16 md:pt-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {filteredServices.length === 0 ? (
            <div>
              <div className="grid gap-12 lg:grid-cols-2 lg:gap-10">
                {serviceGalleries.map(({ category, photos }) => (
                  <article key={category} className="min-w-0">
                    <Gallery images={photos} service={category} />
                    <Link to={'/agendar?area=' + category.toLowerCase()}
                      className="mt-4 flex min-h-12 items-center justify-between gap-2 border-b border-brand-rose py-2 text-brand-wine hover:border-brand-wine">
                      Consultar horário para {category.toLowerCase()} <ArrowRight size={18} />
                    </Link>
                  </article>
                ))}
              </div>
              <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                {whatsappUrl && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-brand-wine px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-primary"
                  >
                    <MessageCircle size={17} /> Consultar no WhatsApp
                  </a>
                )}
                {isPublicHandleConfigured(businessInfo.instagram) && (
                  <a
                    href={businessInfo.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-brand-text/15 px-6 py-3.5 text-sm text-brand-text transition hover:border-brand-wine hover:text-brand-wine"
                  >
                    <Instagram size={17} /> Ver Instagram
                  </a>
                )}
                <Link to="/galeria" className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm text-brand-wine">
                  Ver portfólio <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-brand-surface">
              {filteredServices.map((service) => (
                <div
                  key={service.id}
                  className="group grid items-center gap-6 py-10 md:grid-cols-12 md:gap-12 md:py-14"
                >
                  {service.image && <div className="order-2 md:order-1 md:col-span-4">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                        loading="lazy"
                      />
                    </div>
                  </div>}
                  <div className="order-1 md:order-2 md:col-span-7">
                    <span className="mb-3 block text-xs uppercase tracking-wider text-brand-accent">{service.category}</span>
                    <h2 className="mb-4 font-display text-2xl font-light text-brand-text md:text-3xl lg:text-4xl">{service.name}</h2>
                    <p className="mb-6 max-w-lg leading-relaxed text-brand-muted">{service.description}</p>
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
                      <div className="flex items-center gap-6">
                        <span className="text-2xl font-light text-brand-text">{formatCurrency(service.price)}</span>
                        <span className="flex items-center gap-1 text-sm text-brand-muted"><Clock size={14} /> {service.duration} min</span>
                      </div>
                      <Link
                        to={`/agendar?service=${service.id}`}
                        className="group/link inline-flex items-center gap-2 text-sm font-medium text-brand-text underline underline-offset-4 transition-colors hover:text-brand-primary"
                      >
                        Agendar este serviço
                        <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
