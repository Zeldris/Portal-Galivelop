import { renderToString } from 'react-dom/server';
import { Route, Routes, StaticRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { entradas, type EntradaDiario as Entrada } from '../data/diario';
import { buscarPersonaPorId } from '../data/equipo';
import { ProveedorIdioma } from '../i18n/Idioma';
import { anioReciente } from '../data/diario-indice';
import { BloqueDiario, Diario, IndiceDiario, siguienteTanda } from './Diario';
import { Miembro } from './Miembro';

// Índice con muchas entradas, filtros desde la dirección y bloque «Del diario» (Q-53 a Q-57).

const base = entradas[0];
const autor = buscarPersonaPorId(base.autor)!;

type Idioma = 'es' | 'gl' | 'en';
const envolver = (pagina: React.ReactNode, ubicacion: string, idioma: Idioma = 'es') =>
  renderToString(
    <StaticRouter location={ubicacion}>
      <ProveedorIdioma idioma={idioma} cambiarIdioma={() => {}}>
        {pagina}
      </ProveedorIdioma>
    </StaticRouter>,
  );

const PROYECTOS_PRUEBA = ['tarkor', 'galivelop-workflow'] as const;
const TIPOS_PRUEBA = ['taller', 'proyecto', 'relato'] as const;

/** `n` entradas inventadas, de la más nueva (noviembre de 2026) a la más vieja, de 2 en 2 por mes; tipo y proyecto rotan. */
const muchas = (n: number): Entrada[] =>
  Array.from({ length: n }, (_, k) => {
    const mes = 11 - Math.floor(k / 2); // 11, 11, 10, 10, …; al bajar de 1 pasa a diciembre de 2025
    const anio = mes >= 1 ? 2026 : 2025;
    const m = mes >= 1 ? mes : mes + 12;
    return {
      ...base,
      slug: `prueba-${String(k).padStart(2, '0')}`,
      fecha: `${anio}-${String(m).padStart(2, '0')}-${k % 2 ? '05' : '20'}`,
      tipo: TIPOS_PRUEBA[k % 3],
      proyecto: k % 4 === 3 ? undefined : PROYECTOS_PRUEBA[k % 2],
      titulo: { es: `Título ${k}`, gl: `Título ${k}`, en: `Title ${k}` },
    };
  });

const indice = (
  lista: Entrada[],
  ubicacion = '/diario',
  visibles?: number,
  idioma: Idioma = 'es',
) => envolver(<IndiceDiario lista={lista} visiblesIniciales={visibles} />, ubicacion, idioma);
const tarjetas = (html: string) => (html.match(/class="diario-tarjeta"/g) ?? []).length;

describe('Diario (índice con muchas entradas)', () => {
  it('con 10 entradas muestra los filtros y con 9 no', () => {
    expect(indice(muchas(10))).toContain('class="diario-filtros"');
    expect(indice(muchas(9))).not.toContain('diario-filtros');
    expect(indice(muchas(9))).not.toContain('diario-chip');
  });

  it('los chips de proyecto son solo los que tienen alguna entrada', () => {
    const html = indice(muchas(12));
    expect(html).toContain('>Tarkor<');
    expect(html).toContain('>Galivelop-workflow<');
    expect(html).not.toContain('>toVeriAI<');
  });

  it('?tipo= filtra la lista y marca el chip con aria-pressed', () => {
    const lista = muchas(12);
    const html = indice(lista, '/diario?tipo=relato');
    expect(tarjetas(html)).toBe(lista.filter((e) => e.tipo === 'relato').length);
    expect(html).toMatch(/aria-pressed="true"[^>]*>Relato</);
    expect(html).not.toContain('Título 0<'); // la 0 es de taller
  });

  it('?proyecto= filtra por proyecto', () => {
    const lista = muchas(12);
    const html = indice(lista, '/diario?proyecto=tarkor');
    expect(tarjetas(html)).toBe(lista.filter((e) => e.proyecto === 'tarkor').length);
  });

  it('un valor desconocido en la dirección cuenta como «Todo»', () => {
    const lista = muchas(12);
    const html = indice(lista, '/diario?tipo=inventado&proyecto=no-existe', 99);
    expect(tarjetas(html)).toBe(lista.length);
    expect(html).toContain(`>${lista.length} entradas<`);
    expect(html).toMatch(/aria-pressed="true"[^>]*>Todo</);
    expect(html).toMatch(/aria-pressed="true"[^>]*>Todos</);
  });

  it('con menos de 10 entradas la dirección filtra igual, sin chips y con forma de quitar el filtro', () => {
    const lista = muchas(9);
    const html = indice(lista, '/diario?proyecto=tarkor');
    expect(tarjetas(html)).toBe(lista.filter((e) => e.proyecto === 'tarkor').length);
    expect(html).not.toContain('diario-chip');
    expect(html).toContain('Quitar los filtros');
    expect(indice(lista)).not.toContain('Quitar los filtros');
  });

  it('sin coincidencias, dice que no hay y ofrece quitar los filtros', () => {
    const solo = muchas(12).map((e) => ({ ...e, tipo: 'taller' as const }));
    const html = indice(solo, '/diario?tipo=relato');
    expect(html).toContain('Ninguna entrada coincide con esos filtros.');
    expect(html).toContain('Quitar los filtros');
    expect(tarjetas(html)).toBe(0);
  });

  it('agrupa por mes con el nombre del mes en cada idioma', () => {
    const lista = muchas(6); // 2 de noviembre, 2 de octubre, 2 de septiembre
    const es = indice(lista);
    expect(es).toContain('>Noviembre de 2026<');
    expect(es).toContain('>Octubre de 2026<');
    expect(es.match(/class="diario-mes"/g)?.length).toBe(3);
    expect(indice(lista, '/diario', undefined, 'gl')).toContain('>Novembro de 2026<');
    expect(indice(lista, '/diario', undefined, 'en')).toContain('>November 2026<');
  });

  it('los años anteriores al de la entrada más reciente van plegados, sin atributo open', () => {
    const html = indice(muchas(24), '/diario', 99); // las dos últimas caen en diciembre de 2025
    expect(html).toContain('<details class="diario-anio"><summary>2025 · 2 entradas</summary>');
    expect(html).not.toContain('<details class="diario-anio" open');
    expect(html.indexOf('Diciembre de 2025')).toBeGreaterThan(html.indexOf('<details'));
    expect(html.indexOf('Noviembre de 2026')).toBeLessThan(html.indexOf('<details'));
  });

  it('muestra 12 y «Ver más», con el contador de lo mostrado y del total', () => {
    const html = indice(muchas(30));
    expect(tarjetas(html)).toBe(12);
    expect(html).toContain('Mostrando 12 de 30 entradas');
    expect(html).toContain('>Ver más<');
    expect(html).toContain('aria-live="polite"');
  });

  it('en la última tanda no hay «Ver más» y el contador dice el total', () => {
    const html = indice(muchas(30), '/diario', 36);
    expect(tarjetas(html)).toBe(30);
    expect(html).not.toContain('Ver más');
    expect(html).toContain('>30 entradas<');
    expect(html).not.toContain('Mostrando');
  });

  it('el contador cuenta lo filtrado y usa el singular', () => {
    const lista = muchas(12).map((e, k) => ({
      ...e,
      tipo: k === 0 ? ('relato' as const) : ('taller' as const),
    }));
    expect(indice(lista, '/diario?tipo=relato')).toContain('>1 entrada<');
  });

  it('siguienteTanda suma 12 sin pasar del total', () => {
    expect(siguienteTanda(12, 30)).toBe(24);
    expect(siguienteTanda(24, 30)).toBe(30);
    expect(siguienteTanda(12, 12)).toBe(12);
  });

  it('la lista, por meses y sin filtros mientras haya menos de 10', () => {
    const html = indice(muchas(5));
    expect(tarjetas(html)).toBe(5);
    expect(html).not.toContain('diario-filtros');
    expect(html).toContain('class="diario-mes"');
  });

  it('la página con los datos reales pinta la lista', () => {
    expect(envolver(<Diario />, '/diario')).toContain('class="diario-mes"');
  });

  it('anioReciente sale de lo que coincide, no de la lista entera', () => {
    const lista = muchas(24); // las dos últimas, de 2025
    expect(anioReciente(lista)).toBe('2026');
    expect(anioReciente(lista.slice(-2))).toBe('2025');
    expect(anioReciente([])).toBeUndefined();
  });
});

describe('Bloque «Del diario»', () => {
  it('el enlace del bloque de un proyecto lleva a un índice que filtra aunque haya pocas entradas', () => {
    const lista = muchas(6);
    const html = indice(lista, '/diario?proyecto=tarkor');
    expect(tarjetas(html)).toBe(lista.filter((e) => e.proyecto === 'tarkor').length);
  });

  it('en un proyecto, las entradas con ese proyecto y un enlace al índice filtrado', () => {
    const html = envolver(<BloqueDiario proyecto="tarkor" />, '/');
    const suyas = entradas.filter((e) => e.proyecto === 'tarkor');
    expect(suyas.length).toBeGreaterThan(0);
    expect(html).toContain('>Del diario<');
    for (const e of suyas) expect(html).toContain(`href="/diario/${e.slug}/"`);
    expect(tarjetas(html)).toBe(Math.min(3, suyas.length));
    expect(html).toContain('href="/diario/?proyecto=tarkor"');
    expect(html).toContain('Todas las entradas de Tarkor');
  });

  it('en un perfil, solo las 3 más recientes de ese autor', () => {
    const suyas = entradas.filter((e) => e.autor === autor.id);
    expect(suyas.length).toBeGreaterThan(3);
    const html = envolver(<BloqueDiario autor={autor.id} />, '/');
    expect(tarjetas(html)).toBe(3);
    for (const e of suyas.slice(0, 3)) expect(html).toContain(`href="/diario/${e.slug}/"`);
    expect(html).not.toContain(`href="/diario/${suyas[3].slug}/"`);
    expect(html).toContain('Ver todo el diario');
  });

  it('sin entradas, no aparece', () => {
    expect(envolver(<BloqueDiario proyecto="proyecto-inventado" />, '/')).toBe('');
    expect(envolver(<BloqueDiario autor="nadie" />, '/')).toBe('');
  });

  it('está en el perfil del autor', () => {
    const html = envolver(
      <Routes>
        <Route path="/equipo/:id" element={<Miembro />} />
      </Routes>,
      `/equipo/${autor.id}`,
    );
    expect(html).toContain('data-guion="del-diario"');
  });

  it('el texto sale en gallego e inglés', () => {
    expect(envolver(<BloqueDiario proyecto="tarkor" />, '/', 'gl')).toContain('>Do diario<');
    expect(envolver(<BloqueDiario proyecto="tarkor" />, '/', 'en')).toContain('>From the journal<');
  });
});
