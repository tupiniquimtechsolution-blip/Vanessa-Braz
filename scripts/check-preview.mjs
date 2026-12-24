import { get as httpGet } from 'node:http';
import { get as httpsGet } from 'node:https';
import { assets, verifyBytes } from './public-assets.mjs';
import { headers as expectedHeaders } from './site-security.mjs';

const [address, commit] = process.argv.slice(2);
if (!address || !/^[a-f0-9]{40}$/.test(commit || '')) {
  throw new Error('Use npm run check:preview -- URL SHA_COMPLETO');
}
const base = new URL(address);
if (base.protocol !== 'https:' && !(base.protocol === 'http:' && base.hostname === '127.0.0.1')) {
  throw new Error('Prévia sem HTTPS');
}
const request = base.protocol === 'https:' ? httpsGet : httpGet;

async function get(path, type) {
  const url = new URL(path, base.origin);
  url.searchParams.set('v', commit);
  // A Cloudflare aplica o fallback SPA em navegações. fetch do Node força o modo cors.
  const headers = type === 'text/html' ? { 'Sec-Fetch-Mode': 'navigate', Accept: 'text/html' } : {};
  const signal = AbortSignal.timeout(30000);
  const response = await new Promise((resolve, reject) => {
    request(url, { headers, signal }, resolve).on('error', reject);
  });
  for (const [key, value] of Object.entries(expectedHeaders)) {
    if (response.headers[key.toLowerCase()] !== value) {
      response.resume();
      throw new Error('Cabeçalho ausente ou divergente em ' + path + ' — ' + key);
    }
  }
  const mime = response.headers['content-type'] || '';
  if (response.statusCode !== 200 || !mime.includes(type)) {
    response.resume();
    throw new Error(path + ' — HTTP ' + response.statusCode + ', esperado ' + type + ', recebido ' + mime);
  }
  const chunks = [];
  for await (const chunk of response) chunks.push(chunk);
  return Buffer.concat(chunks);
}
const revision = JSON.parse((await get('/revision.json', 'application/json')).toString());
if (revision.project !== 'vanessa-braz' || revision.commit !== commit || revision.files !== assets.length) {
  throw new Error('A hospedagem não corresponde ao commit solicitado.');
}
const routes = ['/', '/agendar', '/servicos', '/servicos/cabelos', '/servicos/unhas', '/servicos/depilacao', '/galeria', '/contato', '/localizacao', '/termos', '/politica-de-privacidade'];
const bundles = await Promise.all(routes.map(async path => {
  const html = (await get(path, 'text/html')).toString();
  const script = html.match(/src="(\/assets\/[^"]+\.js)"/)?.[1];
  if (!script || !html.includes('/brand/favicon.png')) throw new Error('Aplicação inesperada em ' + path);
  return script;
}));
if (new Set(bundles).size !== 1) throw new Error('As rotas apontam para versões diferentes.');
await get(bundles[0], 'javascript');
const css = (await get('/', 'text/html')).toString().match(/href="(\/assets\/[^"]+\.css)"/)?.[1];
if (!css) throw new Error('Estilos ausentes');
await get(css, 'text/css');
for (let i = 0; i < assets.length; i += 4) {
  await Promise.all(assets.slice(i, i + 4).map(async ({ path, sha256 }) => {
    verifyBytes(await get('/' + path, 'image/'), sha256, path);
  }));
}
console.log('PASS', base.origin, commit, routes.length, 'rotas e', assets.length, 'arquivos.');
