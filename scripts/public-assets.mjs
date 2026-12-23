import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { basename, join } from 'node:path';

export const selection = JSON.parse(readFileSync(new URL('./drive-selection.json', import.meta.url), 'utf8'));
export const assets = selection.items.flatMap(({ original, sha256, outputs }) =>
  outputs ?? [{ path: 'media/source/images/' + original, sha256 }]);

export function verifyBytes(bytes, sha256, name) {
  if (createHash('sha256').update(bytes).digest('hex') !== sha256) {
    throw new Error('Conteúdo divergente da seleção do Drive: ' + name);
  }
}

export function checkDrive(directory) {
  for (const { original, sha256 } of selection.items) {
    if (original !== basename(original)) throw new Error('Nome inválido');
    verifyBytes(readFileSync(join(directory, original)), sha256, original);
  }
  console.log(selection.items.length + ' originais conferidos.');
}

function revision() {
  const sha = process.env.WORKERS_CI_COMMIT_SHA || process.env.CF_PAGES_COMMIT_SHA || process.env.VERCEL_GIT_COMMIT_SHA;
  if (sha && /^[a-f0-9]{40}$/.test(sha)) return sha;
  try {
    return execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8', stdio: ['ignore','pipe','ignore'] }).trim();
  } catch {
    return 'local';
  }
}

// Vite serve o acervo local durante o desenvolvimento. O build inclui apenas a seleção.
export function publicAssets() {
  return {
    name: 'vanessa-public-assets',
    apply: 'build',
    generateBundle() {
      for (const { path, sha256 } of assets) {
        if (!/^(brand|media\/(source\/images|optimized\/web))\/[\w .()-]+\.(jpeg|webp|png)$/.test(path)) {
          throw new Error('Caminho de publicação inválido: ' + path);
        }
        const source = readFileSync(join('apps/web/public', path));
        verifyBytes(source, sha256, path);
        this.emitFile({ type: 'asset', fileName: path, source });
      }
      const info = { project: 'vanessa-braz', commit: revision(), files: assets.length };
      this.emitFile({ type: 'asset', fileName: 'revision.json', source: JSON.stringify(info) });
    },
  };
}
