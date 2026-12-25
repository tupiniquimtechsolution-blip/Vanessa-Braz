// Nó "Roteiro de atendimento" (Code, Run Once for All Items).
// Regras de docs/ATENDIMENTO-WHATSAPP-INSTAGRAM.md para os gatilhos do site
// Vanessa Braz: VBINICIO, VBVISITA, VBSERVICOS, VBCONTATO e VBPEDIDO.
// Estado por telefone em $getWorkflowStaticData('global').chats[from].
// Modos: bot (menu), pedido (coleta de dados) e humano (robô em silêncio).
// Devolve um item por resposta: { from, phoneNumberId, reply, pedido?, aviso? }.
// "pedido" vai no item quando o pedido é concluído e "aviso" quando a Vanessa
// precisa ser avisada pelo Telegram (pedido concluído ou atendimento humano).

// Troque pelos links definitivos depois da homologação do domínio do salão.
const LINK_SERVICOS = 'https://3fa1b31b-vanessa-braz.tupiniquim-techsolution.workers.dev/servicos';
const LINK_AGENDAR = 'https://3fa1b31b-vanessa-braz.tupiniquim-techsolution.workers.dev/agendar';
const ENDERECO =
  'Rua Redenção, 88, Chácara Tatuapé, São Paulo. Veja como chegar em https://share.google/c0KTAUclhurOzrbkd';

const MENU =
  'Olá! Sou a assistente virtual da Vanessa. O que você gostaria de fazer?\n\nDigite 1 para serviços, 2 para agendar, 3 para pagamentos, 4 para endereço ou 5 para falar com a Vanessa.\n\nPara sair, escreva FIM.';
const R_SERVICOS =
  'Fazemos cabelos, unhas e depilação. Veja as opções em ' + LINK_SERVICOS + '. Se preferir, me conte o que deseja fazer.';
const R_VISITA =
  'Você pode escolher vários serviços na mesma visita. Abra o calendário em ' + LINK_AGENDAR + ' ou me diga o serviço, o dia e o horário que prefere.';
const R_PAGAMENTO =
  'Aceitamos Pix, Visa e Mastercard no crédito e no débito. O pagamento é no salão. Quer agendar ou falar com a Vanessa?';
const R_ENDERECO = ENDERECO + ' Quer agendar ou falar com a Vanessa?';
const R_CONTATO = 'Vou deixar sua conversa com a Vanessa. Se quiser, escreva sua dúvida aqui.';
const R_HUMANO =
  'A Vanessa vai acompanhar seu pedido por aqui. Aguarde a confirmação de qualquer mudança no horário.';
const R_FIM =
  'Até logo! Encerramos o atendimento automático. Seus pedidos e horários permanecem como estão.';
const R_INVALIDO = 'Não entendi. ' + MENU;
const R_RECEBIDO =
  'Recebi seu pedido. A Vanessa vai verificar a disponibilidade e responder por aqui com a confirmação e os valores.';
const R_MIDIA = 'Por aqui eu leio só mensagens de texto. Para falar com a Vanessa, digite 5.';

const TAGS = ['VBINICIO', 'VBVISITA', 'VBSERVICOS', 'VBCONTATO', 'VBPEDIDO'];

// Comandos são comparados sem acento, sem diferença de maiúscula e só quando
// a mensagem inteira é o comando.
const CMDS = {
  servicos: ['1', 'SERVICO', 'SERVICOS'],
  agendar: ['2', 'AGENDAR', 'AGENDAMENTO'],
  pagamento: ['3', 'PAGAMENTO', 'PAGAMENTOS', 'PIX'],
  endereco: ['4', 'ENDERECO', 'ONDE FICA'],
  humano: ['5', 'VANESSA', 'ATENDENTE'],
  transferir: ['VALOR', 'VALORES', 'PRECO', 'REMARCAR', 'CANCELAR', 'CANCELAR HORARIO'],
  fim: ['FIM', 'ENCERRAR'],
  menu: ['MENU', 'OI', 'OLA'],
};

const ASK = {
  nome: 'Qual é o seu nome?',
  servico: 'Qual serviço você deseja fazer?',
  data: 'Qual dia você prefere? Use o formato dia/mês/ano, por exemplo 30/12/2026.',
  horario: 'Qual horário você prefere nesse dia? Use o formato hora:minuto, por exemplo 14:00.',
};

function norm(s) {
  return String(s)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/\s+/g, ' ')
    .trim();
}
function validText(v, max) {
  return v.length > 0 && v.length <= max;
}
function normalizeTime(v) {
  // Aceita 14, 14h, 14:00 e 14h30.
  const m = v.match(/^(\d{1,2})(?:[:hH](\d{2})?)?$/);
  if (!m) return '';
  const h = Number(m[1]);
  const mm = m[2] || '00';
  const mi = Number(mm);
  if (h > 23 || mi > 59) return '';
  return String(h).padStart(2, '0') + ':' + mm;
}
function validTime(v) {
  return normalizeTime(v) !== '';
}
function validDate(v) {
  const m = v.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return false;
  const d = Number(m[1]);
  const mo = Number(m[2]);
  const y = Number(m[3]);
  const dt = new Date(Date.UTC(y, mo - 1, d));
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return false;
  // Data de hoje no fuso de São Paulo (UTC-3, sem horário de verão).
  const now = new Date(Date.now() - 3 * 3600 * 1000);
  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  return dt.getTime() >= today;
}

function parsePedido(src) {
  const rows = String(src).split('\n');
  const pick = (labels) => {
    for (let i = 0; i < rows.length; i++) {
      const r = rows[i].trim();
      const idx = r.indexOf(':');
      if (idx <= 0) continue;
      const label = norm(r.slice(0, idx));
      if (labels.indexOf(label) >= 0) return r.slice(idx + 1).trim();
    }
    return '';
  };
  return {
    nome: pick(['NOME']),
    servico: pick(['SERVICO']),
    data: pick(['DATA']),
    horario: pick(['HORARIO']),
  };
}

function nextStep(p) {
  if (!validText(p.nome || '', 100)) return 'nome';
  if (!validText(p.servico || '', 160)) return 'servico';
  if (!validDate(p.data || '')) return 'data';
  if (!validTime(p.horario || '')) return 'horario';
  return '';
}

function formatPhone(from) {
  const d = String(from).replace(/\D/g, '');
  if (d.length === 13) return '+' + d.slice(0, 2) + ' (' + d.slice(2, 4) + ') ' + d.slice(4, 9) + '-' + d.slice(9);
  if (d.length === 12) return '+' + d.slice(0, 2) + ' (' + d.slice(2, 4) + ') ' + d.slice(4, 8) + '-' + d.slice(8);
  return '+' + d;
}

function shortText(s) {
  const t = String(s).replace(/\s+/g, ' ').trim();
  return t.length > 200 ? t.slice(0, 200) + '...' : t;
}

// ---------------------------------------------------------------------------

const store = $getWorkflowStaticData('global');
if (!store.chats) store.chats = {};
const chats = store.chats;

// Mantém o estado pequeno: guarda só as 500 conversas mais recentes.
const ids = Object.keys(chats);
if (ids.length > 600) {
  ids.sort((a, b) => (chats[a].at || 0) - (chats[b].at || 0));
  for (const id of ids.slice(0, ids.length - 500)) delete chats[id];
}

const result = [];

for (const { json: item } of $input.all()) {
  const from = String(item.from || '');
  if (!from) continue;
  const phoneNumberId = String(item.phoneNumberId || '');

  const chat = chats[from] || (chats[from] = { mode: 'bot' });
  if (item.messageId && chat.lastId === item.messageId) continue;
  if (item.messageId) chat.lastId = item.messageId;
  chat.at = Date.now();

  const out = [];
  let pedido = null;
  let aviso = '';
  const say = (text) => out.push(text);

  const reset = (mode) => {
    chat.mode = mode || 'bot';
    chat.step = '';
    chat.pedido = {};
  };

  const completePedido = () => {
    pedido = chat.pedido;
    reset('humano');
    say(R_RECEBIDO);
    aviso =
      'Novo pedido pelo WhatsApp\n' +
      'Cliente: ' + pedido.nome + '\n' +
      'Telefone: ' + formatPhone(from) + '\n' +
      'Serviço: ' + pedido.servico + '\n' +
      'Data: ' + pedido.data + '\n' +
      'Horário: ' + pedido.horario + '\n\n' +
      'Confirme a disponibilidade com o cliente. O robô não confirma horário nem valor.';
  };

  const notifyHuman = (motivo, texto) => {
    aviso =
      'Cliente pediu atendimento com a Vanessa no WhatsApp\n' +
      'Cliente: ' + (item.name || 'sem nome') + '\n' +
      'Telefone: ' + formatPhone(from) + '\n' +
      'Motivo: ' + motivo +
      (texto ? '\nMensagem: ' + shortText(texto) : '');
  };

  const startPedido = (p) => {
    chat.pedido = {
      nome: validText(p.nome || '', 100) ? p.nome : '',
      servico: validText(p.servico || '', 160) ? p.servico : '',
      data: validDate(p.data || '') ? p.data : '',
      horario: validTime(p.horario || '') ? normalizeTime(p.horario) : '',
    };
    chat.mode = 'pedido';
    chat.step = nextStep(chat.pedido);
    if (chat.step) say(ASK[chat.step]);
    else completePedido();
  };

  const handle = () => {
    if (item.isMedia) {
      if (chat.mode !== 'humano') say(R_MIDIA);
      return;
    }

    const raw = String(item.text || '').replace(/\r/g, '').trim();
    if (!raw) return;

    // 1. Marcador do site (lido só na última linha inteira).
    const lines = raw.split('\n').map((l) => l.trim()).filter((l) => l.length > 0);
    const last = lines.length ? lines[lines.length - 1] : '';
    const marker = last.match(/^\[([A-Z]+)\]$/);
    const tag = marker && TAGS.indexOf(marker[1]) >= 0 ? marker[1] : '';
    const body = tag ? lines.slice(0, -1).join('\n') : raw;

    if (tag === 'VBPEDIDO') return startPedido(parsePedido(body));
    if (tag === 'VBCONTATO') {
      reset('humano');
      say(R_CONTATO);
      notifyHuman('botão de contato do site');
      return;
    }
    if (tag === 'VBINICIO') {
      reset();
      say(MENU);
      return;
    }
    if (tag === 'VBVISITA') {
      reset();
      say(R_VISITA);
      return;
    }
    if (tag === 'VBSERVICOS') {
      reset();
      say(R_SERVICOS);
      return;
    }

    // 2. Comandos que valem em qualquer estado.
    const cmd = norm(raw);
    const isCmd = (key) => CMDS[key].indexOf(cmd) >= 0;

    if (isCmd('fim')) {
      reset('humano');
      say(R_FIM);
      return;
    }
    if (isCmd('menu')) {
      reset();
      say(MENU);
      return;
    }

    // 3. Conversa com a Vanessa: robô em silêncio até MENU ou marcador do site.
    if (chat.mode === 'humano') return;

    if (isCmd('humano')) {
      reset('humano');
      say(R_CONTATO);
      notifyHuman('pediu para falar com a Vanessa');
      return;
    }
    if (isCmd('transferir')) {
      reset('humano');
      say(R_HUMANO);
      notifyHuman('assunto que a Vanessa responde (valor, remarcação ou cancelamento)', raw);
      return;
    }

    // 4. Resposta a uma pergunta pendente do pedido (uma pergunta por etapa).
    if (chat.step) {
      const step = chat.step;
      const val = raw.trim();
      if (step === 'nome' && validText(val, 100)) chat.pedido.nome = val;
      else if (step === 'servico' && validText(val, 160)) chat.pedido.servico = val;
      else if (step === 'data' && validDate(val)) chat.pedido.data = val;
      else if (step === 'horario' && validTime(val)) chat.pedido.horario = normalizeTime(val);
      else {
        say('Não entendi. ' + ASK[step]);
        return;
      }
      const next = nextStep(chat.pedido);
      if (next) {
        chat.step = next;
        say(ASK[next]);
      } else {
        completePedido();
      }
      return;
    }

    // 5. Menu e palavras-chave.
    if (isCmd('servicos')) {
      reset();
      say(R_SERVICOS);
      return;
    }
    if (isCmd('agendar')) {
      reset();
      say(R_VISITA);
      return;
    }
    if (isCmd('pagamento')) {
      reset();
      say(R_PAGAMENTO);
      return;
    }
    if (isCmd('endereco')) {
      reset();
      say(R_ENDERECO);
      return;
    }

    // 6. Qualquer outra mensagem: repete o menu sem confirmar nada.
    reset();
    say(R_INVALIDO);
  };

  handle();

  for (const reply of out) {
    const json = { from, phoneNumberId, reply };
    // O pedido completo vai junto na saída para a equipe ver no histórico e notificar.
    if (pedido) json.pedido = pedido;
    if (aviso) json.aviso = aviso;
    result.push({ json });
  }
}

return result;
