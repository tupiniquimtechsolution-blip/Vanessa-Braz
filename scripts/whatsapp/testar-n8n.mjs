// Ensaio descartável. Nunca usa o perfil local, a base antiga ou credenciais externas.
import { strict as assert } from 'node:assert';
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { mkdtempSync, readFileSync, rmSync, existsSync } from 'node:fs';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const app = join(root, 'apps/n8n');
const runtime = join(app, 'node_modules/n8n');
const cli = join(runtime, 'bin/n8n');
const file = join(root, 'data/state/n8n-workflow-teste-local.json');
const read = path => JSON.parse(readFileSync(path, 'utf8'));
const version = read(join(runtime, 'package.json')).version;
assert.equal(version, read(join(app, 'package.json')).dependencies.n8n);
assert.equal(process.versions.node.split('.')[0], '24');
const workflow = read(file);
assert.equal(workflow.active, false);
assert.equal(workflow.nodes.length, 8);
assert.equal(workflow.nodes.filter(n => n.type === 'n8n-nodes-base.webhook' && n.parameters.path === 'vb-teste').length, 1);
for (const n of workflow.nodes) {
  assert(!n.credentials && ['webhook', 'code', 'filter'].includes(n.type.replace(/^n8n-nodes-base\./, '')));
}

async function freePort() {
  const socket = createServer();
  socket.listen(0, '127.0.0.1');
  await once(socket, 'listening');
  const port = socket.address().port;
  await new Promise(resolve => socket.close(resolve));
  return port;
}
const port = await freePort();
let broker;
do { broker = await freePort(); } while (port === broker);
const address = 'http://127.0.0.1:' + port;
const temp = mkdtempSync(join(tmpdir(), 'vb-ensaio-'));
const dbPath = join(temp, '.n8n/database.sqlite');
const env = {
  HOME: temp, USERPROFILE: temp, TEMP: temp, TMP: temp, TMPDIR: temp, PATH: process.env.PATH,
  N8N_USER_FOLDER: temp, N8N_HOST: 'localhost', N8N_PORT: String(port), N8N_PROTOCOL: 'http',
  N8N_LISTEN_ADDRESS: '127.0.0.1', N8N_RUNNERS_BROKER_LISTEN_ADDRESS: '127.0.0.1',
  N8N_RUNNERS_BROKER_PORT: String(broker), N8N_BLOCK_ENV_ACCESS_IN_NODE: 'true',
  N8N_DIAGNOSTICS_ENABLED: 'false', N8N_VERSION_NOTIFICATIONS_ENABLED: 'false',
  N8N_PERSONALIZATION_ENABLED: 'false', N8N_TEMPLATES_ENABLED: 'false',
  N8N_COMMUNITY_PACKAGES_ENABLED: 'false', N8N_ENFORCE_SETTINGS_FILE_PERMISSIONS: 'true',
  N8N_SECURE_COOKIE: 'false', GENERIC_TIMEZONE: 'America/Sao_Paulo',
  WEBHOOK_URL: address + '/', VB_WEBHOOK_URL: address + '/webhook/vb-teste',
};
for (const key of ['SystemRoot', 'WINDIR', 'ComSpec', 'PATHEXT']) {
  if (process.env[key]) env[key] = process.env[key];
}
function run(...args) {
  const result = spawnSync(process.execPath, args, { cwd: temp, env, timeout: 120000, encoding: 'utf8' });
  if (result.status !== 0) throw new Error('Etapa local falhou: ' + args[1] + ' ' +
    String(result.error || result.stderr || result.stdout).slice(-600));
}
function query(sql) {
  const db = new DatabaseSync(dbPath, { readOnly: true });
  try { return db.prepare(sql).all(); } finally { db.close(); }
}
async function until(check) {
  const end = Date.now() + 120000;
  do {
    assert.equal(server.exitCode, null, 'n8n encerrou antes do fim do ensaio');
    if (await check()) return;
    await delay(350);
  } while (Date.now() < end);
  throw new Error('Tempo excedido no ensaio local');
}
function outputs(data, name) {
  const table = JSON.parse(data);
  const ref = v => typeof v === 'string' && /^\d+$/.test(v) ? table[Number(v)] : v;
  const nodes = ref(ref(table[0].resultData).runData);
  if (!nodes[name]) return [];
  const last = ref(ref(nodes[name]).at(-1));
  return ref(ref(ref(last.data).main)[0]).map(value => ref(ref(ref(value).json).texto));
}
const cases = [
  ['--site=inicio', 'Digite 1'], ['1', 'depilação'], ['5', 'Vou deixar'], ['MENU', 'Digite 1'],
  ['--midia', 'texto'], ['--site=pedido', 'Recebi'], ['MENU', 'Digite 1'], ['--site=contato', 'Vou deixar'],
  ['FIM', 'Até logo'], ['--status', null], ['--site=visita', 'nome'], ['Ana', 'serviço'],
  ['Corte', 'dia'], ['02/01/' + (new Date().getFullYear()+1), 'horário'], ['14h', 'Recebi'],
  ['--site=servicos', 'depilação'], ['3', 'Mastercard'],
];
let server;
try {
  assert(!existsSync(dbPath));
  run(cli, 'import:workflow', '--input=' + file);
  const workflows = query('SELECT id FROM workflow_entity');
  assert.equal(workflows.length, 1);
  run(cli, 'publish:workflow', '--id=' + workflows[0].id);
  server = spawn(process.execPath, [cli, 'start'], { env, cwd: temp, stdio: 'ignore' });
  await until(() => fetch(address + '/healthz/readiness', { redirect: 'error', signal: AbortSignal.timeout(2000) })
    .then(r => r.ok, () => false));
  await until(() => query('SELECT * FROM webhook_entity').length === 1);
  for (const [index, [input, expected]] of cases.entries()) {
    const number = index + 1;
    run(join(root, 'scripts/whatsapp/simular-webhook.mjs'), '15550000001', input);
    await until(() => query('SELECT id FROM execution_entity WHERE finished = 1 OR status = \'error\'').length >= number);
    const rows = query('SELECT status, data FROM execution_entity e JOIN execution_data d ON d.executionId=e.id ORDER BY e.id');
    assert.equal(rows.length, number);
    const { status, data } = rows.at(-1);
    assert.equal(status, 'success', 'evento ' + number);
    const client = outputs(data, 'Ensaio resposta ao cliente');
    const team = outputs(data, 'Ensaio aviso à Vanessa');
    const mail = outputs(data, 'Ensaio e-mail à equipe');
    assert.equal(client.length, Number(expected !== null));
    if (expected) assert(client[0].includes(expected), 'resposta ' + number);
    assert.equal(team.length, Number([3,6,8,15].includes(number)));
    assert.equal(mail.length, Number([6,15].includes(number)));
    for (const notice of [...team,...mail]) assert(!/15550000001|Ana|Corte|Cliente Teste/.test(notice));
  }
  console.log('PASS n8n', version, process.platform, '17 eventos, 16 respostas, 4 avisos e 2 e-mails simulados');
} finally {
  if (server && server.exitCode === null) {
    const stopped = once(server, 'exit');
    server.kill();
    const force = setTimeout(() => server.kill('SIGKILL'), 12000);
    try { await stopped; } finally { clearTimeout(force); }
  }
  rmSync(temp, { recursive: true, force: true, maxRetries: 8, retryDelay: 400 });
}
