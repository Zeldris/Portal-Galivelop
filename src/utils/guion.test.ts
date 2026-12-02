import { describe, expect, it } from 'vitest';
import {
  minutosDeAudio,
  desplazamiento,
  enfoqueEn,
  gestoPausa,
  anclaGuion,
  enfoqueDelTrozo,
  lectorDisponible,
  guionVale,
  pedidoVigente,
  VIGENCIA_PEDIDO_MS,
  posicionDeFrase,
  rutaNormal,
  teclaPausa,
  type Enfoque,
} from './guion';

const es = 'Uno dos tres cuatro cinco seis siete ocho nueve diez';
const enfoques: Enfoque[] = [
  { frase: 'tres', ver: 'a' },
  { frase: 'seis', ver: 'b' },
  { frase: 'nueve', ver: 'c' },
];

describe('enfoqueEn', () => {
  it('la posición de una frase es su fracción del texto', () => {
    expect(posicionDeFrase(es, 'Uno')).toBe(0);
    expect(posicionDeFrase(es, 'tres')).toBeCloseTo(8 / es.length);
    expect(posicionDeFrase(es, 'zzz')).toBe(-1);
  });
  it('antes de la primera frase no hay enfoque', () => {
    expect(enfoqueEn(es, enfoques, 0)).toBeNull();
    expect(enfoqueEn(es, undefined, 0.5)).toBeNull();
  });
  it('elige el último enfoque alcanzado', () => {
    expect(enfoqueEn(es, enfoques, 0.2)?.ver).toBe('a');
    expect(enfoqueEn(es, enfoques, posicionDeFrase(es, 'seis') + 0.001)?.ver).toBe('b');
    expect(enfoqueEn(es, enfoques, 1)?.ver).toBe('c');
  });
  it('se adelanta un poco a la frase', () => {
    const pos = posicionDeFrase(es, 'seis');
    expect(enfoqueEn(es, enfoques, pos - 0.001, 0.01)?.ver).toBe('b');
    expect(enfoqueEn(es, enfoques, pos - 0.05, 0.01)?.ver).toBe('a');
  });
  it('no depende del orden en que se escriben los enfoques ni falla con una frase ausente', () => {
    const revuelto = [enfoques[2], { frase: 'no está', ver: 'x' }, enfoques[0]];
    expect(enfoqueEn(es, revuelto, 0.95)?.ver).toBe('c');
    expect(enfoqueEn(es, revuelto, 0.3)?.ver).toBe('a');
  });
});

describe('gestos que pausan el lector', () => {
  const en = (selectores: string[]) => ({
    closest: (s: string) => selectores.some((x) => s.split(', ').includes(x)),
  });
  it('la tecla pausa sobre la página, no sobre controles ni editables', () => {
    expect(teclaPausa(' ', null)).toBe(true);
    expect(teclaPausa(' ', en([]))).toBe(true);
    for (const c of ['input', 'textarea', 'select', 'button', 'a', '[contenteditable]', '.lector'])
      expect(teclaPausa(' ', en([c])), c).toBe(false);
    expect(teclaPausa('a', null)).toBe(false);
  });
  it('rueda y táctil no pausan sobre la barra o el botón del lector', () => {
    expect(gestoPausa(null)).toBe(true);
    expect(gestoPausa(en(['.lector']))).toBe(false);
    expect(gestoPausa(en(['.lector-boton']))).toBe(false);
  });
  it('rutaNormal quita la barra final salvo en la raíz', () => {
    expect(rutaNormal('/equipo/')).toBe('/equipo');
    expect(rutaNormal('/')).toBe('/');
  });
});

describe('desplazamiento', () => {
  const zona = { arriba: 70, abajo: 770 };
  it('no mueve la vista si el elemento ya se ve entero', () => {
    expect(desplazamiento(100, 600, zona)).toBe(0);
  });
  it('centra en la zona libre lo que cabe y no se ve entero (también lo que tapa la barra de abajo)', () => {
    expect(desplazamiento(500, 400, zona)).toBe(500 - (70 + 150));
    expect(desplazamiento(-300, 100, zona)).toBe(-300 - (70 + 300));
  });
  it('deja el inicio bajo las barras de arriba si no cabe', () => {
    expect(desplazamiento(900, 1500, zona)).toBe(900 - 86);
    expect(desplazamiento(300, 701, zona)).toBe(300 - 86);
  });
  it('no tiembla si no cabe y su inicio ya está en el primer cuarto de la zona', () => {
    expect(desplazamiento(70, 701, zona)).toBe(0);
    expect(desplazamiento(100, 1500, zona)).toBe(0);
    expect(desplazamiento(70 + 175, 1500, zona)).toBe(0);
    expect(desplazamiento(70 + 176, 1500, zona)).toBe(70 + 176 - 86);
  });
});

describe('enfoqueDelTrozo', () => {
  const trozo = {
    seccion: 's',
    es: 'Primero el uno y luego el dos.',
    gl: 'Primeiro o un e despois o dous.',
    en: 'First one, then two.',
    enfoques: [
      { frase: 'el uno', gl: 'o un', en: 'one', ver: 'a' },
      { frase: 'el dos', gl: 'o dous', en: 'two', ver: 'b' },
    ],
  };
  it('busca la frase en el texto del idioma activo', () => {
    expect(enfoqueDelTrozo(trozo, 'es', 0.5)?.ver).toBe('a');
    expect(enfoqueDelTrozo(trozo, 'en', 0.9)?.ver).toBe('b');
    expect(enfoqueDelTrozo(trozo, 'gl', 0.3)?.ver).toBe('a');
  });
  it('sin la frase del idioma no hay enfoque', () => {
    const sinGl = { ...trozo, enfoques: [{ frase: 'el uno', ver: 'a' }] };
    expect(enfoqueDelTrozo(sinGl, 'gl', 1)).toBeNull();
  });
});

describe('lectorDisponible', () => {
  it('manda el `audio` del guion: el idioma listado sí, el resto y un guion sin audio no', () => {
    expect(lectorDisponible(['es'], 'es')).toBe(true);
    expect(lectorDisponible(['es'], 'gl')).toBe(false);
    expect(lectorDisponible(['es', 'gl'], 'gl')).toBe(true);
    expect(lectorDisponible(undefined, 'es')).toBe(false);
  });
});

describe('anclaGuion', () => {
  it('es un slug del texto, sin tildes ni posición', () => {
    expect(anclaGuion('hito', '0.5.1', 'Parche')).toBe('hito-0-5-1-parche');
    expect(anclaGuion('caracteristica', 'Relevos sin pérdidas')).toBe(
      'caracteristica-relevos-sin-perdidas',
    );
  });
});

describe('posicionDeFrase', () => {
  it('ignora una frase vacía', () => {
    expect(posicionDeFrase('texto', '')).toBe(-1);
  });
});

describe('minutosDeAudio', () => {
  it('redondea a minutos, con un mínimo de 1', () => {
    expect(minutosDeAudio(232)).toBe(4);
    expect(minutosDeAudio(250)).toBe(4);
    expect(minutosDeAudio(270)).toBe(5);
    expect(minutosDeAudio(20)).toBe(1);
    expect(minutosDeAudio(0)).toBe(1);
  });
});

describe('pedidoVigente', () => {
  const p = { en: 'es:/tarkor', cuando: 1000 };
  it('vale en la misma página e idioma dentro del plazo', () => {
    expect(pedidoVigente(p, 'es:/tarkor', 1000 + VIGENCIA_PEDIDO_MS)).toBe(true);
  });
  it('no vale si se navegó o se cambió de idioma', () => {
    expect(pedidoVigente(p, 'es:/equipo', 1500)).toBe(false);
    expect(pedidoVigente(p, 'en:/tarkor', 1500)).toBe(false);
  });
  it('no vale si caducó, ni sin pedido', () => {
    expect(pedidoVigente(p, 'es:/tarkor', 1001 + VIGENCIA_PEDIDO_MS)).toBe(false);
    expect(pedidoVigente(null, 'es:/tarkor', 1500)).toBe(false);
  });
});

describe('guionVale', () => {
  const g = { pagina: '/tarkor', audio: ['es'], trozos: [{} as never] };
  it('solo el guion de la página y el idioma actuales', () => {
    expect(guionVale(g, '/tarkor/', 'es')).toBe(true);
    expect(guionVale(g, '/equipo', 'es')).toBe(false);
    expect(guionVale(g, '/tarkor', 'en')).toBe(false);
    expect(guionVale(null, '/tarkor', 'es')).toBe(false);
    expect(guionVale({ ...g, trozos: [] }, '/tarkor', 'es')).toBe(false);
  });
});
