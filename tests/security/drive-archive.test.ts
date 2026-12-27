import { it, expect } from 'vitest';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { selection } from '../../scripts/public-assets.mjs';

it('separa arquivo histórico de mídia ativa e exige cópias idênticas no repositório', () => {
  const archive = JSON.parse(readFileSync('scripts/drive-archive.json', 'utf8'));
  const { files } = JSON.parse(readFileSync('apps/web/public/media/source/media-manifest.json', 'utf8'));
  const live = new Set(selection.items.map((item: { original: string }) => item.original));
  for (const [name, digest] of Object.entries(archive)) {
    expect(live.has(name)).toBe(false);
    const entries = files.filter((row: { original_name: string }) => row.original_name === name);
    expect(entries).toHaveLength(1);
    const file = entries[0];
    expect(file.sha256).toBe(digest);
    expect(basename(file.repository_path)).toBe(name);
    expect(createHash('sha256').update(readFileSync(file.repository_path)).digest('hex')).toBe(digest);
  }
});
