import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { NOMBRES_ICONOS } from '../components/Icono';
import { proximos } from './proximamente';
import { proyectos } from './proyectos';
import { TIPOS } from './tipos';
import { textosIncompletos } from './textosIncompletos';

describe('próximamente', () => {
  it('los slugs no se repiten ni coinciden con los de un proyecto con ficha', () => {
    const slugs = proximos.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    const conFicha = new Set(proyectos.map((p) => p.slug));
    expect(slugs.filter((s) => conFicha.has(s))).toEqual([]);
  });

  for (const p of proximos) {
    describe(p.slug, () => {
      it('tiene slug y nombre, y sus textos en castellano, gallego e inglés', () => {
        expect(p.slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
        expect(p.nombre?.trim()).toBeTruthy();
        expect(
          textosIncompletos({ lema: p.lema ?? {}, siguiente: p.siguiente ?? {} }, p.slug),
        ).toEqual([]);
      });

      it('lleva un tipo válido', () => {
        expect(TIPOS, `tipo «${p.tipo}»`).toContain(p.tipo);
      });

      it('usa un icono que existe y un color hex', () => {
        expect(NOMBRES_ICONOS).toContain(p.icono);
        expect(p.acento).toMatch(/^#[0-9a-f]{6}$/i);
      });

      it('su icono propio, si lo tiene, es un SVG de public/ con ruta relativa', () => {
        if (!p.iconoPropio) return;
        expect(p.iconoPropio).toMatch(/^[a-z0-9-]+(\/[a-z0-9-]+)*\.svg$/);
        expect(
          existsSync(new URL(`../../public/${p.iconoPropio}`, import.meta.url)),
          p.iconoPropio,
        ).toBe(true);
      });

      it('su imagen, si la tiene, es un WebP de public/ con ruta relativa', () => {
        if (!p.imagen) return;
        expect(p.imagen).toMatch(/^[a-z0-9-]+(\/[a-z0-9-]+)*\.webp$/);
        expect(existsSync(new URL(`../../public/${p.imagen}`, import.meta.url)), p.imagen).toBe(
          true,
        );
      });

      it('sus fases son enteras y las hechas no pasan del total', () => {
        const { hechas, total } = p.fases;
        expect(Number.isInteger(hechas) && Number.isInteger(total)).toBe(true);
        expect(total).toBeGreaterThan(0);
        expect(hechas).toBeGreaterThanOrEqual(0);
        expect(hechas).toBeLessThanOrEqual(total);
      });
    });
  }
});
