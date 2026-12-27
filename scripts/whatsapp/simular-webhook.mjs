// Simula o webhook da Meta no n8n local (fluxo de teste).
// Uso: runtime\node\node.exe scripts\whatsapp\simular-webhook.mjs <telefone> [opções]
//   <texto> [nome]                 texto livre
//   --site=inicio|visita|servicos|contato|pedido [nome]
//   --midia                        simula imagem
//   --status                       simula evento de status
// Endereço: VB_WEBHOOK_URL (padrão http://localhost:5678/webhook/vb-teste).

const destination = new URL(process.env.VB_WEBHOOK_URL || 'http://127.0.0.1:5678/webhook/vb-teste');
if (!['localhost', '127.0.0.1'].includes(destination.hostname) ||
    destination.protocol !== 'http:' || destination.pathname !== '/webhook/vb-teste' ||
    destination.username || destination.password || destination.search || destination.hash) {
  throw new Error('Use apenas o webhook simulado local.');
}
destination.hostname = '127.0.0.1';

const raw = process.argv.slice(2);
const flags = raw.filter(a => a.startsWith('--'));
const pos = raw.filter(a => !a.startsWith('--'));
const from = (pos[0] || '').replace(/\D/g, '');
if (from.length < 10 || from.length > 15) {
  console.log('Uso: simular-webhook.mjs <telefone> [texto|--site=...|--midia|--status] [nome]');
  process.exit(1);
}

const siteFlag = flags.find(f => f.startsWith('--site='));
const site = siteFlag ? siteFlag.slice(7) : '';
const isMidia = flags.includes('--midia');
const isStatus = flags.includes('--status');
const nome = (site ? pos[1] : pos[2]) || 'Cliente Teste';
const agora = String(Math.floor(Date.now() / 1000));

const sites = {
  inicio: 'Olá! Vim pelo site e gostaria de iniciar um atendimento.\n[VBINICIO]',
  visita: 'Olá! Gostaria de combinar uma visita ao salão.\n[VBVISITA]',
  servicos: 'Olá! Gostaria de conhecer os serviços do salão.\n[VBSERVICOS]',
  contato: 'Olá! Vim pelo site e quero falar com a Vanessa.\n[VBCONTATO]',
  pedido:
    'Oi, vim através do site Vanessa Braz!\n' +
    'Nome: ' + nome + '\n' +
    'Serviço: Corte e escova\n' +
    'Data: ' + dataFutura(3) + '\n' +
    'Horário: 14:00\n' +
    'Origem: Site Vanessa Braz\n' +
    '[VBPEDIDO]',
};

function dataFutura(dias) {
  const d = new Date(Date.now() - 3 * 3600 * 1000 + dias * 86400000);
  return String(d.getUTCDate()).padStart(2, '0') + '/' +
    String(d.getUTCMonth() + 1).padStart(2, '0') + '/' + d.getUTCFullYear();
}

let message;
if (isStatus) {
  message = null;
} else if (isMidia) {
  message = { from, id: 'wamid.teste.' + Date.now(), timestamp: agora, type: 'image', image: { id: 'TESTE' } };
} else if (site) {
  if (!Object.hasOwn(sites, site)) {
    console.error('Preset --site inválido. Use: ' + Object.keys(sites).join(', '));
    process.exit(1);
  }
  message = { from, id: 'wamid.teste.' + Date.now(), timestamp: agora, type: 'text', text: { body: sites[site] } };
} else {
  if (!pos[1]) {
    console.log('Uso: simular-webhook.mjs <telefone> <texto> [nome]');
    process.exit(1);
  }
  message = { from, id: 'wamid.teste.' + Date.now(), timestamp: agora, type: 'text', text: { body: pos[1] } };
}

const value = {
  messaging_product: 'whatsapp',
  metadata: { display_phone_number: '15550000000', phone_number_id: 'TESTE' },
  contacts: [{ profile: { name: nome }, wa_id: from }],
};
if (message) value.messages = [message];
else value.statuses = [{ id: 'wamid.teste.' + Date.now(), status: 'delivered', timestamp: agora, recipient_id: from }];

const payload = {
  object: 'whatsapp_business_account',
  entry: [{ id: 'TESTE', changes: [{ field: 'messages', value }] }],
};

const res = await fetch(destination, {
  redirect: 'error', signal: AbortSignal.timeout(10000),
  method: 'POST',
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify(payload),
});
console.log('HTTP ' + res.status + ' no simulador local');
if (!res.ok) process.exitCode = 1;
