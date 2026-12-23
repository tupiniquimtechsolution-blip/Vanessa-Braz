import { assets, verifyBytes } from './public-assets.mjs';

const [address, commit] = process.argv.slice(2);
if (!address || !/^[a-f0-9]{40}$/.test(commit || '')) {
  throw new Error('Use npm run check:preview -- URL SHA_COMPLETO');
}
const base = new URL(address);
if (base.protocol !== 'https:' && base.hostname !== '127.0.0.1') throw new Error('Prévia sem HTTPS');
async function get(path, type) {
  const url = new URL(path, base.origin);
  url.searchParams.set('v', commit);
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(20000) });
  if (!response.ok || !response.headers.get('content-type')?.includes(type)) {
    throw new Error(path + ' — HTTP ' + response.status + ', esperado ' + type);
  }
  return response;
}
const revision = await (await get('/revision.json', 'application/json')).json();
if (revision.project !== 'vanessa-braz' || revision.commit !== commit || revision.files !== assets.length) {
  throw new Error('A hospedagem não corresponde ao commit solicitado.');
}
const routes = ['/', '/agendar', '/servicos', '/galeria', '/contato', '/termos', '/politica-de-privacidade'];
let bundle;
for (const path of routes) {
  const html = await (await get(path, 'text/html')).text();
  const script = html.match(/src="(\/assets\/[^"]+\.js)"/)?.[1];
  if (!script || (bundle && script !== bundle) || !html.includes('/brand/favicon.png')) {
    throw new Error('Aplicação inesperada em ' + path);
  }
  bundle = script;
}
await (await get(bundle, 'javascript')).arrayBuffer();
for (const { path, sha256 } of assets) {
  const bytes = await (await get('/' + path, 'image/')).arrayBuffer();
  verifyBytes(Buffer.from(bytes), sha256, path);
}
console.log('PASS', base.origin, commit, routes.length, 'rotas e', assets.length, 'arquivos.');
