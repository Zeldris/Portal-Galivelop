// El catálogo de Model Atlas en tablas, con sus textos. Los datos son `src/data/model-atlas.json`, la salida de
// `python3 -m gmod page` copiada tal cual (docs/desarrollo.md, «Catálogo de Model Atlas»). Sin React ni `import.meta`:
// lo usan la página (src/pages/Atlas.tsx) y el generador de páginas estáticas en Node (scripts/paginas-estaticas.mjs).
import type { Idioma, Texto } from './tipos';

export interface Atlas {
  kind: string;
  catalogVersion: string;
  digest: string;
  models: {
    id: string;
    tasks: string[];
    variants: {
      id: string;
      bytes: number;
      format: string;
      quantization: string;
      license: string;
    }[];
  }[];
  machines: {
    id: string;
    ramMiB: number;
    computeApis: string[];
    gpus: { integrated: boolean; sharedMemory: boolean; vramMiB: number | null }[];
  }[];
  licenses: { id: string; uses: string[] }[];
}

/** Ruta de la página, sin barras en los extremos (la clave de `FIJAS` en scripts/paginas-estaticas.mjs). */
export const RUTA_ATLAS = 'proyectos/galivelop-models/atlas';

export const TEXTO_ATLAS = {
  titulo: {
    es: 'Catálogo de Model Atlas',
    gl: 'Catálogo de Model Atlas',
    en: 'Model Atlas catalogue',
  },
  intro: {
    es: 'Los modelos de IA local que recoge el atlas: para qué sirve cada uno, qué variante se descarga, cuánto pesa y con qué licencia.',
    gl: 'Os modelos de IA local que recolle o atlas: para que serve cada un, que variante se descarga, canto pesa e con que licenza.',
    en: 'The local AI models the atlas brings together: what each one is for, which variant you download, how big it is and under which licence.',
  },
  migas: { es: 'Catálogo', gl: 'Catálogo', en: 'Catalogue' },
  version: { es: 'Versión del catálogo', gl: 'Versión do catálogo', en: 'Catalogue version' },
  huella: { es: 'Huella SHA-256', gl: 'Pegada SHA-256', en: 'SHA-256 fingerprint' },
  nota: {
    es: 'El atlas no descarga, no ejecuta y no mide modelos. Los usos de cada licencia son un resumen: lo que vale es el texto de la licencia.',
    gl: 'O atlas non descarga, non executa e non mide modelos. Os usos de cada licenza son un resumo: o que vale é o texto da licenza.',
    en: 'The atlas does not download, run or measure models. The uses listed for each licence are a summary: the licence text is what counts.',
  },
  // Va seguida del nombre de la licencia, enlazado, y un punto. Es la de los datos, no la de los modelos.
  licenciaDatos: {
    es: 'Los datos del catálogo tienen licencia',
    gl: 'Os datos do catálogo teñen licenza',
    en: 'The catalogue data is licensed under',
  },
  volver: {
    es: 'Ver la ficha de Model Atlas',
    gl: 'Ver a ficha de Model Atlas',
    en: 'See the Model Atlas page',
  },
} satisfies Record<string, Texto>;

/** Licencia de los datos del catálogo (LICENSE-content.md de su repo); no es la CC BY 4.0 del portal. */
export const LICENCIA_DATOS = {
  nombre: 'CC BY-NC-SA 4.0',
  url: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
};

// Nombres de los identificadores del catálogo. Uno nuevo sin nombre aquí rompe src/data/atlas.test.ts.
export const NOMBRES_ATLAS: Record<
  'tareas' | 'maquinas' | 'licencias' | 'usos' | 'apis',
  Record<string, Texto>
> = {
  tareas: {
    image: { es: 'Imagen', gl: 'Imaxe', en: 'Image' },
    text: { es: 'Texto', gl: 'Texto', en: 'Text' },
    vision: { es: 'Visión', gl: 'Visión', en: 'Vision' },
    embed: { es: 'Búsqueda por significado', gl: 'Busca por significado', en: 'Search by meaning' },
    tts: { es: 'Voz', gl: 'Voz', en: 'Voice' },
    stt: { es: 'Transcripción', gl: 'Transcrición', en: 'Transcription' },
  },
  maquinas: {
    'steam-deck': { es: 'Steam Deck', gl: 'Steam Deck', en: 'Steam Deck' },
    'gpu-12gb': {
      es: 'Equipo con gráfica de 12 GB',
      gl: 'Equipo con gráfica de 12 GB',
      en: 'Computer with a 12 GB graphics card',
    },
  },
  licencias: {
    'apache-2.0': { es: 'Apache 2.0', gl: 'Apache 2.0', en: 'Apache 2.0' },
    'llama-3.1-community': {
      es: 'Llama 3.1 Community',
      gl: 'Llama 3.1 Community',
      en: 'Llama 3.1 Community',
    },
    mit: { es: 'MIT', gl: 'MIT', en: 'MIT' },
    unconfirmed: { es: 'Sin confirmar', gl: 'Sen confirmar', en: 'Unconfirmed' },
  },
  usos: {
    commercial: { es: 'uso comercial', gl: 'uso comercial', en: 'commercial use' },
    redistribute: { es: 'redistribuir', gl: 'redistribuír', en: 'redistribution' },
    derivatives: { es: 'derivar', gl: 'derivar', en: 'derivatives' },
  },
  apis: {
    vulkan: { es: 'Vulkan', gl: 'Vulkan', en: 'Vulkan' },
    cpu: { es: 'CPU', gl: 'CPU', en: 'CPU' },
  },
};

const SIN_DATO: Texto = { es: 'Sin indicar', gl: 'Sen indicar', en: 'Not stated' };
// Una licencia sin usos no permite ninguno: no es un dato que falte.
const NINGUNO: Texto = { es: 'Ninguno', gl: 'Ningún', en: 'None' };
const MIB = 1024 ** 2;

/** Tamaño en GiB con un decimal o, por debajo de 1 GiB, en MiB enteros; coma decimal en castellano y gallego. */
export function tamano(bytes: number, idioma: Idioma): string {
  const mib = Math.round(bytes / MIB);
  if (mib < 1024) return `${mib} MiB`;
  const gib = (bytes / MIB / 1024).toFixed(1).replace(/\.0$/, '');
  return `${idioma === 'en' ? gib : gib.replace('.', ',')} GiB`;
}

export interface TablaAtlas {
  id: 'modelos' | 'maquinas' | 'licencias';
  titulo: string;
  columnas: string[];
  /** La primera celda de cada fila es su encabezado. */
  filas: string[][];
}

/** Las tres tablas de la página, ya en un idioma: la app y el HTML estático pintan lo mismo. */
export function tablasDelAtlas(atlas: Atlas, i: Idioma): TablaAtlas[] {
  const nombre = (grupo: keyof typeof NOMBRES_ATLAS, id: string) =>
    NOMBRES_ATLAS[grupo][id]?.[i] ?? id;
  const lista = (grupo: keyof typeof NOMBRES_ATLAS, ids: string[]) =>
    ids.map((id) => nombre(grupo, id)).join(', ') || SIN_DATO[i];
  const grafica = (g: Atlas['machines'][number]['gpus'][number]) => {
    const tipo = g.integrated
      ? { es: 'Integrada', gl: 'Integrada', en: 'Integrated' }
      : { es: 'Dedicada', gl: 'Dedicada', en: 'Dedicated' };
    const memoria = g.sharedMemory
      ? { es: 'comparte la RAM', gl: 'comparte a RAM', en: 'shares the RAM' }[i]
      : g.vramMiB === null
        ? SIN_DATO[i].toLowerCase()
        : tamano(g.vramMiB * MIB, i);
    return `${tipo[i]}, ${memoria}`;
  };
  return [
    {
      id: 'modelos',
      titulo: { es: 'Modelos', gl: 'Modelos', en: 'Models' }[i],
      columnas: {
        es: ['Modelo', 'Para qué', 'Variante', 'Tamaño', 'Licencia'],
        gl: ['Modelo', 'Para que', 'Variante', 'Tamaño', 'Licenza'],
        en: ['Model', 'Purpose', 'Variant', 'Size', 'Licence'],
      }[i],
      filas: atlas.models.flatMap((m) =>
        m.variants.map((v) => [
          m.id,
          lista('tareas', m.tasks),
          `${v.format} ${v.quantization}`,
          tamano(v.bytes, i),
          nombre('licencias', v.license),
        ]),
      ),
    },
    {
      id: 'maquinas',
      titulo: {
        es: 'Máquinas de referencia',
        gl: 'Máquinas de referencia',
        en: 'Reference machines',
      }[i],
      columnas: {
        es: ['Máquina', 'RAM', 'Gráfica', 'API de cómputo'],
        gl: ['Máquina', 'RAM', 'Gráfica', 'API de cómputo'],
        en: ['Machine', 'RAM', 'Graphics', 'Compute API'],
      }[i],
      filas: atlas.machines.map((m) => [
        nombre('maquinas', m.id),
        tamano(m.ramMiB * MIB, i),
        m.gpus.map(grafica).join('; ') || SIN_DATO[i],
        lista('apis', m.computeApis),
      ]),
    },
    {
      id: 'licencias',
      titulo: { es: 'Licencias', gl: 'Licenzas', en: 'Licences' }[i],
      columnas: {
        es: ['Licencia', 'Usos permitidos'],
        gl: ['Licenza', 'Usos permitidos'],
        en: ['Licence', 'Permitted uses'],
      }[i],
      filas: atlas.licenses.map((l) => [
        nombre('licencias', l.id),
        l.uses.length ? lista('usos', l.uses) : NINGUNO[i],
      ]),
    },
  ];
}
