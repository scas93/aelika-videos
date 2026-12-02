# Sonido

Un reel de Aelika suena **cercano y con energía tranquila**: una voz mexicana que habla como persona, música que acompaña sin tapar y pocos efectos que confirman acciones (llegó el pedido, se pagó). Todo se genera con ElevenLabs desde el repo (`scripts/narrate.mjs`, `scripts/musica.mjs`).

## Voces

Voces de la cuenta de ElevenLabs. Se elige por el tipo de pieza, no por gusto del día: así la cuenta suena consistente.

| Uso | Voz principal | Alternativa | Velocidad |
|---|---|---|---|
| **Reels con gancho** (problema → solución) | David C, storytelling viral (`qRUgOhnxGASxirG4fKjv`) | Antonio, conversacional (`htFfPSZGJwjBv1CL0aMD`) | 1.05 |
| **Explicativos** (cómo funciona, paso a paso) | Ana María, calmada y profesional (`m7yTemJqdIqrcNleANfX`) | Diana Sánchez (`FIhWHKTvfI9sX1beLEJ8`) | 1.0 |
| **Anuncios y promos** | Angélica, locutora comercial (`twZzvyYIl5ntDHC1Vatv`) | Carlos Corella, grave y fuerte (`LnGOA2SxH2fX1e1iNzEp`) | 1.05 |
| **Historias** (cortas, de tú a tú) | Antonio (`htFfPSZGJwjBv1CL0aMD`) | Ana María | 1.05 |
| **Continuidad con las demos** | Eric (`cjVigY5qzO86Huf0OWal`) o Sarah (`EXAVITQu4vr4xnSDxMaL`) | — | 1.0 |

Reglas:
- **Una voz por pieza.** Dos voces solo si hay diálogo (dueño y cliente) y se distingue en pantalla quién habla.
- **~2.5 palabras por segundo**: un reel de 20 s lleva ~45–50 palabras de narración.
- Los números se escriben como se dicen (“ocho de la mañana”, no “8 am”); en pantalla sí van con cifras.
- Plan Starter: 30 000 caracteres al mes. Regenera solo las frases que cambian (`--only`).

## Música

| Fuente | Cuándo |
|---|---|
| **ElevenLabs Music** (`scripts/musica.mjs`) | Por defecto: pista a la medida, instrumental, del largo exacto. |
| **Biblioteca** (`public/musica/`, p. ej. Sunset Groove) | Continuidad con las demos. No se sube al repo (licencia). |
| **Pixabay Music** | Si ElevenLabs no da el estilo; licencia libre para redes. |
| **Audio en tendencia de Instagram** | Útil para alcance. Aun así se exporta **con una base suave de ElevenLabs** al 0.15: si al publicar no se agrega el audio, el reel no queda con silencios; si se agrega, en Instagram se baja el sonido original. |

Estilo de Aelika: **lo-fi house, pop acústico ligero o funk suave, 100–120 BPM, cálido, sin voces**. Nada épico, corporativo ni de EDM.

Plantilla de prompt para ElevenLabs Music:

```
Instrumental [estilo: lo-fi house / acoustic pop / soft funk], [BPM] BPM,
[instrumentos: clean guitar, soft percussion, warm keys], upbeat but relaxed,
warm and friendly mood, no vocals, steady groove from the first second,
clean ending.
```

Que empiece con ritmo desde el primer segundo (no intros largas) y que el largo sea el del reel más 1–2 s.

Prompt que funcionó (reel de gimnasios, 14 s): *Instrumental lo-fi house, 112 BPM, warm and light, soft electric piano chords, gentle plucked bass, crisp but soft drums, optimistic morning mood, steady energy from the first second, no build-up, no vocals, clean ending.*

## Efectos de sonido

Pocos y siempre ligados a una acción visible:

| Momento | Efecto (prompt para `musica.mjs --sfx`) | Largo |
|---|---|---|
| Llega un mensaje o pedido | Soft phone notification chime, short and friendly | 0.6 s |
| Pago confirmado | Gentle success ding, bright and short | 0.5 s |
| Cambio de plano importante | Soft whoosh, subtle, airy | 0.5 s |
| Toque en pantalla | Very soft UI tap click | 0.2 s |
| Comanda impresa | Small receipt printer printing, short | 1.5 s |

Máximo 3–4 efectos por reel.

## Mezcla

- Todo el video termina a **-14 LUFS** (lo hace `npm run render`).
- Con narración, la música va al **0.15** (`music.volume`); sin narración, al 0.8.
- La música entra suave (0.3 s) y sale con fade en el cierre; los efectos van al volumen de la voz o un poco abajo.
- Revisa siempre con audífonos y con la bocina del teléfono.
