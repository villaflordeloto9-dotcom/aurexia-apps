# Tareas · [Nombre de la app]

> Estados: `[ ]` pendiente · `[~]` en curso · `[x]` hecha · `[!]` bloqueada · `[-]` fuera de alcance (con la decisión que lo saca: «D7»)
> Esta es la fuente única del progreso: después de cada cambio, regenera el mapa con `scripts/generar-mapa.mjs`.
> `Esfuerzo`: S (un archivo, sin dudas), M (lo normal) o L (varias piezas o un conector). Con eso el mapa calcula cuántos tokens y cuánto tiempo de agente quedan.
> `Archivos` admite comodines (`app/reservas/*`) o «y relacionados»: es una guía, no una lista cerrada.

## Necesitas
- [ ] Cuenta de GitHub y un repositorio para el proyecto
- [ ] Proyecto de Supabase (plan gratuito) y sus claves en `.env.local`
- [ ] Conector de Supabase (MCP) añadido al agente
- [ ] Cuenta de Vercel para publicar

## F0 · Preparación
- [ ] **T0.1** Crear el proyecto y el repositorio
  - Archivos: `package.json`, `.gitignore`
  - Cubre: —
  - Esfuerzo: S
  - Comprobar: `npm run dev` abre la portada en local
- [ ] **T0.2** Variables de entorno y `AGENTS.md`
  - Archivos: `.env.example`, `AGENTS.md`
  - Depende de: T0.1
  - Comprobar: `.env.local` está en `.gitignore`

## F1 · Base de datos
- [ ] **T1.1** Migración inicial con tablas y RLS
  - Archivos: `supabase/migrations/0001_init.sql`
  - Cubre: NF1
  - Depende de: T0.2
  - Esfuerzo: L
  - Comprobar: con dos usuarios de prueba, ninguno ve los datos del otro
- [ ] **T1.2** Datos de ejemplo
  - Archivos: `supabase/seed.sql`

## F2 · Acceso
- [ ] **T2.1** Registro, login y cierre de sesión
- [ ] **T2.2** Rutas protegidas y roles

## F3 · Lógica y conectores
- [ ] **T3.1** [Acción de servidor] · Cubre: R1
- [ ] **T3.2** [Conector] en modo prueba

## F4 · Frontend
- [ ] **T4.1** Sistema visual y componentes base
- [ ] **T4.2** [Pantalla] con estados de carga, vacío y error

## F5 · Pruebas
- [ ] **T5.1** Criterios de aceptación de R1–Rn como pruebas

## F6 · Seguridad
- [ ] **T6.1** Revisión antes de publicar sin fallos críticos

## F7 · Publicación
- [ ] **T7.1** Despliegue con variables de producción
- [ ] **T7.2** Prueba completa en la URL pública

---

## Trazabilidad

> Generada por `generar-mapa.mjs`: no la edites a mano.
