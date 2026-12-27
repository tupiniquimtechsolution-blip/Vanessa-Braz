import { buildWhatsAppBookingUrl } from './booking-request';

const greetings = {
  VBINICIO: 'Olá! Vim pelo site e gostaria de iniciar um atendimento.',
  VBVISITA: 'Olá! Gostaria de combinar uma visita ao salão.',
  VBSERVICOS: 'Olá! Gostaria de conhecer os serviços do salão.',
  VBCONTATO: 'Olá! Vim pelo site e quero falar com a Vanessa.',
};

export function attendanceUrl(phone: string, intent: keyof typeof greetings) {
  return buildWhatsAppBookingUrl(phone, greetings[intent] + '\n[' + intent + ']');
}
