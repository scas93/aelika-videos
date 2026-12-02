import React from 'react';
import {Composition, Folder, useCurrentFrame} from 'remotion';
import {VideoTemplate, videoDuration} from './core/Composer';
import {PIEZA_SIZES, PiezaConfig} from './core/pieza';
import {FPS, H, W} from './core/theme';
import {VideoConfig} from './core/types';
import {PIEZAS, VIDEO_GROUPS} from './videos';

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
const PIEZA_ENTRIES = PIEZAS.map((cfg) => ({cfg, Comp: makePieza(cfg)}));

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
        <Composition key={cfg.id} id={cfg.id} component={Comp} durationInFrames={cfg.laminas.length} fps={FPS} {...PIEZA_SIZES[cfg.formato]} />
      ))}
    </Folder>
  </>
);
