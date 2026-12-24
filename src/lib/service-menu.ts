// Códigos estáveis para o pedido manual. Os valores são informados pela Vanessa.
export type Choice = { id: string; name: string };
type Section = { title: string; items: Choice[] };
function group<T extends string>(slug: string, title: T, sections: Section[]) {
  return { slug, title, sections, items: sections.flatMap(section => section.items) };
}

export const menu = [
  group('cabelos', 'Cabelos', [
    { title: 'Serviços de cabelo', items: [
      { id: 'escova-comum', name: 'Escova Comum' },
      { id: 'escova-progressiva', name: 'Escova Progressiva' },
      { id: 'prancha', name: 'Prancha' },
      { id: 'corte', name: 'Corte' },
      { id: 'lavagem', name: 'Lavagem' },
      { id: 'hidratacao', name: 'Hidratação' },
    ] },
  ]),
  group('unhas', 'Unhas', [
    { title: 'Unhas básicas', items: [
      { id: 'mao', name: 'Manicure (Mão)' },
      { id: 'pe', name: 'Pedicure (Pé)' },
      { id: 'pe-e-mao', name: 'Pé e Mão' },
      { id: 'esmaltacao-tradicional', name: 'Esmaltação Tradicional' },
      { id: 'esmaltacao-em-gel', name: 'Esmaltação em Gel' },
      { id: 'mao-gel', name: 'Mão + Esmaltação em Gel' },
    ] },
    { title: 'Unhas de gel', items: [
      { id: 'fibra-vidro', name: 'Alongamento em Fibra de Vidro' },
      { id: 'molde-f1', name: 'Alongamento com Molde F1' },
      { id: 'manutencao-alongamento', name: 'Manutenção de Alongamento' },
      { id: 'banho-gel', name: 'Banho de Gel' },
      { id: 'manutencao-banho', name: 'Manutenção de Banho de Gel' },
      { id: 'blindagem-de-unhas', name: 'Blindagem de Unhas' },
    ] },
    { title: 'Adicionais', items: [
      { id: 'manutencao-externa', name: 'Manutenção de Outra Profissional' },
      { id: 'unha-fibra', name: 'Colocação de Uma Unha de Fibra' },
      { id: 'remover-alongamento', name: 'Remoção de Alongamento' },
      { id: 'remover-banho', name: 'Remoção de Banho de Gel' },
      { id: 'remover-blindagem', name: 'Remoção de Blindagem' },
    ] },
  ]),
  group('depilacao', 'Depilação', [
    { title: 'Braços e pernas', items: [
      { id: 'd01', name: 'Braços' },
      { id: 'd02', name: 'Axilas' },
      { id: 'd03', name: 'Pernas inteiras' },
      { id: 'd04', name: 'Meia perna' },
      { id: 'd05', name: 'Coxas' },
    ] },
    { title: 'Rosto', items: [
      { id: 'd06', name: 'Buço' },
      { id: 'd07', name: 'Face' },
      { id: 'd08', name: 'Nariz' },
      { id: 'd09', name: 'Queixo' },
      { id: 'd10', name: 'Sobrancelha' },
      { id: 'd11', name: 'Testa' },
    ] },
    { title: 'Corpo', items: [
      { id: 'd12', name: 'Abdômen' },
      { id: 'd13', name: 'Costas' },
      { id: 'd14', name: 'Seios' },
      { id: 'd15', name: 'Umbigo' },
    ] },
    { title: 'Região íntima', items: [
      { id: 'd16', name: 'Virilha simples' },
      { id: 'd17', name: 'Virilha completa' },
      { id: 'd18', name: 'Nádegas' },
      { id: 'd19', name: 'Ânus' },
    ] },
  ]),
] as const;

export type ServiceGroup = typeof menu[number];
const options = menu.flatMap(group => group.items);
const waxing = new Set(menu[2].items.map(item => item.id));
const includes: Record<string, string[]> = {
  'pe-e-mao': ['mao', 'pe'],
  'mao-gel': ['mao', 'esmaltacao-em-gel'],
  d03: ['d04', 'd05'],
  d17: ['d16'],
};

export function readChoices(params: URLSearchParams, state?: unknown) {
  const requested = new Set(params.getAll('servico').filter(id => !waxing.has(id)));
  if (Array.isArray(state)) for (const id of state) if (waxing.has(id)) requested.add(id);
  const redundant = new Set(options.filter(item => requested.has(item.id)).flatMap(item => includes[item.id] ?? []));
  return options.filter(({ id }) => requested.has(id) && !redundant.has(id));
}

export function toggleChoice(selected: Choice[], item: Choice) {
  if (selected.includes(item)) return selected.filter(current => current !== item);
  const keep = selected.filter(({ id }) =>
    !includes[item.id]?.includes(id) && !includes[id]?.includes(item.id));
  return [...keep, item];
}

// As áreas escolhidas ficam no estado da navegação e fora da URL.
export function selectionState(selected: Choice[]) {
  return selected.filter(item => waxing.has(item.id)).map(item => item.id);
}

export function selectionQuery(selected: Choice[]) {
  const query = new URLSearchParams();
  for (const item of selected) if (!waxing.has(item.id)) query.append('servico', item.id);
  return query.toString();
}

export function serviceSummary(selected: Choice[]) {
  const other = selected.filter(item => !waxing.has(item.id)).map(item => item.name);
  const areas = selected.filter(item => waxing.has(item.id)).map(item => item.name);
  if (areas.length) other.push('Depilação (' + areas.join(', ') + ')');
  return other.join(', ');
}
