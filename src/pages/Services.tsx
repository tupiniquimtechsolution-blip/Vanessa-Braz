import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Instagram } from 'lucide-react';
import { useEffect, useState } from 'react';
import Gallery from '../components/Gallery';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { serviceGalleries } from '../lib/service-photos';
import { loadPublicCatalog } from '../lib/public-catalog';
import { businessInfo, isPublicHandleConfigured, isWhatsAppConfigured } from '../lib/data';
import { readChoices, selectionQuery, serviceSummary, toggleChoice, type ServiceGroup } from '../lib/service-menu';

export default function Services() {
  const { slug } = useParams();
  const [params, setParams] = useSearchParams();
  const [groups, setGroups] = useState<readonly ServiceGroup[]>([]);
  useEffect(() => {
    void loadPublicCatalog().then(catalog => setGroups(catalog.groups));
  }, []);

  const selected = readChoices(params);
  const query = selectionQuery(selected);
  const suffix = query ? '?' + query : '';
  const group = groups.find(item => item.slug === slug);
  const whatsappUrl = isWhatsAppConfigured(businessInfo.whatsapp)
    ? `https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de conhecer os serviços do salão.')}`
    : null;

  if (!groups.length) return <div role="status" className="p-8">Carregando serviços…</div>;
  if (slug && !group) return <Navigate to={'/servicos' + suffix} replace />;
  if (group) {
    const photos = serviceGalleries.find(album => album.category === group.title)?.photos;
    const other = groups.find(item => item.slug !== group.slug);
    return (
      <div className="service-detail mx-auto max-w-6xl px-4 sm:px-8">
        <Link to={'/servicos' + suffix} className="inline-flex min-h-11 items-center gap-2 text-sm text-brand-wine hover:underline">
          <ArrowLeft size={17} /> Todos os serviços
        </Link>
        <div className="service-spread">
          <div>
            <p className="salon-kicker">Serviços</p>
            <h1 className="salon-title">{group.title}</h1>
            <p className="mt-3 text-[#4f4147]">Escolha um ou mais serviços para o mesmo horário.</p>
            <fieldset className="service-list">
              <legend className="sr-only">Serviços de {group.title.toLowerCase()}</legend>
              {group.items.map(item => (
                <label key={item.id}>
                  <input type="checkbox" checked={selected.includes(item)}
                    onChange={() => setParams(selectionQuery(toggleChoice(selected, item)), { replace: true })} />
                  <span className="check-mark" aria-hidden><Check size={16} /></span>
                  {item.name}
                </label>
              ))}
            </fieldset>
          </div>
          <aside className="selection-summary" aria-label="Seu agendamento">
            {photos?.length ? <div className="selection-photos" aria-hidden>
              {photos.slice(0, 2).map(photo => <img src={photo.src} key={photo.src} alt="" />)}
            </div> : null}
            <div className="selection-copy">
              <p className="salon-kicker">Sua seleção</p>
              <p className="selection-names" aria-live="polite">{serviceSummary(selected) || 'Selecione um serviço para começar.'}</p>
              {other && <Link className="inline-flex min-h-11 items-center gap-2 text-sm text-brand-wine underline underline-offset-4"
                to={'/servicos/' + other.slug + suffix}>Ver também os serviços de {other.title.toLowerCase()} <ArrowRight size={15} /></Link>}
              {selected.length ? (
                <Link to={'/agendar' + suffix} className="booking-send">Agendar <ArrowRight size={17} /></Link>
              ) : <button className="booking-send" disabled>Agendar <ArrowRight size={17} /></button>}
              <p className="mt-3 text-sm text-[#56464c]">Após o agendamento, a Vanessa informa os valores pelo WhatsApp.</p>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 md:pt-14 lg:px-8">
      <p className="salon-kicker">Serviços</p>
      <h1 className="salon-title mb-4">Cabelos <em>e unhas</em></h1>
      <p className="max-w-2xl text-lg leading-relaxed text-[#514449]">
        Deslize para ver mais trabalhos. Toque no painel para escolher os serviços.
      </p>
      <div className="mt-8 grid gap-12 md:mt-10 lg:grid-cols-2 lg:gap-10">
        {serviceGalleries.map(({ category, photos }) => {
          const to = '/servicos/' + category.toLowerCase() + suffix;
          return (
            <article key={category} className="min-w-0">
              <Gallery images={photos} service={category} to={to} />
              <Link to={to} className="service-line">
                Ver serviços de {category.toLowerCase()} <ArrowRight size={18} />
              </Link>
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
