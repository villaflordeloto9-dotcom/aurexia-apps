# Reglas Aurexia Labs (añadidas al kit de Learning Heroes)

Se suman al CONTRATO; si chocan, gana el CONTRATO salvo en estilo visual.

1. **Estilo visual:** siempre estilo Aurexia Labs: súper profesional e hiperrealista, nunca infantil ni de videojuego. En la fase de Diseño usa la skill `frontend-design` y, si está conectado el 21st MCP, `21st-ui` para componentes. Mejora la referencia, no la copies.
2. **Backend:** Supabase sigue siendo el stack por defecto. Si el usuario lo prefiere o ya tiene el conector de Neon conectado, Neon (Postgres + Neon Auth) es alternativa válida: sigue las skills `neon`, `neon-postgres` y `neon-auth`, y aplica la misma regla 13 (acceso por usuario probado con dos usuarios) con las políticas equivalentes.
3. **Seguridad doble:** antes de publicar pasa `antes-de-publicar` y, si el proyecto está en git, también `security-review` sobre la rama.
4. **Clientes:** si la app es para un cliente (p. ej. Canarinvest), su nombre y objetivo van en `01-requisitos.md`, y sus textos en ES/EN/DE siguen las skills de la casa (`anuncios-inmobiliarios-trilingues`, `estilo-editorial-bixi`).
5. **Tokens:** durante la construcción, los mensajes de estado van cortos al estilo `caveman`; las explicaciones al usuario al cerrar fase, en frases normales y claras.
