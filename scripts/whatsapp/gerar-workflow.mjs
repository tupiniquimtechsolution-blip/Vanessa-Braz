// Gera o arquivo importável do n8n a partir dos dois nós Code.
// Uso: node scripts/whatsapp/gerar-workflow.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
// Impede que URLs de prévia sejam usadas no fluxo de envio.
const site = new URL(process.env.VB_SITE_ORIGIN || 'https://invalid.invalid');
const phoneId = process.env.VB_PHONE_NUMBER_ID || '';
if (site.protocol !== 'https:' || site.origin !== process.env.VB_SITE_ORIGIN ||
    !site.hostname.includes('.') || /(^|\.)(workers\.dev|pages\.dev|vercel\.app|localhost|invalid)$/.test(site.hostname) ||
    !/^\d{1,32}$/.test(phoneId)) {
  throw new Error('Informe VB_SITE_ORIGIN (origem HTTPS homologada, sem barra final) e VB_PHONE_NUMBER_ID.');
}
const normalizar = "const allowed = " + JSON.stringify(phoneId) + ";\n" + readFileSync(join(here, 'normalizar-mensagem.js'), 'utf8')
  .replace('if (!messages.length', 'if (String(event.metadata?.phone_number_id) !== allowed) continue;\n  if (!messages.length');
const roteiro = readFileSync(join(here, 'roteiro-atendimento.js'), 'utf8')
  .replaceAll('https://standalone-atendimento-20261227-vanessa-braz.tupiniquim-techsolution.workers.dev', site.origin);
if (roteiro.includes('workers.dev') || !normalizar.includes('!== allowed')) throw new Error('Revise o roteiro e o filtro de conta.');

await import('./verificar-runtime.mjs');
const workflow = {
  name: 'Vanessa Braz - Respostas automaticas WhatsApp',
  active: false,
  nodes: [
    {
      parameters: {
        updates: ['messages'],
      },
      id: 'vb-trigger-0001',
      name: 'WhatsApp Trigger',
      type: 'n8n-nodes-base.whatsAppTrigger',
      typeVersion: 1,
      position: [0, 0],
      webhookId: '7c1f5b1e-2a6d-4c1e-9f7b-1a2b3c4d5e6f',
      notes: 'Credencial OAuth2: App ID (Client ID) + App Secret (Client Secret). Evento: Messages.',
    },
    {
      parameters: {
        mode: 'runOnceForAllItems',
        jsCode: normalizar,
      },
      id: 'vb-normalizar-0002',
      name: 'Normalizar mensagem',
      type: 'n8n-nodes-base.code',
      typeVersion: 2,
      position: [220, 0],
      notes: 'Ignora status, eventos sem mensagem e mensagens com mais de 24 h. Separa texto de mídia.',
    },
    {
      parameters: {
        mode: 'runOnceForAllItems',
        jsCode: roteiro,
      },
      id: 'vb-roteiro-0003',
      name: 'Roteiro de atendimento',
      type: 'n8n-nodes-base.code',
      typeVersion: 2,
      position: [440, 0],
      notes: 'Lê os marcadores VBINICIO, VBVISITA, VBSERVICOS, VBCONTATO e VBPEDIDO, o menu 1-5, palavras-chave, FIM e MENU. Guarda o estado por telefone e marca com aviso os itens que a Vanessa precisa receber.',
    },
    {
      parameters: {
        resource: 'message',
        operation: 'send',
        phoneNumberId: phoneId,
        recipientPhoneNumber: '={{ $json.from }}',
        messageType: 'text',
        textBody: '={{ $json.reply }}',
        additionalFields: {},
      },
      id: 'vb-enviar-0004',
      name: 'Enviar resposta WhatsApp',
      type: 'n8n-nodes-base.whatsApp',
      typeVersion: 1.1,
      position: [660, 0],
      notes: 'Credencial WhatsApp Business Cloud (token permanente + Business Account ID). Escolha o número do salão no campo Sender.',
    },
    {
      parameters: {
        conditions: {
          options: {
            caseSensitive: true,
            leftValue: '',
            typeValidation: 'strict',
            version: 2,
          },
          conditions: [
            {
              id: 'vb-aviso-preenchido',
              leftValue: "={{ $json.aviso || '' }}",
              rightValue: '',
              operator: {
                type: 'string',
                operation: 'notEmpty',
                singleValue: true,
              },
            },
          ],
          combinator: 'and',
        },
        options: {},
      },
      id: 'vb-filtrar-0005',
      name: 'Tem aviso?',
      type: 'n8n-nodes-base.filter',
      typeVersion: 2.2,
      position: [660, 220],
      notes: 'Deixa passar só os itens que têm um aviso para a Vanessa.',
    },
    {
      parameters: {
        chatId: 'SELECIONE_O_CHAT_DA_VANESSA',
        text: '={{ $json.aviso }}',
        additionalFields: {
          appendAttribution: false,
        },
      },
      id: 'vb-telegram-0006',
      name: 'Avisar Vanessa (Telegram)',
      type: 'n8n-nodes-base.telegram',
      typeVersion: 1.2,
      position: [880, 220],
      onError: 'continueRegularOutput',
      notes: 'Credencial Telegram (token do BotFather) e Chat ID da Vanessa. Se o Telegram falhar, o cliente já recebeu a resposta.',
    },
    {
      parameters: {
        conditions: {
          options: {
            caseSensitive: true,
            leftValue: '',
            typeValidation: 'strict',
            version: 2,
          },
          conditions: [
            {
              id: 'vb-pedido-preenchido',
              leftValue: "={{ $json.pedido ? 'sim' : '' }}",
              rightValue: '',
              operator: {
                type: 'string',
                operation: 'notEmpty',
                singleValue: true,
              },
            },
          ],
          combinator: 'and',
        },
        options: {},
      },
      id: 'vb-filtrar-pedido-0007',
      name: 'Tem pedido?',
      type: 'n8n-nodes-base.filter',
      typeVersion: 2.2,
      position: [660, 440],
      notes: 'Deixa passar só os itens com o campo pedido, ou seja, pedido completo.',
    },
    {
      parameters: {
        fromEmail: 'SELECIONE_O_EMAIL_QUE_ENVIA',
        toEmail: 'SELECIONE_O_EMAIL_DA_EQUIPE',
        subject: 'Novo pedido pelo WhatsApp',
        emailFormat: 'text',
        text: 'Novo pedido. Confira a caixa do WhatsApp do salão.',
        options: {
          appendAttribution: false,
        },
      },
      id: 'vb-email-0008',
      name: 'Avisar equipe (E-mail)',
      type: 'n8n-nodes-base.emailSend',
      typeVersion: 2.1,
      position: [880, 440],
      onError: 'continueRegularOutput',
      notes: 'Credencial SMTP. From Email igual ao User da credencial; To Email = e-mail da Vanessa ou da equipe. Se falhar, o cliente já recebeu a resposta.',
    },
  ],
  connections: {
    'WhatsApp Trigger': {
      main: [[{ node: 'Normalizar mensagem', type: 'main', index: 0 }]],
    },
    'Normalizar mensagem': {
      main: [[{ node: 'Roteiro de atendimento', type: 'main', index: 0 }]],
    },
    'Roteiro de atendimento': {
      main: [
        [
          { node: 'Enviar resposta WhatsApp', type: 'main', index: 0 },
          { node: 'Tem aviso?', type: 'main', index: 0 },
          { node: 'Tem pedido?', type: 'main', index: 0 },
        ],
      ],
    },
    'Tem aviso?': {
      main: [[{ node: 'Avisar Vanessa (Telegram)', type: 'main', index: 0 }]],
    },
    'Tem pedido?': {
      main: [[{ node: 'Avisar equipe (E-mail)', type: 'main', index: 0 }]],
    },
  },
  settings: {
    executionOrder: 'v1',
    saveDataErrorExecution: 'none',
    saveDataSuccessExecution: 'none',
    saveManualExecutions: false,
    saveExecutionProgress: false,
    timezone: 'America/Sao_Paulo',
  },
  pinData: {},
  meta: {
    templateCredsSetupCompleted: false,
  },
};

const outPath = join(root, 'runtime', 'n8n-workflow-vanessa-braz.json');
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, JSON.stringify(workflow, null, 2) + '\n', 'utf8');
console.log('Gerado: ' + outPath);
