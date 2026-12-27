import { describe, expect, it } from 'vitest';
import { menu, readChoices, selectionState, selectionQuery, serviceSummary, toggleChoice } from '../../src/lib/service-menu';
import { loadPublicCatalog } from '../../src/lib/public-catalog';
import { buildBookingRequestMessage, isValidBookingRequest } from '../../src/lib/booking-request';

describe('seleção do salão', () => {
  it('oferece apenas os procedimentos solicitados sem valores nem durações', async () => {
    const { groups } = await loadPublicCatalog();
    expect(groups.map(g => g.items.map(item => item.name))).toEqual([
      ['Escova Comum', 'Escova Progressiva', 'Prancha', 'Corte', 'Lavagem', 'Hidratação'],
      ['Manicure (Mão)', 'Pedicure (Pé)', 'Pé e Mão', 'Esmaltação Tradicional', 'Esmaltação em Gel',
        'Mão + Esmaltação em Gel', 'Alongamento em Fibra de Vidro', 'Alongamento com Molde F1',
        'Manutenção de Alongamento', 'Banho de Gel', 'Manutenção de Banho de Gel', 'Blindagem de Unhas',
        'Manutenção de Outra Profissional', 'Colocação de Uma Unha de Fibra', 'Remoção de Alongamento',
        'Remoção de Banho de Gel', 'Remoção de Blindagem'],
      ['Braços', 'Axilas', 'Pernas inteiras', 'Meia perna', 'Coxas', 'Buço', 'Face', 'Nariz', 'Queixo',
        'Sobrancelha', 'Testa', 'Abdômen', 'Costas', 'Seios', 'Umbigo', 'Virilha simples', 'Virilha completa', 'Nádegas', 'Ânus'],
    ]);
    for (const group of groups) for (const item of group.items) {
      expect(Object.keys(item).sort()).toEqual(['id', 'name']);
    }
  });

  it('mantém as duas categorias e ignora nomes desconhecidos, duplicatas e parâmetros de preço', () => {
    const params = new URLSearchParams('servico=pe&servico=corte&servico=corte&servico=externo&preco=99');
    const selected = readChoices(params);
    expect(serviceSummary(selected)).toBe('Corte, Pedicure (Pé)');
    expect(selectionQuery(selected)).toBe('servico=corte&servico=pe');
    expect(readChoices(new URLSearchParams(selectionQuery(selected)))).toEqual(selected);
  });

  it('evita pedir itens repetidos no conjunto de pé e mão', () => {
    const [mao, pe, ambos, , gel] = menu[1].items;
    expect(toggleChoice([mao, pe, gel], ambos)).toEqual([gel, ambos]);
    expect(toggleChoice([ambos], mao)).toEqual([mao]);
    expect(toggleChoice([pe], pe)).toEqual([]);
    expect(readChoices(new URLSearchParams('servico=pe&servico=pe-e-mao'))).toEqual([ambos]);
  });

  it('mantém as áreas de depilação fora da URL e recupera o pedido das três categorias', () => {
    const selected = [menu[0].items[3], menu[1].items[2], menu[2].items[5], menu[2].items[16]];
    const query = selectionQuery(selected);
    expect(query).toBe('servico=corte&servico=pe-e-mao');
    const restored = readChoices(new URLSearchParams(query), [...selectionState(selected), 'externo', 'mao']);
    expect(serviceSummary(restored)).toBe('Corte, Pé e Mão, Depilação (Buço, Virilha completa)');
  });

  it('evita sobrepor meia perna, coxas e virilhas às opções completas', () => {
    const areas = menu[2].items;
    expect(toggleChoice([areas[3], areas[4]], areas[2])).toEqual([areas[2]]);
    expect(toggleChoice([areas[16]], areas[15])).toEqual([areas[15]]);
    expect(toggleChoice([menu[1].items[0], menu[1].items[4]], menu[1].items[5])).toEqual([menu[1].items[5]]);
  });

  it('transporta a seleção máxima até o pedido sem truncar procedimentos', () => {
    const all = menu.flatMap(group => group.items);
    expect(new Set(all.map(item => item.id)).size).toBe(42);
    const selected = readChoices(new URLSearchParams(selectionQuery(all)), selectionState(all));
    const service = serviceSummary(selected);
    expect(service.length).toBeGreaterThan(160);
    const request = { service, name: 'Teste', date: '2030-12-20', time: '13:15' };
    expect(isValidBookingRequest(request, '2030-12-19', service.length)).toBe(true);
    const text = buildBookingRequestMessage(request);
    for (const item of selected) expect(text).toContain(item.name);
    expect(text).not.toContain('R$');
  });
});
