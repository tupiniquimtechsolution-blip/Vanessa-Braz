import ThemeSwitch from './ThemeSwitch';
import Payments from './Payments';
import { attendanceUrl } from '../lib/attendance';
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
  useEffect(() => {
    const titles: Record<string, string> = {
      '/': 'Beleza & Autoestima', '/galeria': 'Galeria de cabelos e unhas',
      '/servicos': 'Serviços', '/servicos/cabelos': 'Cabelos', '/servicos/unhas': 'Unhas',
      '/servicos/depilacao': 'Depilação', '/contato': 'Contato', '/localizacao': 'Localização',
      '/agendar': 'Pedir horário', '/termos': 'Termos de uso',
      '/politica-de-privacidade': 'Política de privacidade',
    };
    document.title = (titles[location.pathname] ?? 'Página não encontrada') + ' | Vanessa Braz';
  }, [location.pathname]);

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
      <a href="#conteudo" className="skip-content">Pular para o conteúdo</a>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="mx-auto max-w-7xl px-3 pt-3 sm:px-5 md:pt-4 lg:px-8">
          <div className="pointer-events-auto site-bar">
            <div className="flex h-16 items-center justify-between px-2 md:px-5">
              <Link to="/" className="flex min-w-0 items-center gap-3" onClick={() => setMobileMenuOpen(false)}>
                <img src="/brand/vanessa-braz.webp" width="60" height="60" alt="" className="rounded-full size-[46px] shrink-0 md:size-[52px]" />
                <span className="min-w-0">
                  <span className="block truncate font-display text-lg font-light text-brand-text md:text-xl">Vanessa Braz</span>
                  <span className="hidden text-[10px] uppercase tracking-[0.24em] text-brand-muted sm:block">Beleza & Autoestima</span>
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
                      className={`px-3 py-3 text-xs uppercase tracking-[0.14em] transition-colors ${
                        active ? 'bg-brand-surface text-brand-text' : 'text-brand-muted hover:bg-brand-surface hover:text-brand-text'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="flex items-center gap-1.5 md:gap-3">
                <ThemeSwitch />
                <Link
                  state={state} to={bookingPath}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={location.pathname === '/agendar' ? 'page' : undefined}
                  className="hidden items-center border border-brand-accent/50 primary-link px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-brand-primary transition  sm:inline-flex"
                >
                  Agendar
                </Link>
                <button
                  ref={menuButton}
                  onClick={() => setMobileMenuOpen((open) => !open)}
                  className="p-3 text-brand-muted transition hover:bg-brand-surface hover:text-brand-text lg:hidden"
                  aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
                  aria-expanded={mobileMenuOpen}
                >
                  {mobileMenuOpen ? <X size={23} /> : <Menu size={23} />}
                </button>
              </div>
            </div>

            {mobileMenuOpen && (
              <div className="animate-fade-in max-h-[calc(100dvh-100px)] overflow-y-auto border-t border-brand-text/10 bg-brand-cream lg:hidden">
                <nav className="p-3" aria-label="Navegação mobile">
                  {navLinks.map((link) => (
                    <Link
                      key={link.to}
                      state={link.to === '/agendar' || link.to === '/servicos' ? state : undefined}
                      to={link.to === '/agendar' ? bookingPath : link.to === '/servicos' ? servicesPath : link.to}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between border-b border-brand-text/[0.06] px-3 py-3.5 text-sm transition-colors last:border-b-0 ${
                        isActive(link.to) ? 'text-brand-wine' : 'text-brand-muted hover:text-brand-text'
                      }`}
                    >
                      {link.label}
                      <span aria-hidden className="text-brand-muted">↗</span>
                    </Link>
                  ))}
                </nav>
              </div>
            )}
          </div>
        </div>
      </header>

      <main id="conteudo" tabIndex={-1} className="site-content flex-1" role="main"
        style={{ '--salon-photo': `url("${media.environment[2]}")` } as React.CSSProperties}>
        {children}
      </main>

      <footer className="site-footer" role="contentinfo">
        <div className="mx-auto max-w-7xl px-4 pt-12 pb-20 sm:px-6 md:pt-14 md:pb-10 lg:px-8">
          <div className="footer-grid grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="footer-identity md:col-span-4 lg:col-span-3">
              <div className="flex items-center gap-3">
                <img src="/brand/vanessa-braz.webp" width="68" height="68" className="rounded-full" alt="" loading="lazy" />
                <div>
                  <h2 className="font-display text-2xl font-light">Vanessa Braz</h2>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-brand-muted">Beleza & Autoestima</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-2">
              <h3 className="mb-6 text-[10px] uppercase tracking-[0.24em] text-brand-wine">Navegação</h3>
              <ul className="space-y-3 text-sm">
                <li><Link state={state} to={servicesPath} className="text-brand-muted transition hover:text-brand-text">Serviços</Link></li>
                <li><Link to="/galeria" className="text-brand-muted transition hover:text-brand-text">Galeria</Link></li>
                <li><Link state={state} to={bookingPath} className="text-brand-muted transition hover:text-brand-text">Agendar</Link></li>
                <li><Link to="/contato" className="text-brand-muted transition hover:text-brand-text">Contato</Link></li>
              </ul>
            </div>

            <Payments />

            <div className="md:col-span-6 lg:col-span-4">
              <h3 className="mb-6 text-[10px] uppercase tracking-[0.24em] text-brand-wine">Contato</h3>
              <ul className="space-y-3 text-sm text-brand-muted">
                {isPublicHandleConfigured(businessInfo.instagram) && (
                  <li>
                    <a href={businessInfo.instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex max-w-full items-center gap-2 transition hover:text-brand-text">
                      <Instagram size={15} className="shrink-0" />
                      <span className="[overflow-wrap:anywhere]">{businessInfo.instagram}</span>
                    </a>
                  </li>
                )}
                <li>
                  <a href={businessPhoneUrl} className="inline-flex max-w-full items-center gap-2 transition hover:text-brand-text">
                    <Phone size={15} /> {businessInfo.phone}
                  </a>
                </li>
                <li>
                  <a href={businessMapsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex max-w-full items-center gap-2 transition hover:text-brand-text">
                    <MapPin className="shrink-0" size={15} /> {businessInfo.address}, {businessInfo.city} – {businessInfo.state}
                  </a>
                </li>
                <li className="pt-2 text-xs text-brand-muted">Disponibilidade: confirme pelos canais oficiais.</li>
              </ul>
            </div>
          </div>

          <div className="mt-9 flex flex-col items-center justify-between gap-4 border-t border-brand-text/10 pt-8 md:flex-row">
            <p className="text-xs text-brand-muted">© {new Date().getFullYear()} Vanessa Braz — Beleza & Autoestima.</p>
            <div className="flex items-center gap-6">
              <Link to="/politica-de-privacidade" className="text-xs text-brand-muted transition hover:text-brand-muted">Privacidade</Link>
              <Link to="/termos" className="text-xs text-brand-muted transition hover:text-brand-muted">Termos</Link>
            </div>
          </div>
        </div>
      </footer>

      {isWhatsAppConfigured(businessInfo.whatsapp) && (
        <a
          href={attendanceUrl(businessInfo.whatsapp, 'VBINICIO')}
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
