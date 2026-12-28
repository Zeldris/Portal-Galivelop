import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

// `node scripts/indexnow.mjs cambios` sobre un dist/ de mentira y un sitemap «publicado» que se le da en lugar de la red.
const SITIO = 'https://zeldris.github.io/Portal-Galivelop/';
const sitemap = (urls: [string, string?][]) =>
  `<urlset>\n${urls
    .map(([d, f]) => `<url><loc>${SITIO}${d}</loc>${f ? `<lastmod>${f}</lastmod>` : ''}</url>`)
    .join('\n')}\n</urlset>\n`;

describe('IndexNow', () => {
  it('manda las nuevas, las cambiadas y las que salen del sitemap y siguen respondiendo', () => {
    const tmp = mkdtempSync(join(tmpdir(), 'indexnow-'));
    try {
      const antes = sitemap([
        ['igual/', '2026-01-01'],
        ['cambia/', '2026-01-01'],
        ['en/antigua/', '2026-01-01'],
        ['en/sin-fecha/'],
        ['en/borrada/', '2026-01-01'],
      ]);
      const archivos = {
        'dist/sitemap.xml': sitemap([
          ['igual/', '2026-01-01'],
          ['cambia/', '2026-02-02'],
          ['en/nueva/', '2026-01-01'],
        ]),
        'dist/en/antigua/index.html': '',
        'dist/en/sin-fecha/index.html': '',
        'red.mjs': `globalThis.fetch = async () => new Response(${JSON.stringify(antes)});`,
      };
      for (const [ruta, texto] of Object.entries(archivos)) {
        mkdirSync(dirname(join(tmp, ruta)), { recursive: true });
        writeFileSync(join(tmp, ruta), texto);
      }
      const salida = execFileSync(
        'node',
        ['--import', './red.mjs', resolve(__dirname, '../scripts/indexnow.mjs'), 'cambios'],
        { cwd: tmp, encoding: 'utf8' },
      );
      expect(JSON.parse(salida.trim().replace(/^urls=/, ''))).toEqual(
        ['cambia/', 'en/nueva/', 'en/antigua/', 'en/sin-fecha/'].map((d) => SITIO + d),
      );
    } finally {
      rmSync(tmp, { recursive: true, force: true });
    }
  });
});
