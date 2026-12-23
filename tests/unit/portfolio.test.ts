import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { galleryImages, nonShowcaseHairImages, portfolio, selectPortfolio } from '../../src/lib/media';

describe('portfólio público', () => {
  it('mantém os caminhos locais válidos e os registros de processo fora da vitrine', () => {
    expect(portfolio.gallery).toBe(galleryImages);
    for (const src of [...galleryImages.map((image) => image.src), '/brand/vanessa-braz.webp', '/brand/favicon.png']) {
      expect(existsSync('apps/web/public' + decodeURIComponent(src)), src).toBe(true);
      expect(nonShowcaseHairImages).not.toContain(src);
    }
  });

  it('sorteia novamente sem depender de dispositivo, histórico ou ordem fixa', () => {
    const a = selectPortfolio(() => 0);
    const b = selectPortfolio(() => 0.999);
    expect(a.hero).not.toEqual(b.hero);
    expect(a.gallery).not.toEqual(b.gallery);
    expect(a.gallery.map((item) => item.src).sort()).toEqual(b.gallery.map((item) => item.src).sort());
  });

  it('separa os ângulos na galeria circular e usa cada trabalho só uma vez na home', () => {
    let state = 7;
    const sample = () => ((state = (state * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 120; i++) {
      const { hero, mosaic, pair, strip, gallery } = selectPortfolio(sample);
      const home = [...hero, ...mosaic, ...pair, ...strip];
      expect(new Set(home.map((item) => item.group)).size).toBe(13);
      expect(hero.every((image) => image.category === 'Cabelos')).toBe(true);
      expect(new Set(gallery.map((image) => image.src)).size).toBe(15);
      const separated = gallery.every((image, index) => [1, 2, 3, 4, 5].every(
        (step) => image.group !== gallery[(index + step) % gallery.length].group,
      ));
      expect(separated).toBe(true);
    }
  });
});
