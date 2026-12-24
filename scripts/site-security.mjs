import { readdirSync, readFileSync } from 'node:fs';
import { relative } from 'node:path';
import { join } from 'node:path';

export const headers = {
  'Content-Security-Policy': [
    "default-src 'none'", "base-uri 'none'", "form-action 'none'", "frame-ancestors 'none'",
    "object-src 'none'", "script-src 'self'", "style-src 'self' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com", "img-src 'self'", "connect-src 'self'",
    "frame-src https://www.google.com", "upgrade-insecure-requests",
  ].join('; '),
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Strict-Transport-Security': 'max-age=31536000',
  'Cross-Origin-Opener-Policy': 'same-origin',
};
export const cloudflareHeaders = ['/*', ...Object.entries(headers).map(([k,v]) => '  ' + k + ': ' + v),
  '/revision.json', '  Cache-Control: no-store', '  X-Robots-Tag: noindex',
  '/admin*', '  X-Robots-Tag: noindex, nofollow', ''].join('\n');

// Indicadores locais. Nunca incluir o conteúdo encontrado no erro ou log.
export function hasCredential(text) {
  return /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----|\b(?:gh[pousr]_|github_pat_|sk_live_|sb_secret_|sk-proj-)[A-Za-z0-9_-]{18,}|\bAKIA[A-Z0-9]{16}\b|\beyJ[\w-]{10,}\.eyJ[\w-]{10,}\.[\w-]{12,}/.test(text)
    || /(?:service_role_key|access_token|api_key|webhook_secret)[ \t]*["']?[ \t]*[:=][ \t]*["']?[\w-]{20,}/i.test(text);
}

export function verifyOutput(dir, assets) {
  const expected = new Set(['index.html', 'revision.json', '_headers', ...assets.map(item => item.path)]);
  for (const entry of readdirSync(dir, { recursive: true, withFileTypes: true })) {
    if (entry.isDirectory()) continue;
    const file = join(entry.parentPath, entry.name);
    const path = relative(dir, file).replaceAll('\\', '/');
    if (!entry.isFile() || (!expected.delete(path) && !/^assets\/[\w-]+\.(js|css)$/.test(path))) {
      throw new Error('Arquivo fora da lista de publicação');
    }
    if (/\.(js|css|json|html)$/.test(path)) {
      const text = readFileSync(file, 'utf8');
      if (hasCredential(text) || /drive\.google\.com|supabase\.co|VITE_[A-Z_]+|_drive_listing/.test(text)) {
        throw new Error('Configuração privada ou não aprovada no pacote público');
      }
    }
  }
  if (expected.size) throw new Error('Pacote público incompleto');
}
