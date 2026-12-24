import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { Check, Clock, Copy, Instagram, Scissors, Hand, Droplets } from 'lucide-react';
import { businessInfo, isPublicHandleConfigured, isWhatsAppConfigured } from '../lib/data';
import type { CatalogService } from '../lib/catalog';
import { loadPublicCatalog } from '../lib/public-catalog';
import { buildBookingRequestMessage, buildWhatsAppBookingUrl, isValidBookingRequest } from '../lib/booking-request';

import { menu, readChoices, selectionState, selectionQuery, serviceSummary } from '../lib/service-menu';
import BookingCalendar from '../components/BookingCalendar';
import WhatsAppIcon from '../components/WhatsAppIcon';
import { dateLabel, salonClock } from '../lib/calendar';

export default function Booking() {
  const [searchParams] = useSearchParams();
  const choices = readChoices(searchParams, useLocation().state);
  const firstGroup = menu.find(group => group.items.some(item => item.id === choices[0]?.id));
  const [services, setServices] = useState<CatalogService[]>([]);
  const [name, setName] = useState('');
  const [serviceId, setServiceId] = useState('');
  const [manualService, setManualService] = useState(() => {
    if (choices.length) return serviceSummary(choices);
    const area = searchParams.get('area');
    return menu.find(group => group.slug === area)?.title ?? '';
  });
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  useEffect(() => {
    void loadPublicCatalog().then((catalog) => {
      setServices(catalog.services);
      const requested = searchParams.get('service');
      if (!requested || searchParams.has('servico')) return;
      const match = catalog.services.find((item) => item.id === requested || item.slug === requested);
      if (match) setServiceId(match.id);
    });
  }, [searchParams]);

  const selectedService = services.find((item) => item.id === serviceId);
  const serviceName = selectedService?.name || manualService.trim();
  const [now, setNow] = useState(() => salonClock());
  useEffect(() => {
    const refresh = () => setNow(salonClock());
    const timer = window.setInterval(refresh, 15000);
    window.addEventListener('focus', refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('focus', refresh);
    };
  }, []);
  const minDate = now.date;
  const pastTime = date === minDate && time !== '' && time <= now.time;
  const limit = Math.max(160, serviceSummary(choices).length);
  const isComplete = !pastTime && isValidBookingRequest({ name, service: serviceName, date, time }, minDate, limit);

  const message = useMemo(
    () => buildBookingRequestMessage({ name, service: serviceName, date, time }),
    [name, serviceName, date, time],
  );

  const whatsappUrl = isComplete && isWhatsAppConfigured(businessInfo.whatsapp)
    ? buildWhatsAppBookingUrl(businessInfo.whatsapp, message)
    : null;

  const copyMessage = async () => {
    if (!isComplete) return false;
    try {
      await navigator.clipboard.writeText(message);
      setCopyFailed(false);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
      return true;
    } catch {
      setCopied(false);
      setCopyFailed(true);
      return false;
    }
  };

  const openInstagram = () => {
    if (!isComplete || !isPublicHandleConfigured(businessInfo.instagram)) return;
    void copyMessage();
    window.open(businessInfo.instagramUrl, '_blank', 'noopener,noreferrer');
  };

  const warning = !date || date < minDate ? 'Escolha um dia no calendário.'
    : !time ? 'Escolha o horário que prefere.'
    : pastTime ? 'Esse horário já passou em São Paulo. Escolha outro.'
    : !serviceName ? 'Escolha ou descreva um serviço.'
    : !name.trim() ? 'Informe seu nome para a Vanessa saber com quem vai falar.'
    : 'Confira os dados da solicitação.';

  return (
    <div className="booking-page mx-auto max-w-6xl px-4 sm:px-8">
      <p className="salon-kicker">Agendamento</p>
      <h1 className="salon-title">Qual o melhor <em>dia para você?</em></h1>
      <p className="mt-4 max-w-2xl text-brand-muted">Escolha um dia e um horário de preferência. A Vanessa confirma a disponibilidade pelo WhatsApp ou Instagram.</p>
      <div className="booking-spread">
        <BookingCalendar today={minDate} date={date} choose={setDate} />
        <section className="booking-details" aria-label="Seu pedido">
          <p className="salon-kicker">Sua preferência</p>
          <h2 className="mt-2 font-display text-[1.65rem]" aria-live="polite">
            {date && date >= minDate ? dateLabel(date, 'full') : 'Escolha uma data'}
          </h2>
          <label className="time-line"><Clock aria-hidden size={18} />
            <span>Horário <small>Hora de São Paulo</small></span>
            <input type="time" value={time} onChange={e => setTime(e.target.value)} aria-invalid={pastTime} />
          </label>
          {choices.length ? (
            <div className="chosen-booking">
              <label className="booking-field">Serviços escolhidos
                <textarea rows={Math.min(7, Math.max(2, Math.ceil(manualService.length / 28)))} maxLength={limit} value={manualService}
                  onChange={e => setManualService(e.target.value.replace(/[\r\n]+/g, ' '))} />
              </label>
              <Link state={selectionState(choices)} to={'/servicos/' + firstGroup?.slug + '?' + selectionQuery(choices)}>Rever seleção</Link>
            </div>
          ) : services.length ? (
            <label className="booking-field">Serviço
              <select value={serviceId} onChange={e => setServiceId(e.target.value)}>
                <option value="">Escolha um serviço</option>
                {services.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
            </label>
          ) : (
            <>
              <div className="service-picks" role="group" aria-label="Tipo de serviço">
                {menu.map(({ title: area }) => (
                  <button key={area} aria-pressed={manualService === area} onClick={() => setManualService(area)}>
                    {area === 'Cabelos' ? <Scissors size={17} /> : area === 'Unhas' ? <Hand size={17} /> : <Droplets size={17} />}{area}
                  </button>
                ))}
              </div>
              <label className="booking-field">O que você quer fazer?
                <input type="text" maxLength={limit} value={manualService} onChange={e => setManualService(e.target.value)}
                  placeholder="Descreva o serviço ou ajuste a escolha" />
              </label>
            </>
          )}
          <label className="booking-field">Seu nome
            <input type="text" autoComplete="given-name" maxLength={100} value={name} onChange={e => setName(e.target.value)}
              placeholder="Como podemos te chamar?" />
          </label>
          <div className="booking-notice" aria-live="polite">
            {!isComplete ? warning : (
              <details>
                <summary>Conferir mensagem</summary>
                <p className="mt-3 whitespace-pre-wrap [overflow-wrap:anywhere]">{message}</p>
              </details>
            )}
          </div>
          {isComplete && (
            <button className="mb-3 inline-flex items-center gap-2 text-sm text-brand-wine" onClick={() => void copyMessage()}>
              {copied ? <Check size={16} /> : <Copy size={16} />}{copied ? 'Copiada' : 'Copiar mensagem'}
            </button>
          )}
          {copyFailed && isComplete && (
            <div role="status" className="mb-4">
              <p>Selecione e copie a mensagem para colar na conversa.</p>
              <textarea className="w-full p-2" aria-label="Mensagem completa para cópia manual" readOnly rows={8}
                value={message} onFocus={e => e.currentTarget.select()} />
            </div>
          )}
          {isWhatsAppConfigured(businessInfo.whatsapp) && (whatsappUrl ? (
            <a className="booking-send" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={21} />Pedir horário pelo WhatsApp
            </a>
          ) : (
            <button className="booking-send" disabled><WhatsAppIcon size={21} />Pedir horário pelo WhatsApp</button>
          ))}
          {isPublicHandleConfigured(businessInfo.instagram) && (
            <button className="booking-send instagram" onClick={openInstagram} disabled={!isComplete}>
              <Instagram size={19} />Copiar mensagem e abrir Instagram
            </button>
          )}
          <p className="mt-4 text-sm text-brand-muted">Os valores serão informados pelo WhatsApp após o agendamento.</p>
        </section>
      </div>
    </div>
  );
}
