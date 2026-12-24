import { menu } from './service-menu';
import { services } from './data';
import type { CatalogService } from './catalog';

/** Vitrine standalone: usa exclusivamente dados comerciais confirmados e versionados. */
export async function loadPublicCatalog(): Promise<{ services: CatalogService[]; groups: typeof menu }> {
  return {
    groups: menu,
    services: services.map((service) => ({
      id: service.id,
      image: service.image,
      name: service.name,
      slug: service.slug,
      description: service.description,
      duration: service.duration,
      price: service.price,
      priceCents: Math.round(service.price * 100),
      category: service.category,
    })),
  };
}
