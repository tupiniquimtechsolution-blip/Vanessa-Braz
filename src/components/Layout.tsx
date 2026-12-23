import { useScrollReveal } from './useScrollReveal';
import { readChoices, selectionState, selectionQuery } from '../lib/service-menu';
import { media } from '../lib/media';
import WhatsAppIcon from './WhatsAppIcon';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Instagram, MapPin, Menu, Phone, X } from 'lucide-react';
import {
  businessInfo,
  businessMapsUrl,
  businessPhoneUrl,
  isPublicHandleConfigured,
  isWhatsAppConfigured,
} from '../lib/data';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  useScrollReveal(location.pathname);

  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener('keydown', escape);
    return () => document.removeEventListener('keydown', escape);
  }, [mobileMenuOpen]);

  const isActive = (path: string) => location.pathname === path ||
    (path === '/servicos' && location.pathname.startsWith('/servicos/'));
  const selected = readChoices(new URLSearchParams(location.search), location.state);
  const state = selectionState(selected);
  const order = selectionQuery(selected);
  const servicesPath = order ? '/servicos?' + order : '/servicos';
  const bookingPath = order ? '/agendar?' + order : '/agendar';
  const navLinks = [
    { to: '/', label: 'Início' },
    { to: '/servicos', label: 'Serviços' },
    { to: '/galeria', label: 'Galeria' },
    { to: '/agendar', label: 'Agendar' },
    { to: '/contato', label: 'Contato' },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-brand-background">
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="mx-auto max-w-7xl px-3 pt-3 sm:px-5 md:pt-4 lg:px-8">
          <div className="pointer-events-auto border border-white/10 bg-brand-ink/90 shadow-2xl shadow-black/20 backdrop-blur-xl">
            <div className="flex h-16 items-center justify-between px-3 md:h-[72px] md:px-6">
              <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setMobileMenuOpen(false)}>
                <img src="/brand/vanessa-braz.webp" width="60" height="60" alt="" className="rounded-full size-[54px] shrink-0 md:size-[60px]" />
                <span className="min-w-0">
                  <span className="block truncate font-display text-lg font-light text-white md:text-xl">Vanessa Braz</span>
                  <span className="hidden text-[10px] uppercase tracking-[0.24em] text-white/70 sm:block">Beleza & Autoestima</span>
                </span>
              </Link>

              <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
                {navLinks.filter((link) => link.to !== '/agendar').map((link) => {
                  const active = isActive(link.to);
                  return (
                    <Link
                      key={link.to}
                      state={link.to === '/agendar' || link.to === '/servicos' ? state : undefined}
                      to={link.to === '/agendar' ? bookingPath : link.to === '/servicos' ? servicesPath : link.to}
                      aria-current={active ? 'page' : undefined}
                      className={`px-4 py-2 text-xs uppercase tracking-[0.14em] transition-colors ${
                        active ? 'bg-white/10 text-white' : 'text-white/75 hover:bg-white/[0.06] hover:text-white'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="flex items-center gap-2">
                <Link
                  state={state} to={bookingPath}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={location.pathname === '/agendar' ? 'page' : undefined}
                  className="hidden items-center border border-brand-accent/50 bg-brand-accent px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-ink transition hover:bg-brand-secondary sm:inline-flex"
                >
                  Agendar
                </Link>
                <button
                  ref={menuButton}
                  onClick={() => setMobileMenuOpen((open) => !open)}
                  className="p-3 text-white/85 transition hover:bg-white/10 hover:text-white lg:hidden"
                  aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
                  aria-expanded={mobileMenuOpen}
                >
                  {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
                </button>
              </div>
            </div>

            {mobileMenuOpen && (
              <div className="animate-fade-in max-h-[calc(100dvh-100px)] overflow-y-auto border-t border-white/10 bg-brand-night lg:hidden">
                <nav className="p-3" aria-label="Navegação mobile">
                  {navLinks.map((link) => (
                    <Link
                      key={link.to}
                      state={link.to === '/agendar' || link.to === '/servicos' ? state : undefined}
                      to={link.to === '/agendar' ? bookingPath : link.to === '/servicos' ? servicesPath : link.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between border-b border-white/[0.06] px-3 py-3.5 text-sm transition-colors last:border-b-0 ${
                        isActive(link.to) ? 'text-brand-secondary' : 'text-white/65 hover:text-white'
                      }`}
                    >
                      {link.label}
                      <span aria-hidden className="text-white/60">↗</span>
                    </Link>
                  ))}
                </nav>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="site-content flex-1" role="main"
        style={{ '--salon-photo': `url("${media.environment[2]}")` } as React.CSSProperties}>
        {children}
      </main>

      <footer className="bg-brand-ink text-white" role="contentinfo">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="mb-6 flex items-center gap-3">
                <img src="/brand/vanessa-braz.webp" width="68" height="68" className="rounded-full" alt="" loading="lazy" />
                <div>
                  <h2 className="font-display text-2xl font-light">Vanessa Braz</h2>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-white/65">Beleza & Autoestima</p>
                </div>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-white/70">
                Portfólio visual, contato e agendamento pelos canais oficiais. A Vanessa informa os valores pelo WhatsApp após o agendamento.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="mb-6 text-[10px] uppercase tracking-[0.24em] text-brand-secondary/70">Navegação</h3>
              <ul className="space-y-3 text-sm">
                <li><Link state={state} to={servicesPath} className="text-white/60 transition hover:text-white">Serviços</Link></li>
                <li><Link to="/galeria" className="text-white/60 transition hover:text-white">Galeria</Link></li>
                <li><Link state={state} to={bookingPath} className="text-white/60 transition hover:text-white">Agendar</Link></li>
                <li><Link to="/contato" className="text-white/60 transition hover:text-white">Contato</Link></li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="mb-6 text-[10px] uppercase tracking-[0.24em] text-brand-secondary/70">Contato</h3>
              <ul className="space-y-3 text-sm text-white/60">
                {isPublicHandleConfigured(businessInfo.instagram) && (
                  <li>
                    <a href={businessInfo.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex max-w-full items-center gap-2 transition hover:text-white">
                      <Instagram size={15} className="shrink-0" />
                      <span className="[overflow-wrap:anywhere]">{businessInfo.instagram}</span>
                    </a>
                  </li>
                )}
                <li>
                  <a href={businessPhoneUrl} className="inline-flex max-w-full items-center gap-2 transition hover:text-white">
                    <Phone size={15} /> {businessInfo.phone}
                  </a>
                </li>
                <li>
                  <a href={businessMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex max-w-full items-center gap-2 transition hover:text-white">
                    <MapPin className="shrink-0" size={15} /> {businessInfo.address}, {businessInfo.city} – {businessInfo.state}
                  </a>
                </li>
                <li className="pt-2 text-xs text-white/65">Disponibilidade: confirme pelos canais oficiais.</li>
              </ul>
            </div>
          </div>

          <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 md:flex-row">
            <p className="text-xs text-white/60">© {new Date().getFullYear()} Vanessa Braz — Beleza & Autoestima.</p>
            <div className="flex items-center gap-6">
              <Link to="/politica-de-privacidade" className="text-xs text-white/60 transition hover:text-white/65">Privacidade</Link>
              <Link to="/termos" className="text-xs text-white/60 transition hover:text-white/65">Termos</Link>
            </div>
          </div>
        </div>
      </footer>

      {isWhatsAppConfigured(businessInfo.whatsapp) && (
        <a
          href={`https://wa.me/${businessInfo.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de informações sobre agendamento.')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-float fixed z-40 grid place-items-center rounded-full bg-[#137653] text-white shadow-lg transition hover:bg-[#095d41]"
          aria-label="Contato via WhatsApp"
        >
          <WhatsAppIcon size={30} />
        </a>
      )}
    </div>
  );
}
