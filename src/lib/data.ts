export const PENDING = 'PENDENTE_DE_CONFIRMACAO';

export interface Service {
  id: string;
  name: string;
  slug: string;
  description: string;
  duration: number;
  price: number;
  category: string;
  image?: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface Booking {
  id: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  price: number;
  clientName: string;
  clientPhone: string;
  createdAt: string;
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  createdAt: string;
}

export function isPendingValue(value: string | undefined | null): boolean {
  if (!value) return true;
  return /PENDENTE/i.test(value);
}

export function isWhatsAppConfigured(value: string | undefined | null): boolean {
  if (!value || isPendingValue(value)) return false;
  const digits = value.replace(/\D/g, '');
  if (digits.length < 10) return false;
  if (/^55?119{4,}/.test(digits)) return false;
  return true;
}

export function isPublicHandleConfigured(value: string | undefined | null): boolean {
  if (!value || isPendingValue(value)) return false;
  return !/^@?vanessabraz\.beleza$/i.test(value);
}

export const services: Service[] = [];
export const categories: string[] = [];
export const testimonials: Array<{ id: string; name: string; text: string; rating: number; service: string }> = [];

export const businessHours = null;

// Dados do salão e ficha do Google indicada pelo proprietário, conferida em 23/12/2026.
export const businessInfo = {
  name: 'Vanessa Braz',
  tagline: 'Beleza & Autoestima',
  description: PENDING,
  phone: '(11) 98814-9152',
  whatsapp: '5511988149152',
  email: PENDING,
  instagram: '@vanessabraz_belezaeautoestima',
  instagramUrl: 'https://www.instagram.com/vanessabraz_belezaeautoestima/',
  address: 'Rua Redenção, 88 – Chácara Tatuapé',
  city: 'São Paulo',
  state: 'SP',
  cep: '03060-010',
  google: {
    url: 'https://share.google/c0KTAUclhurOzrbkd',
    placeId: 'ChIJl8oKIeVZzpQRsmUIwRF3yMo',
    rating: 5,
    reviews: 8,
    checked: '23/12/2026',
    hours: [
      ['Segunda a quinta', '8h às 18h'],
      ['Sexta e sábado', '9h às 18h'],
    ],
  },
};

const place = encodeURIComponent('Vanessa Braz Beleza e Autoestima, Rua Redenção, 88, Tatuapé, São Paulo');
export const businessMapsUrl = `https://www.google.com/maps/search/?api=1&query=${place}&query_place_id=${businessInfo.google.placeId}`;
export const embeddedMap = `https://www.google.com/maps?q=${place}&z=16&output=embed&hl=pt-BR`;
export const businessPhoneUrl = `tel:+${businessInfo.whatsapp}`;

export const faqItems = [
  {
    question: 'Como faço para agendar um horário?',
    answer: 'Acesse a página Agendar e escolha um dos canais oficiais. Informe o serviço de interesse e os melhores dias ou períodos para receber a confirmação.',
  },
  {
    question: 'Preciso criar uma conta neste site?',
    answer: 'Não. Envie sua solicitação sem criar conta e aguarde a confirmação pelo canal de atendimento escolhido.',
  },
  {
    question: 'Como confirmo valores e disponibilidade?',
    answer: 'Consulte diretamente pelo WhatsApp ou Instagram. Serviços, valores e horários são confirmados antes do atendimento para evitar informações desatualizadas.',
  },
];
