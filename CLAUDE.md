# aelika-videos

Videos de Aelika hechos con Remotion. Hay **varios tipos de video**; cada uno vive en `src/videos/<tipo>/`
con una ficha `TIPO.md` (para qué es, qué preguntar, assets, bases, reglas de calidad y aprendizajes).
Tipos: **demos comerciales** (`src/videos/demos/`) y **marketing / Instagram** (`src/videos/marketing/`: reels, posts,
carruseles e historias de Aelika; los pedidos llegan del artefacto "Estudio de contenido" con el formato de `PEDIR-CONTENIDO.md`).

## Reglas para cualquier sesión

- **Todo video nuevo empieza con la skill `video-nuevo`** (onboarding): primero se pregunta el tipo de video
  y se lee su `TIPO.md`, incluidos sus Aprendizajes.
- **Las mejoras no se pierden:** al terminar un video, o al descubrir algo que conviene repetir o evitar,
  agrégalo con fecha a la sección *Aprendizajes* del `TIPO.md` correspondiente, y actualiza el `brief.md` del video.
  Si la mejora es de código (escenas, scripts), documéntala también en `README.md`.
- **Antes de entregar un video:** `npm run check -- <Id> --sheet` sin errores y revisión de la hoja de cuadros.
- **Al usuario se le manda siempre la versión LIGERA** (`npm run render -- <Id>` → `out/<Id>-ver.mp4`, 720×1280, ~5 MB)
  hasta que diga que ya; solo entonces `npm run render -- <Id> --completo` (1080×1920).
- **Ramas:** trabaja en `main` o en una rama que se una a `main` al terminar; no dejes ramas sueltas.
- **Marca:** el único logo es `LogoAelika`/`SimboloAelika` (`src/marketing/marca.tsx`) y la única guía es el sistema de diseño de
  aelika.com (https://claude.ai/artifact/VaERcioyH13GQ9fLsmYeS6; en demos vía `src/core/aelika.tsx`). La marca anterior (triángulo
  verde-azul, "Aelika" con mayúscula) se borró: no la recrees.
- **Secretos:** nunca subas sesiones (`state.json`), teléfonos, códigos ni llaves. La llave de ElevenLabs la inyecta el entorno.
- **Solo staging** para grabar la app real (`grabacion/`); nunca enviar pedidos ni pagos en producción.

## Sesiones nuevas

- Todo lo importante vive en este repo (configs, guiones, briefs, aprendizajes, skills): una sesión nueva sigue donde
  quedó la anterior. Lo único que **no** está en el repo: `public/musica/` (licencia) y los MP4 de `out/` (se regeneran
  con `npm run render -- <Id>`). Si falta `public/musica/sunset-groove.mp3`, pídeselo al usuario antes de renderizar.
- Para pedir un video rápido, el usuario puede pegar la plantilla `PEDIR-VIDEO.md` llena; para Instagram, el prompt del
  artefacto o `PEDIR-CONTENIDO.md` (skill `contenido-instagram`).
- Llaves: ElevenLabs ya está en el entorno; Gemini (imágenes) necesita la network secret de
  `generativelanguage.googleapis.com` (ver `src/videos/marketing/TIPO.md`).

## Mapa rápido

- `PEDIR-VIDEO.md`: plantilla para pedir un video en un solo mensaje. `PEDIR-CONTENIDO.md`: lo mismo para Instagram.
- `README.md`: comandos (`new`, `check`, `render`, `render:all`, `review`), escenas y opciones.
- `src/videos/<tipo>/TIPO.md` y `src/videos/<tipo>/<video>/brief.md`: conocimiento por tipo y por video.
- `.claude/skills/`: `video-nuevo` (onboarding), `video-flujo` (demos con la plantilla), `video-grabacion` (demos grabando la app real),
  `contenido-instagram` (reels, posts, carruseles e historias).
- `grabacion/`: proyecto aparte para grabar la app real.
- `estudio/estudio-contenido.html`: el artefacto *Estudio de contenido* (https://claude.ai/artifact/UmUiggz1iawgkbN2utNkiy);
  para cambiarlo, edita el archivo y publícalo a esa misma URL.
- `guia-redes/project/`: la guía de diseño **Aelika Redes** (https://claude.ai/artifact/2UiQVtvHVhiqWiZvK5nGdK):
  visual, movimiento, fotografía/Gemini y sonido para Instagram. Se publica con `root: guia-redes`.
