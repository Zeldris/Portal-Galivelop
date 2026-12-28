// Solo suena una cosa a la vez: los vídeos y audios de la página (Medios.tsx) y la lectura (Lector.tsx).

/** Evento de `window`: un vídeo o un audio de la página ha empezado; la lectura se pausa al oírlo. */
export const SUENA_MEDIO = 'galivelop:medio-suena';

/** Para los vídeos y audios de la página, menos `salvo`. La voz del lector no está en el documento. */
export function callarMedios(salvo?: EventTarget) {
  document.querySelectorAll<HTMLMediaElement>('video, audio').forEach((m) => {
    if (m !== salvo) m.pause();
  });
}

/** Un vídeo o audio ha empezado: para los demás y avisa a la lectura. */
export function alSonarMedio(medio: EventTarget) {
  callarMedios(medio);
  window.dispatchEvent(new Event(SUENA_MEDIO));
}

/** Segundos como «m:ss». */
export function reloj(segundos: number): string {
  const s = Math.round(segundos);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
