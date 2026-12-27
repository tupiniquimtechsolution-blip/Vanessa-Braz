import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { hasCredential, headers, cloudflareHeaders } from '../../scripts/site-security.mjs';
import { businessInfo, businessPhoneUrl, embeddedMap } from '../../src/lib/data';
import { isValidBookingRequest } from '../../src/lib/booking-request';
import { readChoices } from '../../src/lib/service-menu';

describe('controles da vitrine', () => {
  it('verifica arquivos sensíveis e indicadores de credenciais sem imprimir valores', () => {
    const issues: string[] = [];
    function scan(dir: string) {
      for (const entry of readdirSync(dir, { withFileTypes: true })) {
        if (['node_modules', 'dist', '.git', 'coverage'].includes(entry.name)) continue;
        const file = join(dir, entry.name);
        if (entry.isDirectory()) scan(file);
        else if (entry.isFile()) {
          const blocked = /^(?:\.env(?:\..*)?|\.dev\.vars(?:\..*)?|secrets\.json|.*\.(pem|key|p12|pfx))$/i;
          if (blocked.test(entry.name) && entry.name !== '.env.example') issues.push(relative('.',file));
          else if (/\.(tsx?|jsx?|mjs|css|jsonc?|sql|md|ya?ml|toml|example|html|py)$/.test(file) &&
            hasCredential(readFileSync(file, 'utf8'))) issues.push(relative('.',file));
        }
      }
    }
    scan('.');
    expect(issues).toEqual([]);
    expect(hasCredential('access_token=' + 'a'.repeat(31))).toBe(true);
  });
  it('limita a execução à origem do salão e restringe incorporação e referências', () => {
    const csp = headers['Content-Security-Policy'].split('; ');
    expect(csp).toEqual(expect.arrayContaining(["default-src 'none'", "script-src 'self'",
      "frame-ancestors 'none'", "base-uri 'none'", "form-action 'none'", "object-src 'none'",
      'frame-src ' + new URL(embeddedMap).origin]));
    expect(cloudflareHeaders).not.toMatch(/unsafe-inline|unsafe-eval/);
    expect(headers['Referrer-Policy']).toBe('no-referrer');
    expect(headers['X-Content-Type-Options']).toBe('nosniff');
    const html = readFileSync('index.html', 'utf8');
    const entry = '<script type="module" src="/src/main.tsx"></script>';
    expect(html).toContain(entry);
    const inline = /<(?:script|style)\b/i;
    expect(html.replace(entry, '')).not.toMatch(inline);
    for (const example of ['<SCRIPT>', '<Style media="screen">', '<ScRiPt type="module">']) {
      expect(example).toMatch(inline);
    }
  });
  it('mantém os canais oficiais e não aceita áreas íntimas pela URL', () => {
    expect(businessPhoneUrl).toBe('tel:+' + businessInfo.whatsapp);
    expect(new URL(businessInfo.instagramUrl).origin).toBe('https://www.instagram.com');
    expect(readChoices(new URLSearchParams('servico=d17'))).toEqual([]);
  });
  it('recusa campos com quebras de linha ou controles de direção do texto', () => {
    const request = { name: 'Teste', service: 'Corte', date: '2030-01-15', time: '15:30' };
    for (const char of ['\n', '\r', '\u202e', '\u2066', '\u0085']) {
      expect(isValidBookingRequest({...request, service:'Corte' + char + 'Teste'}, '2029-01-01')).toBe(false);
    }
  });
});
