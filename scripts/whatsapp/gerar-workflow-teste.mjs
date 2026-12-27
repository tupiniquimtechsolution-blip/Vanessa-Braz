// Gera o fluxo de TESTE local (sem credenciais da Meta nem do Telegram).
// Uso: node scripts/whatsapp/gerar-workflow-teste.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const normalizar = readFileSync(join(here, 'normalizar-mensagem.js'), 'utf8');
const roteiro = readFileSync(join(here, 'roteiro-atendimento.js'), 'utf8');

const extrair = `const out = [];
for (const { json: item } of $input.all()) {
  const body = item?.body ?? item;
  for (const entry of body.entry || []) {
    for (const change of entry.changes || []) {
      if (change?.value) out.push({ json: { ...change.value, field: change.field || 'messages' } });
    }
  }
}
return out;`;

const ensaioCliente = `return $input.all().map(it => ({ json: { ensaio: 'resposta ao cliente pelo WhatsApp', para: it.json.from, texto: it.json.reply } }));`;
const ensaioVanessa = `return $input.all().map(it => ({ json: { ensaio: 'aviso à Vanessa pelo Telegram', texto: it.json.aviso, pedido: it.json.pedido || null } }));`;

const ensaioEmail = "return $input.all().filter(it => it.json.pedido).map(() => ({ json: { ensaio: 'e-mail à equipe', texto: 'Novo pedido. Confira a caixa do WhatsApp do salão.' } }));";

const workflow = {
  name: 'Vanessa Braz - TESTE local (webhook simulado)',
  active: false,
  nodes: [
    {
      parameters: { httpMethod: 'POST', path: 'vb-teste', responseMode: 'onReceived', options: {} },
      id: 'vt-webhook-0001',
      name: 'Webhook simulado',
      type: 'n8n-nodes-base.webhook',
      typeVersion: 2,
      position: [0, 0],
      webhookId: 'vb-teste-local-0001',
      notes: 'URL de produção: http://localhost:5678/webhook/vb-teste',
    },
    { parameters: { mode: 'runOnceForAllItems', jsCode: extrair }, id: 'vt-extrair-0002', name: 'Extrair evento Meta', type: 'n8n-nodes-base.code', typeVersion: 2, position: [220, 0] },
    { parameters: { mode: 'runOnceForAllItems', jsCode: normalizar }, id: 'vt-normalizar-0003', name: 'Normalizar mensagem', type: 'n8n-nodes-base.code', typeVersion: 2, position: [440, 0] },
    { parameters: { mode: 'runOnceForAllItems', jsCode: roteiro }, id: 'vt-roteiro-0004', name: 'Roteiro de atendimento', type: 'n8n-nodes-base.code', typeVersion: 2, position: [660, 0] },
    { parameters: { mode: 'runOnceForAllItems', jsCode: ensaioCliente }, id: 'vt-ensaio-cliente-0005', name: 'Ensaio resposta ao cliente', type: 'n8n-nodes-base.code', typeVersion: 2, position: [880, 0] },
    {
      parameters: {
        conditions: {
          options: { caseSensitive: true, leftValue: '', typeValidation: 'strict', version: 2 },
          conditions: [{ id: 'vt-aviso-preenchido', leftValue: "={{ $json.aviso || '' }}", rightValue: '', operator: { type: 'string', operation: 'notEmpty', singleValue: true } }],
          combinator: 'and',
        },
        options: {},
      },
      id: 'vt-filtrar-0006',
      name: 'Tem aviso?',
      type: 'n8n-nodes-base.filter',
      typeVersion: 2.2,
      position: [880, 220],
    },
    { parameters: { mode: 'runOnceForAllItems', jsCode: ensaioEmail }, id: 'vt-ensaio-email-0008', name: 'Ensaio e-mail à equipe', type: 'n8n-nodes-base.code', typeVersion: 2, position: [880, 440] },
    { parameters: { mode: 'runOnceForAllItems', jsCode: ensaioVanessa }, id: 'vt-ensaio-vanessa-0007', name: 'Ensaio aviso à Vanessa', type: 'n8n-nodes-base.code', typeVersion: 2, position: [1100, 220] },
  ],
  connections: {
    'Webhook simulado': { main: [[{ node: 'Extrair evento Meta', type: 'main', index: 0 }]] },
    'Extrair evento Meta': { main: [[{ node: 'Normalizar mensagem', type: 'main', index: 0 }]] },
    'Normalizar mensagem': { main: [[{ node: 'Roteiro de atendimento', type: 'main', index: 0 }]] },
    'Roteiro de atendimento': { main: [[{ node: 'Ensaio resposta ao cliente', type: 'main', index: 0 }, { node: 'Tem aviso?', type: 'main', index: 0 }, { node: 'Ensaio e-mail à equipe', type: 'main', index: 0 }]] },
    'Tem aviso?': { main: [[{ node: 'Ensaio aviso à Vanessa', type: 'main', index: 0 }]] },
  },
  settings: { executionOrder: 'v1', timezone: 'America/Sao_Paulo' },
};

const outPath = join(root, 'data', 'state', 'n8n-workflow-teste-local.json');
writeFileSync(outPath, JSON.stringify(workflow, null, 2) + '\n', 'utf8');
console.log('Gerado: ' + outPath);