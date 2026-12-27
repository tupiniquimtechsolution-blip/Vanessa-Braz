import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { attendanceUrl } from '../../src/lib/attendance';
import { buildBookingRequestMessage } from '../../src/lib/booking-request';
import { menu, serviceSummary } from '../../src/lib/service-menu';

const read = (name: string) => readFileSync(name,'utf8').replaceAll('\r\n','\n');
const flow = JSON.parse(read('data/state/n8n-workflow-teste-local.json'));
const code = (node: string) => flow.nodes.find((n: any) => n.name === node).parameters.jsCode;
const sender = '15550000001';
const booking = buildBookingRequestMessage({ name: 'Teste', service: 'Corte', date: '2035-12-30', time: '14:00' });
const website = (tag: Parameters<typeof attendanceUrl>[1]) => new URL(attendanceUrl(sender,tag)).searchParams.get('text')!;
function session() {
  const state = {};
  let id = 0;
  return (body: string, fields = {}, account = 'TESTE') => {
    const event = { messaging_product: 'whatsapp', metadata: {phone_number_id: account}, messages: [
      { id: String(++id), timestamp: Math.floor(Date.now()/1000), from: sender, type: 'text', text: { body }, ...fields },
    ] };
    let items: any[] = [{ json: { body: { entry: [{ changes: [{ field: 'messages', value: event }] }] } } }];
    for (const name of ['Extrair evento Meta','Normalizar mensagem','Roteiro de atendimento']) {
      const run = new Function('$input', '$getWorkflowStaticData', code(name));
      items = run({all: () => items}, () => state);
    }
    return items[0]?.json;
  };
}

describe('Site e ensaio local do WhatsApp', () => {
  it('mantém somente nós de ensaio, sem credenciais, e código sincronizado', () => {
    expect(flow.active).toBe(false);
    expect(flow.nodes).toHaveLength(8);
    for (const node of flow.nodes) {
      expect(['n8n-nodes-base.code','n8n-nodes-base.filter','n8n-nodes-base.webhook']).toContain(node.type);
      expect(node.credentials).toBeUndefined();
    }
    expect(code('Normalizar mensagem')).toBe(read('scripts/whatsapp/normalizar-mensagem.js'));
    expect(code('Roteiro de atendimento')).toBe(read('scripts/whatsapp/roteiro-atendimento.js'));
  });
  it('reconhece os botões do site e mantém a transferência humana', () => {
    const send = session();
    expect(send(website('VBINICIO')).reply).toContain('Digite 1');
    expect(send(website('VBVISITA')).reply).toContain('/agendar');
    expect(send(website('VBSERVICOS')).reply).toContain('/servicos');
    expect(send(website('VBCONTATO')).aviso).toContain('humano');
    expect(send('Oi')).toBeUndefined();
    expect(send('MENU').reply).toContain('Digite 1');
    expect(send('3').reply).toMatch(/Pix.*Visa.*Mastercard/);
    expect(send('VBFIM').reply).toContain('Encerramos');
    expect(send('valor')).toBeUndefined();
  });
  it('preserva seleção extensa e evita dados pessoais nos avisos', () => {
    const services = serviceSummary(menu.flatMap(g => g.items));
    expect(services.length).toBeGreaterThan(160);
    const out = session()(booking.replace('Corte', services));
    expect(out.pedido.servico).toBe(services);
    expect(out.reply).toContain('verificar a disponibilidade');
    expect(out.aviso).not.toMatch(/Teste|15550000001|Virilha/);
  });
  it('pergunta só o que falta e rejeita ambiguidade ou valor inválido', () => {
    const send = session();
    expect(send(booking.replace('14:00', '25:99')).reply).toContain('horário');
    expect(send('14h30').pedido.horario).toBe('14:30');
    expect(send('Data: 01/01/2036\n' + booking).reply).toContain('dia');
    expect(send('31/02/2035').reply).toContain('dia');
    expect(send('01/01/2000').reply).toContain('dia');
    expect(send('20/01/2036').pedido.nome).toBe('Teste');
  });
  it('isola contas, ignora repetições intercaladas e eventos inválidos', () => {
    const send = session();
    expect(send(booking,{id:'a'}).pedido.nome).toBe('Teste');
    expect(send('1')).toBeUndefined();
    expect(send('1',{},'987').reply).toContain('depilação');
    expect(send('MENU')).toBeDefined();
    expect(send(booking,{id:'a'})).toBeUndefined();
    for (const fields of [{id:''},{from:'abc'},{timestamp:'erro'},{timestamp:Math.floor(Date.now()/1000)-86400},{type:'reaction'}]) {
      expect(send('MENU',fields)).toBeUndefined();
    }
  });
  it('coleta o pedido por etapas a partir de uma visita', () => {
    const send = session();
    expect(send(website('VBVISITA')).reply).toContain('nome');
    expect(send('Ana').reply).toContain('serviço');
    expect(send('Corte').reply).toContain('dia');
    expect(send('20/01/2036').reply).toContain('horário');
    expect(send('14h').pedido.horario).toBe('14:00');
    expect(send('obrigada')).toBeUndefined();
  });
});
