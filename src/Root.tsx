import React from 'react';
import {Composition, Folder, useCurrentFrame} from 'remotion';
import {VideoTemplate, videoDuration} from './core/Composer';
import {PIEZA_SIZES, PiezaConfig, ReelConfig, reelDur} from './core/pieza';
import {ReelTemplate} from './marketing/reel';
import {FPS, H, W} from './core/theme';
import {VideoConfig} from './core/types';
import {PIEZAS, REELS, VIDEO_GROUPS} from './videos';

// La configuración trae componentes (no serializables), así que se envuelve en vez de pasarse como props.
const make = (cfg: VideoConfig) => {
  const Comp: React.FC = () => <VideoTemplate cfg={cfg} />;
  return Comp;
};
// En Remotion Studio, cada tipo de video (demos, marketing…) es una carpeta.
const GROUPS = VIDEO_GROUPS.filter((g) => g.videos.length).map((g) => ({name: g.name, entries: g.videos.map((cfg) => ({cfg, Comp: make(cfg)}))}));

// Piezas fijas: el frame N es la lámina N.
const makePieza = (cfg: PiezaConfig) => {
  const Comp: React.FC = () => {
    const L = cfg.laminas[Math.min(useCurrentFrame(), cfg.laminas.length - 1)].Component;
    return <L />;
  };
  return Comp;
};
// Duración larga a propósito: las láminas con un teléfono fijo congelan una escena de las demos en su cuadro N (Freeze),
// y Remotion no muestra nada de un cuadro que pasa del largo de la composición. Las láminas siguen en los cuadros 0…n-1.
const PIEZA_DUR = 3000;
const PIEZA_ENTRIES = PIEZAS.map((cfg) => ({cfg, Comp: makePieza(cfg)}));

// Reels: 9:16 y, con `feed`, 4:5 nativo
const REEL_ENTRIES = REELS.flatMap((cfg) => [
  {id: cfg.id, cfg, w: 1080, h: 1920, Comp: (() => <ReelTemplate cfg={cfg} formato="9x16" />) as React.FC},
  ...(cfg.feed ? [{id: `${cfg.id}-4x5`, cfg, w: 1080, h: 1350, Comp: (() => <ReelTemplate cfg={cfg} formato="4x5" />) as React.FC}] : []),
]);

export const RemotionRoot: React.FC = () => (
  <>
    {GROUPS.map((g) => (
      <Folder key={g.name} name={g.name}>
        {g.entries.map(({cfg, Comp}) => (
          <Composition key={cfg.id} id={cfg.id} component={Comp} durationInFrames={videoDuration(cfg)} fps={FPS} width={W} height={H} />
        ))}
      </Folder>
    ))}
    <Folder name="Piezas">
      {PIEZA_ENTRIES.map(({cfg, Comp}) => (
        <Composition key={cfg.id} id={cfg.id} component={Comp} durationInFrames={PIEZA_DUR} fps={FPS} {...PIEZA_SIZES[cfg.formato]} />
      ))}
    </Folder>
    <Folder name="Reels">
      {REEL_ENTRIES.map((e) => (
        <Composition key={e.id} id={e.id} component={e.Comp} durationInFrames={reelDur(e.cfg)} fps={FPS} width={e.w} height={e.h} />
      ))}
    </Folder>
  </>
);
