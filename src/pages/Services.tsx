import { Link, Navigate, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Instagram, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';
import Gallery from '../components/Gallery';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { serviceGalleries } from '../lib/service-photos';
import { serviceCard } from '../lib/service-cards';
import { loadPublicCatalog } from '../lib/public-catalog';
import { businessInfo, isPublicHandleConfigured, isWhatsAppConfigured } from '../lib/data';
import { readChoices, selectionState, selectionQuery, serviceSummary, toggleChoice, type ServiceGroup } from '../lib/service-menu';

export default function Services() {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const [groups, setGroups] = useState<readonly ServiceGroup[]>([]);
  useEffect(() => {
    void loadPublicCatalog().then(catalog => setGroups(catalog.groups));
  }, []);

  const selected = readChoices(params, useLocation().state);
  const state = selectionState(selected);
  const query = selectionQuery(selected);
  const suffix = query ? '?' + query : '';
  const group = groups.find(item => item.slug === slug);
  const whatsappUrl = isWhatsAppConfigured(businessInfo.whatsapp)
    ? `https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de conhecer os serviços do salão.')}`
    : null;

  if (!groups.length) return <div role="status" className="p-8">Carregando serviços…</div>;
  if (slug && !group) return <Navigate state={state} to={'/servicos' + suffix} replace />;
  if (group) {
    const others = groups.filter(item => item.slug !== group.slug);
    return (
      <div className="service-detail mx-auto max-w-[1392px] px-4 sm:px-8">
        <Link state={state} to={'/servicos' + suffix} className="inline-flex min-h-11 items-center gap-2 text-sm text-brand-wine hover:underline">
          <ArrowLeft size={17} /> Todos os serviços
        </Link>
        <div className="service-spread">
          <div>
            <p className="salon-kicker">Serviços</p>
            <h1 className="salon-title">{group.title}</h1>
            <p className="mt-3 text-[#4f4147]">Escolha um ou mais serviços para o mesmo horário.</p>
            {group.sections.length > 1 && (
              <nav className="section-jumps" aria-label="Ir para uma seção">
                {group.sections.map((section, i) => (
                  <button key={section.title} onClick={() => document.getElementById('section-' + i)?.focus()}>
                    {section.title}
                  </button>
                ))}
              </nav>
            )}
            {group.sections.map((section, i) => (
              <fieldset key={section.title} className="service-list">
                <legend className={group.sections.length > 1 ? 'service-heading' : 'sr-only'}
                  id={'section-' + i} tabIndex={-1}>
                  {section.title}
                </legend>
                <div className="service-cards">
                  {section.items.map(item => {
                    const card = serviceCard(item.id);
                    const checked = selected.includes(item);
                    return (
                      <article className="service-card" key={item.id}>
                        <label>
                          <input type="checkbox" checked={checked} aria-label={item.name}
                            aria-describedby={'description-' + item.id}
                            onChange={() => {
                              const next = toggleChoice(selected, item);
                              setParams(selectionQuery(next), { replace: true, state: selectionState(next) });
                            }} />
                          <span className="card-photo">
                            <img src={card.src} alt="" loading="lazy" />
                            <small>{card.illustrative ? 'Imagem ilustrativa' : 'Acervo do salão'}</small>
                          </span>
                          <span className="card-copy">
                            <span className="card-name">{item.name}</span>
                            <span id={'description-' + item.id} className="card-description">{card.description}</span>
                            <span className="card-action" aria-hidden="true">
                              {checked ? <Check size={17} /> : <Plus size={17} />}
                              {checked ? 'Selecionado' : 'Selecionar'}
                            </span>
                          </span>
                        </label>
                      </article>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>
          <aside id="resumo" className="selection-summary" tabIndex={-1} aria-label="Seu agendamento">
            <div className="selection-copy">
              <p className="salon-kicker">Sua seleção</p>
              <p className="selection-names" aria-live="polite">{serviceSummary(selected) || 'Selecione um serviço para começar.'}</p>
              <nav className="other-services" aria-label="Combinar serviços">
                {others.map(other => (
                  <Link key={other.slug} state={state} to={'/servicos/' + other.slug + suffix}>
                    Ver também os serviços de {other.title.toLowerCase()} <ArrowRight size={16} aria-hidden />
                  </Link>
                ))}
              </nav>
              {selected.length ? (
                <Link state={state} to={'/agendar' + suffix} className="booking-send">Agendar <ArrowRight size={17} /></Link>
              ) : <button className="booking-send" disabled>Agendar <ArrowRight size={17} /></button>}
              <p className="mt-3 text-sm text-[#56464c]">Após o agendamento, a Vanessa informa os valores pelo WhatsApp.</p>
            </div>
          </aside>
        </div>
        {selected.length > 0 && (
          <button className="jump-summary" onClick={() => document.getElementById('resumo')?.focus()}>
            Ver seleção ({selected.length}) <ArrowRight size={16} />
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 md:pt-14 lg:px-8">
      <p className="salon-kicker">Serviços</p>
      <h1 className="salon-title mb-4">Cabelos, unhas <em>e depilação</em></h1>
      <p className="max-w-2xl text-lg leading-relaxed text-[#514449]">
        Deslize para ver mais trabalhos. Toque no painel para escolher os serviços.
      </p>
      <div className="service-panels mt-8 grid gap-10 md:mt-10">
        {serviceGalleries.map(({ category, photos, slug, illustrative }) => {
          const to = '/servicos/' + slug + suffix;
          return (
            <article key={category} className="min-w-0">
              <Gallery images={photos} service={category} to={to} state={state} />
              <Link state={state} to={to} className="service-line">
                Ver serviços de {category.toLowerCase()} <ArrowRight size={18} />
              </Link>
              {illustrative && <p className="illustration-note mt-2">Imagens ilustrativas</p>}
            </article>
          );
        })}
      </div>
      <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {whatsappUrl && (
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-brand-wine px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-primary">
            <WhatsAppIcon size={19} /> Consultar no WhatsApp
          </a>
        )}
        {isPublicHandleConfigured(businessInfo.instagram) && (
          <a href={businessInfo.instagramUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-brand-text/25 px-6 py-3.5 text-sm text-brand-text transition hover:border-brand-wine hover:text-brand-wine">
            <Instagram size={17} /> Ver Instagram
          </a>
        )}
        <Link to="/galeria" className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm text-brand-wine">
          Ver portfólio <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
