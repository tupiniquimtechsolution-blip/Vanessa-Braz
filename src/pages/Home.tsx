import { attendanceUrl } from '../lib/attendance';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  ChevronUp,
  Instagram,
  MessageCircle,
} from 'lucide-react';
import {
  businessInfo,
  faqItems,
  isPublicHandleConfigured,
  isWhatsAppConfigured,
} from '../lib/data';
import { portfolio } from '../lib/media';
import Gallery from '../components/Gallery';
import type { CatalogService } from '../lib/catalog';
import { loadPublicCatalog } from '../lib/public-catalog';

const { hero, mosaic, pair, strip } = portfolio;

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [services, setServices] = useState<CatalogService[]>([]);

  useEffect(() => {
    void loadPublicCatalog().then((catalog) => setServices(catalog.services));
  }, []);

  const whatsappUrl = isWhatsAppConfigured(businessInfo.whatsapp)
    ? attendanceUrl(businessInfo.whatsapp, 'VBVISITA')
    : null;

  return (
    <div className="salon-sections overflow-hidden bg-brand-background">
      <section className="salon-grid relative bg-brand-surface text-brand-text">
        <div className="salon-hero mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="relative z-10 lg:col-span-6 xl:col-span-5">
            <div className="hero-tag mb-6 inline-flex items-center gap-2 border border-brand-accent/30 bg-brand-accent/10 px-3 py-2 text-[10px] uppercase tracking-[0.24em] text-brand-wine">
              Beleza & Autoestima
            </div>

            <h1 className="max-w-xl font-display text-[clamp(2.5rem,11vw,3rem)] font-light leading-[1.06] text-brand-text sm:text-6xl lg:text-[4rem] xl:text-[4.35rem]">
              Cuidado com presença, identidade e acabamento.
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed text-brand-muted md:text-lg">
              Conheça os serviços de cabelos, unhas e depilação. Escolha o que deseja e combine um horário com a Vanessa.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/agendar"
                className="inline-flex items-center justify-center gap-2 primary-link px-7 py-4 text-sm font-semibold text-brand-primary transition"
              >
                <Calendar size={18} />
                Agendar horário
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/galeria"
                className="inline-flex items-center justify-center gap-2 border border-brand-text/15 px-7 py-4 text-sm font-medium text-brand-muted transition hover:border-brand-accent/60 hover:text-brand-text"
              >
                Ver trabalhos
              </Link>
            </div>
          </div>

          <div className="hero-photos relative lg:col-span-6 lg:col-start-7 xl:col-span-7">
            <div className="salon-panel relative ml-auto max-w-[680px] p-2 sm:p-3">
              <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[5/6] lg:aspect-[4/5] xl:aspect-[5/6]">
                <img
                  src={hero[0].src}
                  alt={hero[0].alt}
                  className="h-full w-full object-cover object-center"
                  fetchPriority="high"
                />
              </div>
            </div>

            {hero[1] && (
              <div className="hero-inset absolute -bottom-5 -left-2 w-[38%] border border-brand-text/10 bg-brand-cream p-1.5 shadow-2xl sm:p-2 lg:-bottom-7 xl:-left-10">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={hero[1].src}
                    alt={hero[1].alt}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="service-intro bg-brand-cream text-brand-text">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[10px] uppercase tracking-[0.26em] text-brand-wine">Serviços</p>
              <h2 className="mt-4 font-display text-4xl font-light md:text-5xl">O que você quer fazer hoje?</h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-brand-muted">
                Escolha os serviços e sugira um horário. A Vanessa informa os valores pelo WhatsApp após o agendamento.
              </p>
            </div>

            <div className="lg:col-span-8">
              {services.length === 0 ? (
                <div className="visit-panel p-7 md:p-10">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-brand-wine">Atendimento</p>
                  <h3 className="mt-3 font-display text-3xl font-light">Monte sua visita</h3>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-brand-muted">
                    Você pode incluir mais de um serviço no mesmo pedido.
                  </p>
                  <nav className="home-menu" aria-label="Categorias de serviços">
                    <Link to="/servicos/cabelos"><span>Cabelos <ArrowRight size={16} aria-hidden /></span></Link>
                    <Link to="/servicos/unhas"><span>Unhas <ArrowRight size={16} aria-hidden /></span></Link>
                    <Link to="/servicos/depilacao"><span>Depilação <ArrowRight size={16} aria-hidden /></span></Link>
                  </nav>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    {whatsappUrl && (
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 primary-link px-6 py-3 text-sm font-semibold text-brand-primary transition"
                      >
                        <MessageCircle size={17} /> Falar no WhatsApp
                      </a>
                    )}
                    <Link
                      to="/servicos"
                      className="inline-flex items-center justify-center gap-2 border border-brand-text/15 px-6 py-3 text-sm text-brand-muted transition hover:border-brand-text/35 hover:text-brand-text"
                    >
                      Ver página de serviços <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="divide-y divide-brand-text/10 border-y border-brand-text/10">
                  {services.slice(0, 5).map((service, index) => (
                    <Link
                      key={service.id}
                      to={`/agendar?service=${service.id}`}
                      className="group grid gap-4 py-6 transition hover:bg-white/[0.025] md:grid-cols-[56px_1fr_auto] md:items-center md:px-4"
                    >
                      <span className="text-xs text-brand-muted">0{index + 1}</span>
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.18em] text-brand-wine">{service.category}</span>
                        <h3 className="mt-1 font-display text-2xl font-light text-brand-text transition group-hover:text-brand-wine">{service.name}</h3>
                        <p className="mt-2 max-w-2xl text-sm text-brand-muted">{service.description}</p>
                      </div>
                      <div className="flex items-center gap-5 text-sm text-brand-muted md:text-right">
                        <span className="text-brand-muted">{service.duration} min</span>
                        <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-cream text-brand-text">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <div className="mb-12 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-brand-wine">Acabamento em foco</p>
              <h2 className="mt-3 max-w-3xl font-display text-4xl font-light md:text-5xl">Detalhes que fazem diferença.</h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-brand-muted">
              Explore os trabalhos do salão e escolha uma referência para a sua próxima visita.
            </p>
          </div>

          <div className="finish-mosaic">
            {mosaic.map(({ src, alt }) => (
              <div key={src} className="hair-card group relative overflow-hidden bg-brand-surface">
                <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Link to="/galeria" className="inline-flex items-center gap-2 border border-brand-text/25 px-7 py-3.5 text-sm transition hover:border-brand-wine hover:bg-brand-surface">
              Abrir portfólio completo <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-brand-surface text-brand-text">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-2">
              {pair.map(({ src, alt }, index) => (
                <div key={src} className={`${index === 1 ? 'mt-12' : ''} aspect-[3/4] overflow-hidden border border-brand-text/10`}>
                  <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center lg:col-span-6 lg:col-start-7">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-brand-wine">Experiência</p>
              <h2 className="mt-4 font-display text-4xl font-light md:text-5xl">Cuidado que começa na escuta e termina no acabamento.</h2>
              <p className="mt-6 text-sm leading-relaxed text-brand-muted md:text-base">
                Quer manter o comprimento, mudar a cor ou experimentar outro acabamento? Conte o que você gosta e o que prefere evitar.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/contato" className="inline-flex items-center gap-2 border border-brand-text/15 px-6 py-3 text-sm text-brand-muted transition hover:border-brand-accent/50 hover:text-brand-text">
                  Falar com a Vanessa <ArrowRight size={16} />
                </Link>
                {isPublicHandleConfigured(businessInfo.instagram) && (
                  <a href={businessInfo.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-3 text-sm text-brand-wine transition hover:text-brand-text">
                    <Instagram size={17} /> Instagram
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-brand-background">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
          <div className="mb-12 flex items-end justify-between gap-6">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-brand-wine">Portfólio</p>
              <h2 className="mt-3 font-display text-4xl font-light md:text-5xl">Resultados selecionados para inspirar seu próximo cuidado.</h2>
            </div>
            <Link to="/galeria" className="hidden items-center gap-2 text-sm text-brand-wine md:inline-flex">
              Ver tudo <ArrowRight size={16} />
            </Link>
          </div>

          <Gallery images={strip} />
        </div>
      </section>

      <section className="faq-section bg-brand-cream">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <p className="text-[10px] uppercase tracking-[0.26em] text-brand-wine">Dúvidas</p>
            <h2 className="mt-3 font-display text-4xl font-light md:text-5xl">Perguntas frequentes</h2>
            <p className="mt-4 text-sm leading-relaxed text-brand-muted">
              Veja como combinar os serviços, confirmar seu horário e consultar as formas de pagamento.
            </p>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <div className="faq-list divide-y divide-brand-text/10 border-y border-brand-text/10">
              {faqItems.map((item, index) => {
                const open = openFaq === index;
                return (
                  <button
                    key={item.question}
                    type="button"
                    onClick={() => setOpenFaq(open ? null : index)}
                    className="w-full py-6 text-left"
                    aria-expanded={open}
                  >
                    <span className="flex items-center justify-between gap-6">
                      <span className="font-display text-xl font-light text-brand-text">{item.question}</span>
                      {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </span>
                    {open && <span className="mt-4 block max-w-2xl text-sm leading-relaxed text-brand-muted">{item.answer}</span>}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="home-end">
        <div className="mx-auto max-w-5xl px-4 py-14 text-center sm:px-6 md:py-24">
          <p className="text-[10px] uppercase tracking-[0.26em] text-brand-wine">Próximo passo</p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-light md:text-5xl">Conheça o portfólio e escolha o canal mais confortável para falar com a Vanessa.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-brand-muted">
            Escolha os serviços que deseja e combine um horário com a Vanessa.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to="/agendar" className="inline-flex items-center gap-2 bg-brand-surface px-7 py-4 text-sm font-semibold text-brand-wine transition hover:bg-brand-cream">
              <Calendar size={18} /> Agendar horário
            </Link>
            {whatsappUrl && (
              <a href={attendanceUrl(businessInfo.whatsapp, 'VBINICIO')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-brand-text/20 px-7 py-4 text-sm text-brand-text transition hover:border-brand-text/45">
                <MessageCircle size={18} /> WhatsApp
              </a>
            )}
            {isPublicHandleConfigured(businessInfo.instagram) && (
              <a href={businessInfo.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-4 text-sm text-brand-muted transition hover:text-brand-text">
                <Instagram size={18} /> Instagram
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
