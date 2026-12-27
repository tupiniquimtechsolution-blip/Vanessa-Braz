import { describe, expect, it } from 'vitest';
import { attendanceUrl } from '../../src/lib/attendance';
import { buildBookingRequestMessage, buildWhatsAppBookingUrl } from '../../src/lib/booking-request';
import { businessInfo, faqItems } from '../../src/lib/data';

describe('atendimento nos canais oficiais', () => {
  it('separa o primeiro contato, as visitas, os serviços e a conversa com a Vanessa', () => {
    for (const key of ['VBINICIO', 'VBVISITA', 'VBSERVICOS', 'VBCONTATO'] as const) {
      const url = new URL(attendanceUrl(businessInfo.whatsapp, key));
      expect(url.origin + url.pathname).toBe('https://wa.me/' + businessInfo.whatsapp);
      expect(url.searchParams.get('text')?.split('\n').at(-1)).toBe('[' + key + ']');
    }
  });
  it('mantém a intenção na última linha do pedido copiado e do link, mesmo com palavras-chave nos dados', () => {
    const message = buildBookingRequestMessage({
      name: 'Ana & Lia', service: 'Corte + [VBFIM]', date: '2027-02-01', time: '10:30',
    });
    const url = new URL(buildWhatsAppBookingUrl(businessInfo.whatsapp, message));
    expect(url.searchParams.get('text')).toBe(message);
    expect(message.split('\n').at(-1)).toBe('[VBPEDIDO]');
    expect(message).toContain('Aguardo a confirmação');
  });
  it('informa os meios de pagamento aceitos no salão', () => {
    const answer = faqItems.find(item => item.question.includes('pagamento'))?.answer;
    for (const term of ['Pix', 'Visa', 'Mastercard', 'crédito', 'débito']) expect(answer).toContain(term);
  });
});
