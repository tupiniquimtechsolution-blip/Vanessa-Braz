import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { basename, join } from 'node:path';

// SHA-256 dos originais retirados e IDs de blob Git dos derivados históricos.
// Bloqueia cópias renomeadas inclusive nos álbuns específicos de serviços.
const retired = new Set([
  '60ad02c7fa6b76a9e146f9da3f8ad3541ac86efafd65b9e9a21fb7b6471fd009',
  '83e6342fe9dc57d82fa0396c503c4557ed149252c5b9e5a1aef9d345432c385f',
  '6435adabc2edcfc3b2d45c34ab396abfcbc66afc24b7c10a562650ecf9cf3c69',
  '5edf68ac79b97d343826a48aeefb1458bc4d9954',
  'fcf0ed24d5e42be083ad7c4c6627b45c6a0ad164',
  '02f8fd18bf9398c56a234afc446d23cba0a79459',
  '047f587b1458d04ab303af23f382cfa8acdaf252',
]);

export function assertPublishable(bytes) {
  const hash = createHash('sha256').update(bytes).digest('hex');
  const blob = createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
  if (retired.has(hash) || retired.has(blob)) throw new Error('Mídia retirada do portfólio');
  return hash;
}

export const selection = JSON.parse(readFileSync(new URL('./drive-selection.json', import.meta.url), 'utf8'));
if (selection.items.some(({ sha256 }) => retired.has(sha256))) {
  throw new Error('Mídia retirada do portfólio');
}
export const portfolioAssets = selection.items.flatMap(({ original, sha256, outputs }) =>
  outputs ?? [{ path: 'media/source/images/' + original, sha256 }]);

const albums = JSON.parse(readFileSync(new URL('../src/lib/service-albums.json', import.meta.url), 'utf8'));

export function collectServiceAssets(collections) {
  const sources = new Set([selection.folder]);
  const files = new Set();
  return ['Cabelos', 'Unhas', 'Depilação'].flatMap((category) => {
    if (category === 'Depilação' && !collections[category]) return [];
    const { folder, items } = collections[category];
    if (!folder && items.length === 0) return [];
    if (!/^https:\/\/drive\.google\.com\/drive\/folders\/[a-zA-Z0-9_-]+$/.test(folder) || sources.has(folder)) {
      throw new Error('Pasta de serviço inválida ou compartilhada com outra coleção');
    }
    sources.add(folder);
    return items.map(({ path, sha256, alt }) => {
      if (!path?.startsWith('media/services/' + (category === 'Depilação' ? 'depilacao' : category.toLowerCase()) + '/') ||
          !/^[a-zA-Z0-9_-]+\.(jpe?g|webp|png)$/.test(path.split('/').slice(3).join('/')) ||
          !alt?.trim() || !/^[a-f0-9]{64}$/.test(sha256) || files.has(path)) {
        throw new Error('Foto de serviço inválida ou repetida');
      }
      if (retired.has(sha256)) throw new Error('Mídia retirada do portfólio');
      files.add(path);
      return { path, sha256 };
    });
  });
}

export const serviceAssets = collectServiceAssets(albums);
const illustrations = JSON.parse(readFileSync(new URL('../src/lib/wax-illustrations.json', import.meta.url), 'utf8'));
const cards = JSON.parse(readFileSync(new URL('../src/lib/service-cards.json', import.meta.url), 'utf8'));
const menuAssets = Object.values(cards).filter(card => card.path);
// As ilustrações compartilhadas pelos cartões continuam disponíveis mesmo com álbuns próprios.
export const assets = [...portfolioAssets, ...serviceAssets, ...illustrations, ...menuAssets];

export function verifyBytes(bytes, sha256, name) {
  if (assertPublishable(bytes) !== sha256) {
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
        if (!/^(brand|media\/(menu|source\/images|optimized\/web|services\/(?:cabelos|unhas|depilacao)))\/[\w .()-]+\.(jpe?g|webp|png)$/.test(path)) {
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
