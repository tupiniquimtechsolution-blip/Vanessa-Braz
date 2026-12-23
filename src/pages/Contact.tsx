import { ArrowUpRight, ChevronRight, Instagram, Phone, Star } from 'lucide-react';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { businessInfo as salon, businessMapsUrl, embeddedMap, businessPhoneUrl, isPublicHandleConfigured, isWhatsAppConfigured } from '../lib/data';

export default function Contact() {
  const { google } = salon;
  const links = [
    {
      title: 'WhatsApp', detail: 'Conversar com a Vanessa', icon: <WhatsAppIcon />,
      href: isWhatsAppConfigured(salon.whatsapp) && `https://wa.me/${salon.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de informações e de agendar um horário.')}`,
    },
    {
      title: 'Instagram', detail: salon.instagram, icon: <Instagram size={22} />,
      href: isPublicHandleConfigured(salon.instagram) && salon.instagramUrl,
    },
    { title: 'Telefone', detail: salon.phone, icon: <Phone size={21} />, href: businessPhoneUrl },
  ];

  return (
    <div className="contact-page">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="contact-top">
          <div>
            <p className="salon-kicker">Contato</p>
            <h1 className="salon-title">Fale com a <em>Vanessa</em></h1>
            <p className="mt-4 max-w-sm text-[#665b60]">Quer saber o valor de um serviço ou combinar um horário? Escolha como prefere conversar.</p>
          </div>
          <nav aria-label="Canais de contato" className="grid gap-3">
            {links.map(({ title, detail, icon, href }) => href && (
              <a key={title} href={href} target={href === businessPhoneUrl ? undefined : '_blank'}
                rel="noopener noreferrer" className="contact-link" data-channel={title}>
                <span>{icon}</span>
                <span><strong>{title}</strong><small>{detail}</small></span>
                <ChevronRight size={19} aria-hidden />
              </a>
            ))}
          </nav>
        </div>
        <section className="visit" aria-labelledby="visit-title">
          <h2 id="visit-title" className="text-4xl sm:text-5xl">Venha nos Conhecer</h2>
          <div className="visit-grid">
            <div>
              <h3 className="text-2xl">Vanessa Braz</h3>
              <address className="mt-2 not-italic">
                <a href={businessMapsUrl} target="_blank" rel="noopener noreferrer">
                  {salon.address}<br />{salon.city} – {salon.state} · {salon.cep} <ArrowUpRight className="inline" size={15} aria-hidden />
                </a>
                <a className="mt-2 block" href={businessPhoneUrl}>{salon.phone}</a>
              </address>
              <dl className="visit-hours">
                {google.hours.map(([label, hours]) => <div key={label}><dt>{label}</dt><dd>{hours}</dd></div>)}
              </dl>
              <a className="google-rating" href={google.url} target="_blank" rel="noopener noreferrer">
                <strong>{google.rating.toFixed(1).replace('.', ',')}</strong>
                <span className="flex" aria-hidden>{Array.from({ length: 5 }, (_, i) =>
                  <Star key={i} size={16} fill={i < Math.round(google.rating) ? 'currentColor' : 'none'} />)}</span>
                <span>{google.reviews} avaliações no Google <ArrowUpRight className="inline" size={15} aria-hidden /></span>
              </a>
              <p className="mt-1 text-xs text-[#675c60]">Dados da ficha consultados em {google.checked}.</p>
            </div>
            <iframe loading="lazy" title="Mapa do salão Vanessa Braz no Tatuapé" src={embeddedMap}
              allowFullScreen referrerPolicy="no-referrer" />
          </div>
        </section>
      </div>
    </div>
  );
}
