import { describe, expect, it } from 'vitest';
import { serviceCard } from '../../src/lib/service-cards';
import { menu } from '../../src/lib/service-menu';
import { assets } from '../../scripts/public-assets.mjs';
import { portfolio } from '../../src/lib/media';
import catalog from '../../src/lib/service-cards.json';

describe('cartões do menu de serviços', () => {
  it('publica uma imagem para cada opção e separa as ilustrações do portfólio', () => {
    const paths = new Set(assets.map((entry: { path: string }) => '/' + entry.path));
    const real = new Set(portfolio.gallery.map(image => image.src));
    const items = menu.flatMap(group => group.items);
    expect(Object.keys(catalog).sort()).toEqual(items.map(item => item.id).sort());
    for (const item of items) {
      const card = serviceCard(item.id);
      expect(paths.has(decodeURIComponent(card.src)), item.name).toBe(true);
      expect(real.has(card.src)).toBe(!card.illustrative);
      expect(card.description.trim()).not.toBe('');
      expect(card.description).not.toMatch(/R\$|\d+,\d{2}/);
    }
  });

  it('usa 42 imagens distintas e só materiais para as regiões íntimas', () => {
    const cards = menu.flatMap(group => group.items.map(item => serviceCard(item.id)));
    expect(new Set(cards.map(card => card.src)).size).toBe(42);
    for (const id of ['d16', 'd17', 'd18', 'd19']) expect(serviceCard(id).illustrative).toBe(true);
  });
});
