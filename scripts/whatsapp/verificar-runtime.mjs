// Verifica o ambiente instalado e audita o lock do n8n, separado da vitrine.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const cwd = fileURLToPath(new URL('../../apps/n8n/', import.meta.url));
const read = path => JSON.parse(readFileSync(cwd + path, 'utf8'));
assert.equal(process.versions.node.split('.')[0], '24', 'O ensaio requer Node.js 24.');
const version = read('package.json').dependencies.n8n;
const lock = read('package-lock.json').packages;
assert.equal(lock['node_modules/n8n'].version, version, 'Confira a revisão do lockfile.');
assert.equal(read('node_modules/n8n/package.json').version, version, 'Use uma cópia limpa da candidata.');
// Verifica também a versão de cada dependência registrada pela instalação local.
const installed = read('node_modules/.package-lock.json').packages;
assert.equal(installed['node_modules/n8n'].version, version);
for (const [path, pkg] of Object.entries(installed)) {
  assert.equal(pkg.version, lock[path]?.version, 'Dependência divergente. Reinstale em uma cópia limpa. ' + path);
}
const windows = process.platform === 'win32';
const check = spawnSync(windows ? 'npm.cmd' : 'npm', ['audit', '--audit-level=high'], {
  cwd, shell: windows, stdio: 'inherit', timeout: 120000,
});
if (check.error || check.status !== 0) {
  throw new Error('Auditoria do n8n pendente ou com alertas altos/críticos. Uso externo bloqueado.');
}
