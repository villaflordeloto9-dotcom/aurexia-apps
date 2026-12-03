---
name: aurexia-init
description: /init de Aurexia Labs. Prepara cualquier proyecto o repo nuevo (Canarinvest, Hotel OS, Villa Flor de Loto, aurexia-apps…) con su CLAUDE.md y deja listas las skills de la casa. Úsala con /init, /aurexia-init, "inicia el proyecto" o "prepara este repo".
---

# aurexia-init

Equivalente al `/init` de Claude Code, con el kit de Aurexia Labs incluido.

## 1. Leer el proyecto (sin preguntar si se puede deducir)
- Si hay código: estructura, lenguaje, framework, gestor de paquetes, comandos de build, test, lint y arranque (package.json, pyproject, Makefile, README, CI).
- Si es un proyecto de claude.ai sin código: sus documentos e instrucciones.
- Cliente y objetivo: deducirlos de los nombres y documentos. Preguntar solo lo que no se pueda deducir, en una sola pregunta.

## 2. Escribir CLAUDE.md (o las instrucciones del proyecto)
Corto, en español, sin relleno:
- **Qué es:** cliente, objetivo, estado.
- **Comandos:** build, test, lint, dev, deploy, exactos.
- **Arquitectura:** carpetas clave y cómo encajan, 5–10 líneas.
- **Convenciones:** estilo de código, ramas, commits (formato Conventional Commits).
- **Reglas Aurexia:**
  - Lo visual siempre con estilo Aurexia Labs: súper profesional e hiperrealista, nunca infantil ni de videojuego.
  - Mejorar la referencia, no copiarla.
  - Nunca secretos ni claves en el código, el CLAUDE.md o los commits.
  - Antes de entregar o fusionar: pasar `security-review`.
- **Skills de la casa** (ver tabla abajo).
Si ya existe un CLAUDE.md, mejorarlo sin borrar lo que el usuario escribió.

## 3. Kit de skills del proyecto
En un repo, copiar a `.claude/skills/` las que falten. En claude.ai las skills guardadas en la cuenta ya funcionan en todos los proyectos; solo hay que mencionarlas en las instrucciones.

| Skill | Cuándo |
|---|---|
| caveman | ahorro de tokens: respuestas cortas, todo el contenido técnico intacto |
| security-review | antes de cada entrega, PR o despliegue |
| reverse-engineer-anything (REA) | entender un sistema, app o binario existente |
| crea-app | crear una app nueva de principio a fin |
| skills del cliente | p. ej. en Canarinvest: anuncios-inmobiliarios-trilingues, campana-inmobiliaria-lujo, estilo-editorial-bixi |

## 4. Cerrar
Mostrar el CLAUDE.md en un bloque y una línea con lo que se añadió. Commit solo si el usuario lo pide; si se hace, en una rama nueva.
