import albums from './service-albums.json';
import { portfolio, type PortfolioImage } from './media';

type Area = PortfolioImage['category'];
type ServicePhoto = { path: string; alt: string; sha256: string };

// Coleções exclusivas de Serviços. A galeria geral nunca importa estes álbuns.
export function servicePhotos(category: Area, items: ServicePhoto[], random = Math.random): PortfolioImage[] {
  const photos: PortfolioImage[] = items.length
    ? items.map(({ path, alt, sha256 }) => ({ src: '/' + path, alt, category, group: sha256 }))
    : [...(category === 'Cabelos' ? portfolio.covers : portfolio.hands)];
  for (let i = photos.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [photos[i], photos[j]] = [photos[j], photos[i]];
  }
  return photos;
}

export const serviceGalleries = (['Cabelos', 'Unhas'] as const).map((category) => ({
  category, photos: servicePhotos(category, albums[category].items),
}));
