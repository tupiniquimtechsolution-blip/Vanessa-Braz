import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { galleryImages, media } from '../../src/lib/media';
import { assets, portfolioAssets, verifyBytes } from '../../scripts/public-assets.mjs';

describe('pacote de prévia do salão', () => {
  it('limita a distribuição à vitrine, ao fundo e à marca', () => {
    const expected = [...galleryImages.map(({ src }) => decodeURIComponent(src.slice(1))),
      decodeURIComponent(media.environment[2].slice(1)), 'brand/vanessa-braz.webp', 'brand/favicon.png'];
    expect(portfolioAssets.map(({ path }) => path).sort()).toEqual(expected.sort());
    for (const { path, sha256 } of assets) {
      verifyBytes(readFileSync('apps/web/public/' + path), sha256, path);
    }
  });

  it('bloqueia um arquivo divergente da curadoria do Drive', () => {
    expect(() => verifyBytes(Buffer.from('erro'), assets[0].sha256, assets[0].path)).toThrow(/divergente/);
  });
});
