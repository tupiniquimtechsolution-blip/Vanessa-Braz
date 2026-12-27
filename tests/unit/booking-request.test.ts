import { describe, expect, it } from 'vitest';
import {
  buildBookingRequestMessage,
  buildWhatsAppBookingUrl,
  formatBookingRequestDate,
  isValidBookingRequest,
} from '../../src/lib/booking-request';

describe('booking request message', () => {
  it('formats the requested date for Brazilian customers', () => {
    expect(formatBookingRequestDate('2026-09-27')).toBe('27/09/2026');
  });

  it('builds a stable structured message for the attendant and future automation', () => {
    const message = buildBookingRequestMessage({
      name: 'Rodrigo da Silva',
      service: 'Manicure e Pedicure',
      date: '2026-09-27',
      time: '12:00',
    });

    expect(message).toContain('Oi, vim através do site e tenho interesse em fazer esses serviços:');
    expect(message).toContain('Nome: Rodrigo da Silva');
    expect(message).toContain('Serviço: Manicure e Pedicure');
    expect(message).toContain('Data: 27/09/2026');
    expect(message).toContain('Horário: 12:00');
    expect(message).toContain('Origem: Site Vanessa Braz');
  });

  it('encodes the exact structured message in the WhatsApp link', () => {
    const message = 'Nome: Rodrigo da Silva\nHorário: 12:00';
    const url = buildWhatsAppBookingUrl('5511988149152', message);

    expect(url).toBe(`https://wa.me/5511988149152?text=${encodeURIComponent(message)}`);
  });
});

describe('manual request validation', () => {
  const valid = { name: 'Cliente Teste', service: 'Consulta', date: '2026-12-24', time: '12:00' };
  const minDate = '2026-12-23';

  it('allows today or a future date without promising availability', () => {
    expect(isValidBookingRequest(valid, minDate)).toBe(true);
    expect(isValidBookingRequest({ ...valid, date: minDate }, minDate)).toBe(true);
  });

  it('rejects missing fields, invalid dates, past dates and invalid hours', () => {
    for (const change of [{ name: ' ' }, { service: '' }, { date: '2026-12-22' }, { date: '2026-02-30' }, { date: '2027-02-30' }, { time: '24:00' }, { time: '12:60' }]) {
      expect(isValidBookingRequest({ ...valid, ...change }, minDate)).toBe(false);
    }
  });

  it('rejects injected message lines and excessively long values', () => {
    expect(isValidBookingRequest({ ...valid, name: 'Cliente\nData: falsa' }, minDate)).toBe(false);
    expect(isValidBookingRequest({ ...valid, service: 'x'.repeat(161) }, minDate)).toBe(false);
  });
});
