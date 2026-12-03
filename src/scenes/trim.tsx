import React from 'react';
import {Freeze, useCurrentFrame} from 'remotion';
import {PhoneScene, Sub, Tap, Zoom} from '../core/types';

/**
 * RECORTE de una escena: deja solo los tramos `[desde, hasta)` (frames locales de la escena original) y los pega
 * uno tras otro (corte seco). Sirve para acortar el flujo del cliente cuando el video le habla al negocio
 * (p. ej. dejar del storefront solo el menú, la cotización y el pago).
 * Toques, zooms, subtítulos y marcas se recorren solos; los que caen fuera de los tramos se descartan.
 */
export const trimScene = (scene: PhoneScene, cuts: [number, number][], opts: {id?: string} = {}): PhoneScene => {
  const segs: {from: number; to: number; at: number}[] = [];
  let t = 0;
  for (const [from, to] of cuts) {
    segs.push({from, to, at: t});
    t += to - from;
  }
  const duration = t;
  /** frame original → frame nuevo (o null si quedó fuera) */
  const map = (f: number) => {
    const s = segs.find((x) => f >= x.from && f < x.to);
    return s ? s.at + (f - s.from) : null;
  };
  /** frame nuevo → frame original */
  const inv = (f: number) => {
    const s = [...segs].reverse().find((x) => f >= x.at) ?? segs[0];
    return Math.min(s.from + (f - s.at), s.to - 1);
  };
  const Remap: React.FC<{C: React.FC}> = ({C}) => {
    const f = useCurrentFrame();
    return (
      <Freeze frame={inv(f)}>
        <C />
      </Freeze>
    );
  };
  const taps: Tap[] = (scene.taps ?? []).flatMap((tp) => {
    const f = map(tp.f);
    return f === null ? [] : [{...tp, f}];
  });
  const zooms: Zoom[] = (scene.zooms ?? []).flatMap((z) => {
    // un zoom se conserva si su inicio cae dentro de un tramo; se recorta al final del tramo
    const s = segs.find((x) => z.a >= x.from && z.a < x.to);
    if (!s) return [];
    return [{...z, a: s.at + (z.a - s.from), b: s.at + (Math.min(z.b, s.to) - s.from)}];
  });
  // subtítulos: el vigente al inicio de cada tramo y los que empiezan dentro
  const subs = scene.subtitles ?? [];
  const subtitles: Sub[] = [];
  for (const s of segs) {
    const cur = [...subs].reverse().find((x) => x.at <= s.from);
    if (cur && subtitles[subtitles.length - 1]?.text !== cur.text) subtitles.push({at: s.at, text: cur.text});
    for (const x of subs) if (x.at > s.from && x.at < s.to) subtitles.push({at: s.at + (x.at - s.from), text: x.text});
  }
  const marks: Record<string, number> = {};
  for (const [k, v] of Object.entries(scene.marks ?? {})) {
    const f = map(v);
    if (f !== null) marks[k] = f;
  }
  return {
    ...scene,
    id: opts.id ?? scene.id + '-recorte',
    duration,
    Component: () => <Remap C={scene.Component} />,
    Overlay: scene.Overlay ? () => <Remap C={scene.Overlay!} /> : undefined,
    taps,
    zooms,
    subtitles,
    marks,
  };
};

/** Cambia los subtítulos de una escena (p. ej. tras recortarla, para decirlos desde el lado del negocio). */
export const withSubs = (scene: PhoneScene, subtitles: Sub[]): PhoneScene => ({...scene, subtitles});
