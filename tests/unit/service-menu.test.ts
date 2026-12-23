import { describe, expect, it } from 'vitest';
import { menu, readChoices, selectionQuery, serviceSummary, toggleChoice } from '../../src/lib/service-menu';
import { loadPublicCatalog } from '../../src/lib/public-catalog';
import { buildBookingRequestMessage, isValidBookingRequest } from '../../src/lib/booking-request';

describe('seleção do salão', () => {
  it('oferece apenas os onze procedimentos confirmados sem valores nem durações', async () => {
    const { groups } = await loadPublicCatalog();
    expect(groups.map(g => g.items.map(item => item.name))).toEqual([
      ['Escova Comum', 'Escova Progressiva', 'Prancha', 'Corte', 'Lavagem', 'Hidratação'],
      ['Mão', 'Pé', 'Pé e Mão', 'Esmaltação em Gel', 'Blindagem de Unhas'],
    ]);
    for (const group of groups) for (const item of group.items) {
      expect(Object.keys(item).sort()).toEqual(['id', 'name']);
    }
  });

  it('mantém as duas categorias e ignora nomes desconhecidos, duplicatas e parâmetros de preço', () => {
    const params = new URLSearchParams('servico=pe&servico=corte&servico=corte&servico=externo&preco=99');
    const selected = readChoices(params);
    expect(serviceSummary(selected)).toBe('Corte, Pé');
    expect(selectionQuery(selected)).toBe('servico=corte&servico=pe');
    expect(readChoices(new URLSearchParams(selectionQuery(selected)))).toEqual(selected);
  });

  it('evita pedir itens repetidos no conjunto de pé e mão', () => {
    const [mao, pe, ambos, gel] = menu[1].items;
    expect(toggleChoice([mao, pe, gel], ambos)).toEqual([gel, ambos]);
    expect(toggleChoice([ambos], mao)).toEqual([mao]);
    expect(toggleChoice([pe], pe)).toEqual([]);
    expect(readChoices(new URLSearchParams('servico=pe&servico=pe-e-mao'))).toEqual([ambos]);
  });

  it('transporta a seleção máxima até o pedido sem truncar procedimentos', () => {
    const selected = [...menu[0].items, ...menu[1].items.slice(2)];
    const service = serviceSummary(readChoices(new URLSearchParams(selectionQuery(selected))));
    const request = { service, name: 'Teste', date: '2030-12-20', time: '13:15' };
    expect(isValidBookingRequest(request, '2030-12-19')).toBe(true);
    const text = buildBookingRequestMessage(request);
    for (const item of selected) expect(text).toContain(item.name);
    expect(text).not.toContain('R$');
  });
});
