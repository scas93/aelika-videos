---
name: contenido-instagram
description: Produce contenido de Instagram para la cuenta de Aelika — reels, posts, carruseles e historias — a partir de un pedido (normalmente el prompt que genera el artefacto "Estudio de contenido", con el formato de PEDIR-CONTENIDO.md). Úsala cuando peguen ese prompt o pidan un reel, post, carrusel, historia o anuncio para redes de Aelika. Junta fotos subidas, imágenes de Gemini, escenas de Remotion, narración y música de ElevenLabs. No es para demos comerciales a prospectos (esas usan video-flujo o video-grabacion).
---

# Contenido de Instagram de Aelika

## 0. Lee primero

1. `src/videos/marketing/TIPO.md` completo: **capacidades, medidas, zonas seguras, reglas y Aprendizajes**.
2. La guía **Aelika Redes**: `guia-redes/project/README.md` y sus secciones (`fotografia.md`, `movimiento.md`,
   `sonido.md`, `plantillas.md`) y `tokens.json`. Es la referencia de estilo, tiempos, voces y prompts.
3. Las piezas anteriores (`src/videos/marketing/*/brief.md`) por si alguna sirve de base.

## 1. Interpreta el pedido

- Si el usuario pegó un prompt del artefacto (o `PEDIR-CONTENIDO.md` lleno), **no hagas tanda de preguntas**:
  usa lo que trae, completa lo vacío con la ficha y di en una lista corta qué decidiste.
- Pregunta solo si algo contradice la ficha (p. ej. una función que Aelika no tiene) o falta un asset imprescindible.
- Si el prompt menciona `pedidos/<id>`, ese pedido está guardado en el estudio: puedes leerlo con `ArtifactData`
  (`action: "get"`, `collection: "pedidos"`). **Revisión obligatoria:** al entregar, el estado es `por-revisar`; nunca
  `aprobada`, `programada` ni `publicada` (eso lo marca el usuario en el estudio).
- **Campañas** (prompt "Campaña de Instagram"): la campaña está en `campanas/<id>` y sus piezas son los `pedidos` con
  `campana: <id>`; cada pedido trae su prompt completo en el campo `prompt`. Produce los que estén en `pedido` o `cambios`
  (en `cambios`, aplica la nota del campo `cambios` sobre la pieza ya hecha). Mantén la narrativa y el acento de la serie,
  reutiliza fotos, música y voces entre piezas cuando se pueda, y cuida que cada pieza tenga su propio ángulo. Al terminar
  todas, `campanas/<id>` → `estado: "por-revisar"`.
- Usa el **nombre que trae el prompt** (`AAAAMMDD-formato-negocio-argumento`); no inventes otro. Marca el pedido como
  `en-produccion` en el estudio (`ArtifactData` `update` de `pedidos/<nombre>`, campo `estado`).
- Crea `src/videos/marketing/<pieza>/brief.md` y **pega ahí el prompt original completo**, más tus decisiones.

## 2. Junta los assets

1. **Fotos subidas:** el prompt trae la URL del artefacto y el `id` de cada foto. Descárgalas con la herramienta
   Artifact (`action: "read"`, `url`, `path: "<id>"`, `out_dir: public/marketing/<pieza>`) y renómbralas a algo legible.
   Las fotos las sube el usuario: son reales y mandan sobre las generadas.
2. **Imágenes de Gemini** (si el prompt las pide):
   `NODE_USE_ENV_PROXY=1 node scripts/imagen.mjs "<prompt>" public/marketing/<pieza>/<nombre>.png --aspect 4:5 [--ref foto.jpg]`.
   Sin texto dentro de la imagen; nada que imite la app. Si responde 403, falta la llave (ver ficha); si responde
   429 con `limit: 0`, la llave es del plan gratuito y hay que activar la facturación. En ambos casos avisa al usuario.
3. **Narración:** guion en `src/videos/marketing/<pieza>/narracion.json` y
   `NODE_USE_ENV_PROXY=1 node scripts/narrate.mjs src/videos/marketing/<pieza>/narracion.json public/narracion/<pieza>`.
4. **Música / efectos:** de `public/musica/`, o
   `NODE_USE_ENV_PROXY=1 node scripts/musica.mjs "<prompt>" public/musica/<pieza>.mp3 --seconds 30`
   (`--sfx` para efectos cortos). Si el pedido dice "audio en tendencia", exporta sin música.

Antes de gastar créditos (ElevenLabs Music o muchas frases de voz), di cuánto vas a generar.

## 3. Produce

- Reels e historias en video: `ReelConfig` con la plantilla de reel (`src/marketing/reel.tsx`; ver "Bases para arrancar"
  en la ficha): gancho sobre foto, pasos con cortes de escenas de las demos y cierre, con subtítulos que repiten la voz.
  Genera la voz **antes** de fijar los tiempos de los bloques. `feed: true` agrega la versión 4:5 nativa.
- Posts, carruseles e historias fijas: `PiezaConfig` (un frame por lámina) registrada en `PIEZAS` de
  `src/videos/marketing/index.ts`; parte de la base de la ficha ("Bases para arrancar") y exporta con
  `npm run render -- <Id>` (un PNG por lámina en `out/marketing/<pieza>/`).
- **Diseño que rota:** usa el `look` que trae el prompt tal cual en la config (reel: `look`; post: prop `look` de `PostFoto`).
  Si el pedido no trae, elige uno distinto al de las últimas piezas (`src/marketing/look.ts`) y dilo.
- **Marca actual siempre:** logo `LogoAelika` (`src/marketing/marca.tsx`), colores y letra de `src/marketing/lienzo.tsx`.
  Nunca `AelikaLogo`, `Intro` ni `Outro` de `src/aelika/`: son la marca anterior de las demos.
- Escribe `out/marketing/<pieza>/caption.txt` con el caption y los hashtags.
- Parte de la base que indica la ficha en "Bases para arrancar"; si no hay base para ese formato, créala ahí.

## 4. Revisa y entrega

1. `npm run check -- <Id> --sheet` sin errores y revisa la hoja de cuadros (zonas seguras, texto legible, gancho).
2. `npm run render -- <Id>` (reels: 9:16, 4:5 si `feed` y portada; piezas fijas: un PNG por lámina).
3. Sube los archivos finales al estudio (https://claude.ai/artifact/UmUiggz1iawgkbN2utNkiy): `Artifact` publish con
   `url` del estudio, `asset: true` y `file_path` (o `file_paths`). Luego `ArtifactData` `update` de `pedidos/<nombre>`:
   `estado: "por-revisar"`, `archivos: [{id, nombre, tipo}]` (id = los 32 caracteres del `/_blob/<id>` que devuelve la
   subida), `caption` y, si había, `cambios: ""`. El usuario la revisa en Semana o Piezas (aprueba o pide cambios).
4. Entrega también con `SendUserFile` el MP4/PNG y el caption.

## 5. Al terminar (no lo saltes)

1. Agrega a **Aprendizajes** de `src/videos/marketing/TIPO.md`, con fecha y pieza, lo aprendido: qué pidió cambiar
   el usuario, prompts de Gemini o música que funcionaron, tiempos y estilos que gustaron.
2. Si una mejora es de código (escena, script), documéntala en `README.md`.
3. Si un aprendizaje se confirma (el usuario lo aprueba o se repite), pásalo a la guía: edita `guia-redes/project/`
   y publícalo a https://claude.ai/artifact/2UiQVtvHVhiqWiZvK5nGdK con `root: guia-redes` (lee antes los archivos
   publicados: el usuario puede haber editado tokens en la página).
4. Si algo del prompt del artefacto sobró, faltó o se malinterpretó, anótalo también: sirve para mejorar el artefacto.
5. Haz commit y push (sin las fotos privadas si el usuario no quiere subirlas; nunca `public/musica/`).
