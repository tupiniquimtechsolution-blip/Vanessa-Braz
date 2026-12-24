import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { loadPublicCatalog } from '../../src/lib/public-catalog';

describe('standalone manual public site', () => {
  it('uses confirmed local catalog data even if demo variables are enabled', async () => {
    try {
      vi.stubEnv('VITE_DEMO_CATALOG', 'true');
      vi.stubEnv('VITE_SUPABASE_URL', 'https://invalid.example');
      vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'not-a-real-key');
      expect((await loadPublicCatalog()).services).toEqual([]);
    } finally {
      vi.unstubAllEnvs();
    }
  });

  it('keeps remote catalog and Auth out of the public application entrypoints', () => {
    const read = (path: string) => readFileSync(path, 'utf8');
    expect(read('src/main.tsx')).not.toContain('AuthProvider');
    expect(read('src/lib/public-catalog.ts')).not.toMatch(/tryGetSupabaseClient|fetch\(|demo-data/);
    for (const page of ['Home', 'Services', 'Booking']) {
      expect(read(`src/pages/${page}.tsx`)).toContain('loadPublicCatalog()');
      expect(read(`src/pages/${page}.tsx`)).not.toContain('loadCatalog()');
    }
    expect(read('src/App.tsx')).toContain('path="/admin/*" element={<Navigate to="/" replace />}');
  });
});
