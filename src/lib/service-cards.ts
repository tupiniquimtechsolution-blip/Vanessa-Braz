import { portfolio } from './media';
import illustrations from './wax-illustrations.json';
import cards from './service-cards.json';

type Card = typeof cards[keyof typeof cards];
const byService: Record<string, Card> = cards;

// A vitrine é sorteada por visita. O cartão continua associado ao trabalho correspondente.
export function serviceCard(id: string) {
  const card = byService[id];
  if (!card) throw new Error('Cartão ausente para ' + id);
  if ('group' in card) {
    const photo = portfolio.gallery.find(image => image.group === card.group);
    if (!photo) throw new Error('Foto ausente para ' + id);
    return { src: photo.src, description: card.description, illustrative: false };
  }
  const path = 'wax' in card ? illustrations[card.wax].path : card.path;
  return { src: '/' + path, description: card.description, illustrative: true };
}
