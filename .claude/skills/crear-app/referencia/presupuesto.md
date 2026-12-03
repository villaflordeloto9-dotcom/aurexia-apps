# Presupuesto: tokens, tiempo y qué necesitas

El mapa y el panel enseñan tres cifras: lo estimado en total, lo gastado y lo que queda. Sirven para decidir **antes** de construir, no para facturar.

## De dónde salen las cifras
Cada tarea pesa según su esfuerzo: S = 1 unidad, M = 2, L = 4.

La referencia por unidad viene de una construcción real medida con esta skill (una app de reservas en modo prototipo, 16 tareas hechas en una sesión):

| | Especificación (fases 1–5) | Construcción (16 tareas) |
|---|---|---|
| Tokens totales | ~2,0 M | ~28,9 M |
| De ellos, lectura de caché | ~1,8 M | ~28,1 M |
| Tokens de salida (lo que escribe el agente) | ~34.000 | ~217.000 |
| Tiempo de agente | ~5 min | ~39 min |

De ahí: **~0,9 M de tokens, ~7.000 de salida y ~1,25 minutos por unidad**. Es un solo caso, con un modelo y un stack concretos: tómalo como orden de magnitud.

## Cómo se corrige
- Con el plugin instalado en Claude Code, el panel apunta el consumo real de cada turno en `docs/spec/consumo.json`, repartido por tarea.
- En cuanto hay dos tareas hechas y medidas, el script deja la referencia y usa el ritmo real del proyecto. El mapa lo indica («calculado con el consumo real»).
- Sin plugin (Codex u otro agente), puedes escribir `consumo.json` a mano con lo que diga tu herramienta: `{ "tokens": 12000000, "salida": 90000, "minutos": 18 }`.

## Cómo leerlo
- **Tokens totales no es dinero.** Más del 95 % es lectura de caché, la parte más barata. El coste real depende del modelo y del plan.
- **Con suscripción** no se paga por token: la cifra indica cuánto de tu límite de uso vas a consumir. Si construyes una app entera en una tarde, es normal tocar el límite: reparte por fases.
- **Con API**, el panel enseña el coste estimado de la sesión que calcula el propio Claude Code (`/cost`).
- El tiempo es tiempo de agente trabajando, sin contar tus revisiones ni la espera de claves.

## Cómo gastar menos
1. Aprueba requisitos y diseño antes de construir: rehacer es lo más caro.
2. Una tarea por turno, con su comprobación. Las sesiones largas releen todo el contexto en cada paso.
3. Empieza una sesión nueva por fase: la skill retoma desde `03-tareas.md`.
4. Saca del alcance (`[-]`) lo que no haga falta en la primera versión.
