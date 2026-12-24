export interface BookingRequestMessageInput {
  name: string;
  service: string;
  date: string;
  time: string;
}

export function formatBookingRequestDate(date: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) return date;
  const [, year, month, day] = match;
  return `${day}/${month}/${year}`;
}

export function buildBookingRequestMessage(input: BookingRequestMessageInput): string {
  const name = input.name.trim();
  const service = input.service.trim();
  const date = formatBookingRequestDate(input.date);
  const time = input.time.trim();

  return [
    'Oi, vim através do site e tenho interesse em fazer esses serviços:',
    '',
    `Nome: ${name}`,
    `Serviço: ${service}`,
    `Data: ${date}`,
    `Horário: ${time}`,
    '',
    'Aguardo a confirmação da disponibilidade. Obrigado(a)!',
    'Origem: Site Vanessa Braz',
    '[VBPEDIDO]',
  ].join('\n');
}

export function buildWhatsAppBookingUrl(phone: string, message: string): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

/** Valida preferências para montar a mensagem, não verifica disponibilidade nem reserva horários. */
export function isValidBookingRequest(input: BookingRequestMessageInput, minDate: string, serviceLimit = 160): boolean {
  const name = input.name.trim();
  const service = input.service.trim();
  if (!name || name.length > 100 || !service || service.length > Math.min(serviceLimit, 1024)) return false;
  const hasControl = (value: string) => Array.from(value).some((char) => {
    const code = char.charCodeAt(0);
    return code <= 31 || (code >= 127 && code <= 159) || (code >= 0x2028 && code <= 0x202e) || (code >= 0x2066 && code <= 0x2069);
  });
  if (hasControl(name) || hasControl(service)) return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.date) || input.date < minDate) return false;
  const date = new Date(`${input.date}T00:00:00Z`);
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== input.date) return false;
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(input.time);
}
