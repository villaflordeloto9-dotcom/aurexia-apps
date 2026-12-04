# Diseño · [Nombre de la app]

> Estado: borrador | aprobado el [fecha] · Basado en `01-requisitos.md`

## 1. Arquitectura

```mermaid
flowchart LR
  U[Navegador / móvil] --> F[Frontend · Next.js]
  F --> S[Acciones de servidor]
  S --> DB[(Supabase · Postgres + Auth + RLS)]
  S --> X1[Conector 1]
  S --> X2[Conector 2]
```

**Por qué este stack:** [una frase entendible por alguien que no programa].

## 2. Modelo de datos

```mermaid
erDiagram
  PROFILES ||--o{ ENTIDAD : "crea"
  PROFILES {
    uuid id PK
    text nombre
    text rol
  }
  ENTIDAD {
    uuid id PK
    uuid user_id FK
    text titulo
    timestamptz created_at
  }
```

### Tabla `entidad`
| Campo | Tipo | Obligatorio | Notas |
|---|---|---|---|
| id | uuid | sí | `gen_random_uuid()` |
| user_id | uuid | sí | → `auth.users.id` |

**Seguridad por fila (RLS):**
| Operación | Quién | Política |
|---|---|---|
| select | dueño | `auth.uid() = user_id` |
| insert | usuario con sesión | `auth.uid() = user_id` |
| update | dueño | `auth.uid() = user_id` |
| delete | administrador | `rol = 'admin'` en `profiles` |

## 3. Conectores
| Servicio | Para qué | Variables de entorno | Modo prueba | Coste aprox. |
|---|---|---|---|---|
| Supabase | Base de datos y login | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (solo servidor) | Proyecto de desarrollo | Gratis para empezar |
| [ ] | [ ] | [ ] | [ ] | [ ] |

## 4. API / acciones de servidor
| Acción | Entrada | Salida | Requisito | Quién puede |
|---|---|---|---|---|
| `crearEntidad` | titulo | entidad | R1 | usuario |

## 5. Pantallas y recorrido
| Pantalla | Ruta | Requisitos | Estados |
|---|---|---|---|
| Portada | `/` | — | — |
| Login | `/login` | R1 | error de credenciales |
| Panel | `/app` | R2, R3 | carga · vacío · error |

```mermaid
flowchart TD
  A[Portada] --> B[Registro / Login]
  B --> C[Panel]
  C --> D[Detalle]
```

## 6. Sistema visual
- **Personalidad:** [sobria / cercana / premium]
- **Colores:** primario `#`, fondo `#`, texto `#`, éxito `#`, error `#`
- **Tipografía:** [títulos] / [texto]
- **Componentes base:** botón, campo, tarjeta, tabla, modal, aviso
- **Tono de los textos:** [tú / usted, frases cortas]

## 7. Estructura de carpetas
```
app/            pantallas y rutas
components/     componentes reutilizables
lib/            clientes de Supabase y conectores
supabase/
  migrations/   cambios de base de datos versionados
  seed.sql      datos de ejemplo
docs/spec/      esta especificación
```

- **Idioma de los nombres del código:** [español / inglés]
- **Versiones:** [Next.js 16.x, Supabase JS 2.x…]. Con Next.js 16 o posterior: `proxy.ts` en lugar de `middleware.ts`, Tailwind 4 con `@theme`, y `<Suspense>` alrededor de lo que lee cookies o `searchParams`.
