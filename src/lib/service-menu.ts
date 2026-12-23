// Catálogo de solicitação manual. Os códigos são estáveis e não contêm dados da cliente.
export const menu = [
  { slug: 'cabelos', title: 'Cabelos', items: [
    { id: 'escova-comum', name: 'Escova Comum' },
    { id: 'escova-progressiva', name: 'Escova Progressiva' },
    { id: 'prancha', name: 'Prancha' },
    { id: 'corte', name: 'Corte' },
    { id: 'lavagem', name: 'Lavagem' },
    { id: 'hidratacao', name: 'Hidratação' },
  ] },
  { slug: 'unhas', title: 'Unhas', items: [
    { id: 'mao', name: 'Mão' },
    { id: 'pe', name: 'Pé' },
    { id: 'pe-e-mao', name: 'Pé e Mão' },
    { id: 'esmaltacao-em-gel', name: 'Esmaltação em Gel' },
    { id: 'blindagem-de-unhas', name: 'Blindagem de Unhas' },
  ] },
] as const;

export type ServiceGroup = typeof menu[number];
export type Choice = ServiceGroup['items'][number];
const options = menu.flatMap<Choice>(group => group.items);

export function readChoices(params: URLSearchParams) {
  const requested = new Set(params.getAll('servico'));
  return options.filter(({ id }) => requested.has(id) &&
    !(requested.has('pe-e-mao') && (id === 'mao' || id === 'pe')));
}

export function toggleChoice(selected: Choice[], item: Choice) {
  if (selected.includes(item)) return selected.filter(current => current !== item);
  // Não incluir a mesma mão ou o mesmo pé duas vezes ao escolher o conjunto.
  const keep = selected.filter(({ id }) => {
    if (item.id === 'pe-e-mao') return id !== 'mao' && id !== 'pe';
    if (item.id === 'mao' || item.id === 'pe') return id !== 'pe-e-mao';
    return true;
  });
  return [...keep, item];
}

export function selectionQuery(selected: Choice[]) {
  const query = new URLSearchParams();
  for (const item of selected) query.append('servico', item.id);
  return query.toString();
}

export function serviceSummary(selected: Choice[]) {
  return selected.map(item => item.name).join(', ');
}
