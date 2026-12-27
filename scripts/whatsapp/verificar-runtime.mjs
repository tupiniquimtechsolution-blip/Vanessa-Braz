// Uso antes de preparar integrações externas, separado do build da vitrine.
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const cwd = fileURLToPath(new URL('../../apps/n8n/', import.meta.url));
const check = spawnSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['audit', '--audit-level=high'], {
  cwd, shell: process.platform === 'win32', stdio: 'inherit', timeout: 120000,
});
if (check.error || check.status !== 0) {
  throw new Error('Auditoria do n8n pendente ou com alertas altos/críticos. Somente ensaio local.');
}
