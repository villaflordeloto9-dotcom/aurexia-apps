# AGENTS.md

Instrucciones para cualquier agente de código que trabaje en este proyecto (Claude Code, Codex, Cursor, Copilot, Antigravity). En Claude Code, crea un `CLAUDE.md` con una sola línea: `@AGENTS.md`.

## El proyecto
- Qué es: [una frase: qué hace la app y para quién]
- Stack: [p. ej. Next.js + Supabase + Vercel]
- Estado: [prototipo / con usuarios reales]

## Cómo trabajar
1. Antes de escribir código, resume en 3–5 líneas qué vas a cambiar y en qué archivos. Espera mi OK si el cambio toca más de 3 archivos.
2. Haz cambios pequeños. Un cambio, una prueba, un commit.
3. Si algo no está claro, pregunta. No inventes requisitos.
4. No instales dependencias nuevas sin decírmelo y explicar por qué.
5. Al terminar, dime cómo probarlo a mano en menos de un minuto.

## Comandos
- Instalar: `[npm install]`
- Desarrollo: `[npm run dev]`
- Pruebas: `[npm test]`
- Lint: `[npm run lint]`

Ejecuta las pruebas y el lint antes de dar algo por terminado.

> Si el proyecto ya trae un `AGENTS.md` (por ejemplo, el que crea `create-next-app`), no lo sustituyas: añade estas secciones debajo de lo que ya hay.

## Nunca
- Escribir claves, tokens o contraseñas en el código. Van en `.env`.
- Usar claves de servidor en el navegador.
- Desactivar la seguridad de la base de datos (RLS, reglas) para que algo funcione.
- Borrar datos, migraciones o archivos sin preguntarme.
- Hacer push a `main` ni desplegar a producción sin que yo lo pida.

## Estilo
- Idioma de los nombres (tablas, funciones, variables): el que fije el diseño; sé coherente en todo el proyecto. Textos de la interfaz en español.
- Comentarios solo donde el porqué no es evidente.
- Sigue el estilo de los archivos que ya existen.

## Antes de publicar
Pasa la skill `antes-de-publicar` y no publiques con fallos críticos abiertos.
