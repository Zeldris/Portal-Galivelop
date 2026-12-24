// Direcciones en el idioma de cada página (docs/tasks/urls-traducidas.md): entrar por una antigua, cambiar de idioma
// sin cambiar de página, y atrás y adelante. Sobre la web construida.
import type { Page } from '@playwright/test';
import { test, expect } from '../fixtures/stable';
import { abrir } from '../helpers/montada';

/** La dirección (ruta, `?` y `#`) sin la base de la web. */
const direccion = (page: Page) => {
  const { pathname, search, hash } = new URL(page.url());
  return (pathname + search + hash).replace('/Portal-Galivelop/', '');
};
const idioma = (page: Page, codigo: 'ES' | 'GL' | 'EN') =>
  page.locator('header').getByRole('button', { name: codigo, exact: true }).first().click();

test('una dirección antigua lleva a la nueva con su parámetro y su ancla', async ({ page }) => {
  await abrir(page, 'en/proyectos/tarkor/?x=1#a');
  await expect.poll(() => direccion(page)).toBe('en/projects/tarkor/?x=1#a');
  await expect(page.locator('h1').first()).toHaveText(/Tarkor/);
});

test('cambiar de idioma mantiene la página, y atrás y adelante siguen al idioma', async ({
  page,
}) => {
  await abrir(page, 'en/projects/tarkor/?x=1#a');
  await idioma(page, 'GL');
  await expect.poll(() => direccion(page)).toBe('gl/proxectos/tarkor/?x=1#a');
  await idioma(page, 'ES');
  await expect.poll(() => direccion(page)).toBe('proyectos/tarkor/?x=1#a');
  await page.goBack();
  await expect.poll(() => direccion(page)).toBe('gl/proxectos/tarkor/?x=1#a');
  await expect(page.locator('html')).toHaveAttribute('lang', 'gl');
  await page.goBack();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.goForward();
  await expect(page.locator('html')).toHaveAttribute('lang', 'gl');
  await expect(page.locator('h1').first()).toHaveText(/Tarkor/);
});

test('entre páginas: el enlace sale traducido y atrás vuelve a la anterior', async ({ page }) => {
  await abrir(page, 'en/news/');
  await expect(page.locator('a[href$="/en/news/feed.xml"]').first()).toBeAttached();
  await page.locator('footer a[href$="/en/legal-notice/"]').first().click();
  await expect.poll(() => direccion(page)).toBe('en/legal-notice/');
  await page.goBack();
  await expect.poll(() => direccion(page)).toBe('en/news/');
  await expect(page.locator('h1').first()).toBeVisible();
});

test('con un idioma guardado y sin prefijo se entra en la dirección traducida', async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem('galivelop.idioma', 'gl'));
  await abrir(page, 'proyectos/tarkor/#a');
  await expect.poll(() => direccion(page)).toBe('gl/proxectos/tarkor/#a');
});

test('lo escrito en el formulario sobrevive a EN, GL, ES y atrás', async ({ page }) => {
  await abrir(page, 'en/get-involved/propose/');
  const campo = page.locator('input[name="nombre"]');
  await campo.fill('Ana');
  await idioma(page, 'GL');
  await expect.poll(() => direccion(page)).toBe('gl/participa/propor/');
  await idioma(page, 'ES');
  await expect.poll(() => direccion(page)).toBe('participa/proponer/');
  await page.goBack();
  await expect(page.locator('html')).toHaveAttribute('lang', 'gl');
  await expect(campo).toHaveValue('Ana');
});

test('adelante de GL a ES no mueve el foco', async ({ page }) => {
  await abrir(page, 'gl/participa/propor/');
  await idioma(page, 'ES');
  await page.goBack();
  await expect(page.locator('html')).toHaveAttribute('lang', 'gl');
  const campo = page.locator('input[name="nombre"]');
  await campo.focus();
  await page.goForward();
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(campo).toBeFocused();
});

test('cambiar de idioma y pulsar un enlace aún sin traducir no deja la página en blanco', async ({
  page,
}) => {
  await abrir(page, 'en/projects/');
  // En la misma tarea, para que el enlace siga siendo el del idioma de antes (pasa con los trozos lentos).
  await page.evaluate(() => {
    const gl = [...document.querySelectorAll<HTMLButtonElement>('header button')].find(
      (b) => b.textContent === 'GL',
    )!;
    const equipo = document.querySelector<HTMLAnchorElement>('header a[href$="/en/team/"]')!;
    gl.click();
    equipo.click();
  });
  await expect.poll(() => direccion(page)).toBe('en/team/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('main h1')).toBeVisible();
});
