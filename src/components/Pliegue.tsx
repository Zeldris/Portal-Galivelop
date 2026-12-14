import type { ReactNode } from 'react';

/**
 * Lo que sobra de una lista larga, plegado en un `<details>` nativo. Siempre `<details>` y nunca `hidden` ni render
 * condicional: el lector (src/components/Lector.tsx) abre los `details` que contienen la sección que va a leer
 * (`abrirPliegues`), y un elemento oculto de otra manera no se puede enfocar.
 */
export function Pliegue({ resumen, children }: { resumen: string; children: ReactNode }) {
  return (
    <details className="pliegue">
      <summary>{resumen}</summary>
      {children}
    </details>
  );
}
