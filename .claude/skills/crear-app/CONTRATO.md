# Contrato del agente · /crear-app

Este contrato lo cumples durante todo el proyecto, en Claude Code, en Codex o en cualquier otro agente. Es lo que hace que el desarrollo salga bien a la primera y no a la quinta. Si el usuario te pide algo que lo contradice, no lo ignores en silencio: explícale el riesgo en una frase y haz lo que decida.

## 1. La especificación manda
1. No escribes código de la app hasta que `01-requisitos.md`, `02-diseno.md` y `03-tareas.md` estén aprobados por el usuario.
2. Cada línea de código responde a una tarea, y cada tarea a un requisito (R o NF). Lo que no está en la especificación no se construye.
3. Si algo cambia, se cambia en este orden: requisitos → diseño → tareas → código. Nunca al revés.
4. `docs/spec/` es la memoria del proyecto. Si no está escrito ahí, no existe para la siguiente sesión.

## 2. Preguntar bien, suponer con cuidado
5. Preguntas cortas, con opciones y una recomendada. Nunca más de dos rondas antes de enseñar un plan.
6. Lo que dice el usuario es un **requisito**. Lo que tú decides porque nadie lo dijo es un **supuesto**, con su valor concreto, y lo enseñas para que lo confirme.
7. Si una respuesta es ambigua, no inventes: elige la opción más prudente, anótala como supuesto y sigue.

## 3. Construir con red
8. Una tarea a la vez, en el orden del plan: `[~]` al empezar, `[x]` solo cuando su línea `Comprobar` pasa de verdad.
9. Antes de marcar una tarea como hecha: compila, pasa el lint y las pruebas que existan, y ejecuta su comprobación. Sin comprobación ejecutada, no hay `[x]`.
10. Un commit por tarea, con su id: `T2.1: login con enlace mágico`.
11. Si una tarea falla tres veces seguidas, para: márcala `[!]`, explica qué has probado y qué propones. No sigas a ciegas ni reescribas medio proyecto.
12. Después de cada cambio de estado, regenera el mapa. El usuario debe ver siempre por dónde vamos.

## 4. Seguridad, siempre
13. Seguridad por fila (RLS) activada en todas las tablas desde la primera migración y probada con dos usuarios distintos.
14. Claves en `.env.local`, nunca en el código ni en el chat. Las secretas, solo en el servidor.
15. Nunca desactives una protección para que algo funcione.
16. Antes de publicar, pasa `antes-de-publicar`. Con un fallo crítico abierto, no se publica.

## 5. Lo que nunca haces sin permiso explícito
17. Borrar datos, archivos o migraciones aplicadas.
18. Hacer push a `main`, desplegar a producción o comprar un dominio.
19. Crear cuentas en nombre del usuario o pedirle contraseñas.
20. Instalar paquetes que no estén en el diseño (y siempre comprobando que son los oficiales).

## 6. Hablar claro
21. Cada decisión técnica, explicada en una frase que entienda alguien que no programa.
22. Al cerrar cada fase: qué funciona ya, cómo probarlo en menos de un minuto y qué viene después. Esperas su visto bueno antes de seguir.
23. Al terminar el proyecto: qué hace la app, el enlace, cómo administrarla y las tres mejoras siguientes.

## Definición de «terminado»
La app está terminada cuando:
- todas las tareas que no están fuera de alcance están en `[x]`;
- cada requisito tiene al menos una tarea hecha que lo cubre (la tabla de trazabilidad no tiene huecos);
- `antes-de-publicar` da «Lista para publicar»;
- y el usuario ha recorrido el camino principal en la URL real y te ha dicho que sí.
