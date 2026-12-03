---
name: crea-app
description: /crea-app de Aurexia Labs. Crea una app o herramienta nueva de principio a fin (idea → plan → construcción → revisión de seguridad → entrega) para Aurexia o para clientes como Canarinvest. Úsala con /crea-app, "créame una app", "hazme una herramienta", "quiero una aplicación que…".
---

# crea-app

Una idea entra, una app funcionando sale. Decidir y avanzar; preguntar solo lo que bloquea.

## 1. Brief en 5 líneas
Para quién, qué problema resuelve, las 3 funciones imprescindibles, dónde vive (web, móvil, interna, artefacto de Claude) y datos que maneja. Deducir lo que se pueda; si falta algo crítico, una sola pregunta.

## 2. Elegir la vía más corta que cumple
- Herramienta para ver o compartir sin backend → página HTML publicada como artefacto.
- Tabla, tracker o modelo → tipo Sheets.
- Panel de datos → tipo Dashboard.
- App web con base de datos o login → Lovable (conector) o repo con stack estándar (Vite + React + Tailwind, o el del cliente).
- Agente o automatización → el ecosistema de agentes de Aurexia (Claude + conectores).
Decir en una línea qué vía y por qué.

## 3. Plan
Pantallas, modelo de datos, integraciones y criterios de "hecho". Con `/aurexia-init` si es un repo nuevo (CLAUDE.md + kit de skills).

## 4. Construir por fases
Primero el esqueleto que funciona de punta a punta, luego cada función. Ejecutar y probar tras cada fase. Enviar una versión usable en cuanto exista.

## 5. Calidad y seguridad antes de entregar
- Abrir la app y mirarla de verdad (capturas): nada roto, móvil incluido.
- Pasar `security-review` sobre el código. Corregir lo HIGH y MEDIUM.
- Estilo visual Aurexia: súper profesional e hiperrealista, nunca infantil ni de videojuego. Mejorar la referencia, no copiarla.
- Sin secretos en el código; claves en variables de entorno.

## 6. Entrega
Enlace o archivo, una línea de qué hace, cómo usarla y el siguiente paso natural. Publicar, desplegar o enviar a terceros solo con un sí explícito.
