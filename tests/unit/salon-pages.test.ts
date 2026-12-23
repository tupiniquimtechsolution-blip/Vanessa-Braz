import { describe, expect, it } from 'vitest';
import { salonClock, calendarDays, monthAt, dateLabel } from '../../src/lib/calendar';
import { portfolio } from '../../src/lib/media';
import { servicePhotos, serviceGalleries } from '../../src/lib/service-photos';
import { collectServiceAssets, selection } from '../../scripts/public-assets.mjs';

describe('calendário de preferências', () => {
  it('acompanha a data do salão mesmo quando o dia já virou em UTC', () => {
    expect(salonClock(new Date('2027-01-01T02:58:00Z'))).toEqual({ date: '2026-12-31', time: '23:58' });
    expect(salonClock(new Date('2027-01-01T03:00:00Z'))).toEqual({ date: '2027-01-01', time: '00:00' });
  });
  it('atravessa o ano e preserva os dias da semana', () => {
    expect(monthAt('2026-12-31', 1)).toBe('2027-01-01');
    expect(monthAt('2027-01-01', -1)).toBe('2026-12-01');
    expect(calendarDays('2027-01-01')[5]).toEqual({ iso: '2027-01-01', number: 1, current: true });
    expect(dateLabel('2027-01-01', 'full')).toMatch(/sexta-feira.*2027/);
  });
  it('mostra fevereiro bissexto e meses com seis linhas', () => {
    expect(calendarDays('2028-02-01').filter(day => day.current)).toHaveLength(29);
    expect(calendarDays('2027-02-01').filter(day => day.current)).toHaveLength(28);
    expect(calendarDays('2026-08-01')).toHaveLength(42);
  });
});

describe('acervo exclusivo para serviços', () => {
  const folder = 'https://drive.google.com/drive/folders/album-unhas';
  const item = { path: 'media/services/unhas/01.webp', sha256: 'a'.repeat(64), alt: 'Unhas' };
  const empty = { folder: null, items: [] };
  it('separa os temas e mantém o acervo geral intacto', () => {
    const before = portfolio.gallery.map(p => p.src);
    for (const { photos, category } of serviceGalleries) {
      expect(photos.length).toBeGreaterThan(0);
      expect(photos.every(p => p.category === category)).toBe(true);
    }
    expect(servicePhotos('Unhas', [item]).map(p => p.src)).toEqual(['/' + item.path]);
    expect(portfolio.gallery.map(p => p.src)).toEqual(before);
  });
  it('identifica as ilustrações sem misturá-las às fotos de clientes', () => {
    const wax = serviceGalleries[2];
    expect(wax.slug).toBe('depilacao');
    expect(wax.illustrative).toBe(true);
    expect(wax.photos).toHaveLength(4);
    for (const photo of wax.photos) {
      expect(photo.alt).toContain('ilustrativa');
      expect(portfolio.gallery.map(item => item.src)).not.toContain(photo.src);
    }
  });

  it('permite apenas derivados da categoria e pastas independentes', () => {
    const Unhas = { folder, items: [item] };
    expect(collectServiceAssets({ Cabelos: empty, Unhas })).toEqual([{ path: item.path, sha256: item.sha256 }]);
    expect(() => collectServiceAssets({ Cabelos: Unhas, Unhas: empty })).toThrow();
    expect(() => collectServiceAssets({ Cabelos: { folder, items: [] }, Unhas })).toThrow();
    expect(() => collectServiceAssets({ Cabelos: empty, Unhas: { ...Unhas, folder: selection.folder } })).toThrow();
  });
});
