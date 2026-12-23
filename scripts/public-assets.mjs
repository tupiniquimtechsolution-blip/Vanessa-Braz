import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { basename, join } from 'node:path';

export const selection = JSON.parse(readFileSync(new URL('./drive-selection.json', import.meta.url), 'utf8'));
export const portfolioAssets = selection.items.flatMap(({ original, sha256, outputs }) =>
  outputs ?? [{ path: 'media/source/images/' + original, sha256 }]);

const albums = JSON.parse(readFileSync(new URL('../src/lib/service-albums.json', import.meta.url), 'utf8'));

export function collectServiceAssets(collections) {
  const sources = new Set([selection.folder]);
  const files = new Set();
  return ['Cabelos', 'Unhas'].flatMap((category) => {
    const { folder, items } = collections[category];
    if (!folder && items.length === 0) return [];
    if (!/^https:\/\/drive\.google\.com\/drive\/folders\/[a-zA-Z0-9_-]+$/.test(folder) || sources.has(folder)) {
      throw new Error('Pasta de serviço inválida ou compartilhada com outra coleção');
    }
    sources.add(folder);
    return items.map(({ path, sha256, alt }) => {
      if (!path?.startsWith('media/services/' + category.toLowerCase() + '/') ||
          !/^[a-zA-Z0-9_-]+\.(jpe?g|webp|png)$/.test(path.split('/').slice(3).join('/')) ||
          !alt?.trim() || !/^[a-f0-9]{64}$/.test(sha256) || files.has(path)) {
        throw new Error('Foto de serviço inválida ou repetida');
      }
      files.add(path);
      return { path, sha256 };
    });
  });
}

export const serviceAssets = collectServiceAssets(albums);
export const assets = [...portfolioAssets, ...serviceAssets];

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
        if (!/^(brand|media\/(source\/images|optimized\/web|services\/(?:cabelos|unhas)))\/[\w .()-]+\.(jpe?g|webp|png)$/.test(path)) {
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
