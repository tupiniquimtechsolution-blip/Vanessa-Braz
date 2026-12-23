import { useEffect } from 'react';

const targets = [
  '.salon-sections > section > div > :is(h1,h2,p,div):not(:has(dialog))',
  '.home-menu a', '.finish-mosaic .hair-card', '.portfolio-grid button', '.portfolio-toolbar',
  '.service-panels article', '.service-list legend', '.service-list label',
  '.contact-link', '.visit h2', '.visit-grid > *', '.prose section',
  '.booking-calendar', '.booking-details > :is(label,div,a)', '.wax-showcase > div',
  '.faq-list > button', 'footer .grid > div',
].join(',');

// Os elementos permanecem visíveis se não houver suporte ou se a cliente preferir menos movimento.
export function useScrollReveal(pathname: string) {
  useEffect(() => {
    const main = document.querySelector('main');
    if (!main || !('IntersectionObserver' in window) || !Element.prototype.animate) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const watched = new WeakSet<Element>();
    const active = new Set<Animation>();
    const observer = new IntersectionObserver(entries => {
      let index = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const element = entry.target;
        observer.unobserve(element);
        if (reduced.matches || element.matches(':focus-within') || entry.boundingClientRect.top < 0) continue;
        const animation = element.animate([
          { opacity: .28, translate: '0 18px' },
          { opacity: 1, translate: '0 0' },
        ], { duration: 520, delay: Math.min(index++, 3) * 55, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
        active.add(animation);
        animation.onfinish = () => active.delete(animation);
      }
    }, { rootMargin: '0px 0px -4% 0px' });
    function observe(element: Element) {
      if (watched.has(element)) return;
      watched.add(element);
      observer.observe(element);
    }
    const cancel = () => {
      active.forEach(animation => animation.cancel());
      active.clear();
    };
    reduced.addEventListener('change', cancel);
    document.querySelectorAll(targets).forEach(observe);
    // Inclui o catálogo carregado após a montagem e a troca de grade por carrossel.
    const updates = new MutationObserver(changes => {
      for (const change of changes) for (const node of change.addedNodes) {
        if (!(node instanceof Element)) continue;
        if (node.matches(targets)) observe(node);
        node.querySelectorAll(targets).forEach(observe);
      }
    });
    updates.observe(main, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      updates.disconnect();
      reduced.removeEventListener('change', cancel);
      cancel();
    };
  }, [pathname]);
}
