import { renderToString } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { ProveedorIdioma } from '../i18n/Idioma';
import { LectorCarga } from './LectorCarga';

const pintar = (ruta: string) =>
  renderToString(
    <MemoryRouter initialEntries={[ruta]}>
      <ProveedorIdioma idioma="es" cambiarIdioma={() => {}}>
        <LectorCarga />
      </ProveedorIdioma>
    </MemoryRouter>,
  );

describe('LectorCarga', () => {
  it('pinta el botón flotante en el primer render, antes de que llegue el lector', () => {
    const html = pintar('/');
    expect(html).toContain('class="lector-boton"');
    expect(html).toMatch(/aria-label="Escuchar la página \d+ min · \d+ secciones"/);
    expect(html).toMatch(/\d+ min/);
  });

  it('no pinta nada en una página sin guion con audio', () => {
    expect(pintar('/aviso-legal')).toBe('');
  });
});
