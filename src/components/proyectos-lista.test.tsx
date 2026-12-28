import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { proyectos } from '../data/proyectos';
import { proximos } from '../data/proximamente';
import { TIPOS } from '../data/tipos';
import { ProveedorIdioma } from '../i18n/Idioma';
import { Proyectos } from '../pages/Proyectos';
import { textos } from '../i18n/textos';
import { FiltroBotones } from './FiltroBotones';
import { TarjetaProxima } from './TarjetaProxima';
import { MenuProyectos } from './MenuProyectos';
import { Pliegue } from './Pliegue';

const envolver = (nodo: React.ReactNode, ruta = '/proyectos') =>
  renderToString(
    <StaticRouter location={ruta}>
      <ProveedorIdioma idioma="es" cambiarIdioma={() => {}}>
        {nodo}
      </ProveedorIdioma>
    </StaticRouter>,
  );

describe('Pliegue', () => {
  it('pliega con un <details> nativo (nunca hidden): el lector lo abre al llegar a una sección de dentro', () => {
    const html = envolver(
      <Pliegue resumen="Ver los 3 restantes">
        <p data-guion="dentro">x</p>
      </Pliegue>,
    );
    expect(html).toMatch(/<details class="pliegue"><summary>Ver los 3 restantes<\/summary>/);
    expect(html).not.toMatch(/hidden/);
    expect(html).toContain('data-guion="dentro"');
  });
});

describe('FiltroBotones', () => {
  it('cada botón lleva su texto y su cuenta, y solo el elegido va con aria-pressed="true"', () => {
    const html = envolver(
      <FiltroBotones
        etiqueta="Tipo"
        valor="b"
        alElegir={() => {}}
        opciones={[
          { valor: 'a', texto: 'Todos', cuenta: 5 },
          { valor: 'b', texto: 'Juegos', cuenta: 2 },
        ]}
      />,
    );
    expect(html).toContain('aria-label="Tipo"');
    expect(html).toMatch(/aria-pressed="false">Todos<span class="filtro-cuenta">5</);
    expect(html).toMatch(/aria-pressed="true">Juegos<span class="filtro-cuenta">2</);
  });
});

describe('menú de proyectos', () => {
  it('va cerrado por defecto (aria-expanded="false"), agrupado por tipo y acaba en el enlace a /proyectos', () => {
    const html = envolver(<MenuProyectos alNavegar={() => {}} />, '/');
    expect(html).toContain('aria-expanded="false"');
    expect(html).toContain('aria-controls="submenu-proyectos"');
    for (const tipo of TIPOS.filter((t) => proyectos.some((p) => p.tipo === t))) {
      expect(html).toContain(textos.es[`tipo.${tipo}`]);
    }
    expect(html).toMatch(
      /<a [^>]*href="\/proyectos\/?"[^>]*class="submenu-todos"|<a [^>]*class="submenu-todos"[^>]*href="\/proyectos\/?"/,
    );
  });
});

describe('página /proyectos', () => {
  const html = envolver(<Proyectos />);

  it('tiene un h1, un h2 por cada tipo con proyectos y todas las fichas', () => {
    expect(html.match(/<h1/g)).toHaveLength(1);
    for (const tipo of TIPOS.filter((t) => proyectos.some((p) => p.tipo === t))) {
      expect(html).toContain(`>${textos.es[`tipo.${tipo}`]}<`);
    }
    for (const p of proyectos) expect(html).toContain(`/proyectos/${p.slug}`);
  });

  it('lleva los próximos al final y sin nada oculto con hidden', () => {
    expect(html).not.toMatch(/\shidden[\s=>]/);
    for (const p of proximos) expect(html).toContain(p.nombre);
    expect(html.lastIndexOf('proximamente')).toBeGreaterThan(html.lastIndexOf('proyectos-grupo'));
  });
});

describe('TarjetaProxima', () => {
  it('enlaza el código solo si la entrada trae su repo público', () => {
    const ade = proximos.find((p) => p.slug === 'galivelop-ade')!;
    const html = envolver(<TarjetaProxima proximo={ade} />);
    expect(html).toContain('href="https://github.com/Zeldris/galivelop-ade"');
    expect(html).toContain('aria-label="Ver el código · Galivelop ADE"');
    expect(envolver(<TarjetaProxima proximo={{ ...ade, codigo: undefined }} />)).not.toContain(
      '<a ',
    );
  });
});
