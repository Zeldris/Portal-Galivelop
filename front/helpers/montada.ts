// La web llega con el HTML ya escrito y React lo sustituye al montar (`createRoot` en src/main.tsx), después de `load`.
// Hasta entonces los botones no responden y un elemento localizado puede desaparecer: con la máquina cargada, las
// pruebas fallaban ahí. Aquí se espera a que lo que hay en #root lo haya pintado React.
import { expect, type Page } from '@playwright/test';
import { gotoStable, whenStable } from '../fixtures/stable';

/** Espera a que React haya montado la página y a las fuentes. Llamar después de `page.goto`. */
export async function esperarMontada(page: Page): Promise<void> {
  await expect
    .poll(
      () =>
        page.evaluate(() => {
          const pintado = document.getElementById('root')?.firstElementChild;
          return !!pintado && Object.keys(pintado).some((k) => k.startsWith('__reactFiber$'));
        }),
      { message: 'React no ha montado la página', timeout: 20_000 },
    )
    .toBe(true);
  await whenStable(page);
}

/** `gotoStable` y, además, la página montada por React. */
export async function abrir(page: Page, url: string): Promise<void> {
  await gotoStable(page, url);
  await esperarMontada(page);
}
