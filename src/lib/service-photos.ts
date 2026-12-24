import albums from './service-albums.json';
import illustrations from './wax-illustrations.json';
import { portfolio, type PortfolioImage } from './media';
import { menu } from './service-menu';

type Area = PortfolioImage['category'];
type ServicePhoto = { path: string; alt: string; sha256: string };

export function servicePhotos(category: Area, items: ServicePhoto[], random = Math.random): PortfolioImage[] {
  const sources = !items.length && category === 'Depilação' ? illustrations : items;
  const photos: PortfolioImage[] = sources.length
    ? sources.map(({ path, alt, sha256 }) => ({ src: '/' + path, alt, category, group: sha256 }))
    : [...(category === 'Cabelos' ? portfolio.covers : portfolio.hands)];
  for (let i = photos.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [photos[i], photos[j]] = [photos[j], photos[i]];
  }
  return photos;
}

const collections = menu.map(({ title: category, slug }) => ({
  category, slug, photos: servicePhotos(category, albums[category].items),
  illustrative: category === 'Depilação' && !albums[category].items.length,
}));

// Preserva a paridade entre as duas coleções de trabalhos reais.
const count = Math.min(collections[0].photos.length, collections[1].photos.length);
export const serviceGalleries = collections.map(album => ({
  ...album, photos: album.category === 'Depilação' ? album.photos : album.photos.slice(0, count),
}));
