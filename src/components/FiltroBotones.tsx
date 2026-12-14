export interface OpcionFiltro<V extends string> {
  valor: V;
  texto: string;
  cuenta: number;
}

/** Fila de botones de filtro (`aria-pressed`): una opción activa a la vez, cada una con su cuenta. */
export function FiltroBotones<V extends string>({
  etiqueta,
  opciones,
  valor,
  alElegir,
}: {
  etiqueta: string;
  opciones: OpcionFiltro<V>[];
  valor: V;
  alElegir: (v: V) => void;
}) {
  return (
    <div className="filtros" role="group" aria-label={etiqueta}>
      {opciones.map((o) => (
        <button
          key={o.valor}
          type="button"
          aria-pressed={valor === o.valor}
          onClick={() => alElegir(o.valor)}
        >
          {o.texto}
          <span className="filtro-cuenta">{o.cuenta}</span>
        </button>
      ))}
    </div>
  );
}
