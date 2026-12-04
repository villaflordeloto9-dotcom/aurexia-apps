# Stack por defecto y conectores

Consulta la documentación oficial de cada servicio antes de escribir código: las APIs cambian. Usa siempre el SDK oficial y el modo de prueba primero.

## Stack por defecto (si el usuario no elige)
| Pieza | Elección | Por qué, en una frase |
|---|---|---|
| Frontend y servidor | Next.js (App Router) + TypeScript + Tailwind | Una sola base de código para pantallas y lógica, y es lo que mejor conocen los agentes. |
| Base de datos y login | Supabase (Postgres + Auth + RLS + Storage) | Base de datos real con login incluido y seguridad por fila. |
| Publicación | Vercel | Publicar es conectar el repositorio; cada cambio tiene su vista previa. |
| Componentes | shadcn/ui | Componentes accesibles que se copian al proyecto y se pueden adaptar. |

El código vive siempre en GitHub (un commit por tarea) y lo puede trabajar Claude Code o Codex.

**Si el proyecto viene de Lovable** (Vite + React + Supabase, conectado a GitHub): mantén ese stack, trabaja sobre el mismo repositorio y la misma base de Supabase, y publica en Vercel o en Lovable, lo que el usuario prefiera. No lo migres a Next.js sin que lo pida.

Pagos, emails y demás servicios del catálogo solo se añaden si el usuario los pide; por defecto la app usa únicamente Supabase, GitHub y Vercel.

Alternativas válidas si el usuario las pide: Firebase en lugar de Supabase; Netlify o Cloudflare en lugar de Vercel; Vite + React si no necesita servidor.

## Catálogo de conectores
| Necesidad | Servicio recomendado | Variables de entorno típicas | Modo prueba | Notas |
|---|---|---|---|---|
| Pagos | Stripe (Checkout + webhooks) | `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET` | Claves `sk_test_` y tarjetas de prueba | Verifica la firma del webhook; el pedido se confirma en el webhook, no en la página de éxito. |
| Email transaccional | Resend | `RESEND_API_KEY`, `EMAIL_FROM` | Envíos a tu propio correo | Verifica el dominio antes de publicar. |
| IA (texto) | Anthropic o OpenAI | `ANTHROPIC_API_KEY` u `OPENAI_API_KEY` | Límite de gasto bajo | Llamadas solo desde el servidor, con límite de peticiones por usuario. |
| Archivos e imágenes | Supabase Storage | (las de Supabase) | Bucket privado | Políticas de acceso por usuario en el bucket. |
| Calendario | Google Calendar API | `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Proyecto de Google Cloud en modo prueba | OAuth: pide solo los permisos necesarios. |
| Hojas de cálculo | Google Sheets API | Cuenta de servicio (JSON en variable) | Hoja de pruebas | Mejor como exportación que como base de datos. |
| Mapas | Mapbox o Google Maps | `NEXT_PUBLIC_MAPBOX_TOKEN` | Token con restricción de dominio | Restringe el token público a tu dominio. |
| WhatsApp / SMS | Twilio o WhatsApp Cloud API | `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN` | Números de prueba | Requiere plantillas aprobadas para mensajes salientes. |
| Analítica | Vercel Analytics o Plausible | — | — | Sin cookies de terceros: más fácil con el RGPD. |
| Límites de peticiones | Upstash Redis | `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` | Base gratuita | Protege login, formularios y llamadas a IA. |

## Limitaciones que cambian el diseño
Compruébalas en la documentación oficial antes de cerrar el diseño; estas son las que más se olvidan.
- **Stripe Checkout:** una sesión no puede caducar antes de 30 minutos desde que se crea. Si reservas algo mientras se paga (una cita, una plaza), el bloqueo debe durar un poco más que la sesión (31–32 minutos), y además hace falta un camino para el pago que llega tarde: si el webhook confirma un pago cuando el hueco ya no está libre, se devuelve el dinero automáticamente y se avisa.
- **Stripe:** hay un importe mínimo por cobro (0,50 € en euros). Las señales muy pequeñas no se pueden cobrar.
- **Stripe webhooks:** el mismo evento puede llegar más de una vez y en distinto orden. El webhook debe ser idempotente.
- **Resend:** con el dominio de pruebas solo se puede enviar al email del dueño de la cuenta. Para enviar a clientes hay que verificar un dominio propio.
- **Supabase Auth:** los emails de confirmación del plan gratuito tienen un límite bajo de envíos por hora; para producción, configura un SMTP propio.
- **Supabase «Confirm email»:** si está activado, tras registrarse el usuario **no** queda con sesión iniciada hasta que confirma, y un registro con un email existente no da error (no dice «ya tienes cuenta», para no revelar quién está registrado). Decide en el diseño si lo activas y escribe las pantallas de acuerdo con ello.
- **Zonas horarias:** guarda fechas en UTC (`timestamptz`) y convierte a la zona del negocio solo al mostrarlas.

## Patrones de seguridad por fila (Supabase)
- **Cada uno ve lo suyo:** `using (auth.uid() = user_id)`.
- **Rol de administración:** una función `es_admin()` con `security definer` que lee el rol en `profiles`; los usuarios no pueden cambiar su propio rol (política de update que lo impida).
- **Datos públicos agregados:** cuando un visitante debe ver algo derivado de datos privados (huecos libres, plazas restantes, número de inscritos), no abras la tabla: crea una función `security definer` que devuelva solo lo agregado y da permiso de ejecución a `anon`.
- **Reglas entre filas:** que dos reservas no se solapen, que no se supere un aforo… se garantizan en la base de datos (restricción de exclusión, `unique` o una función transaccional). La extensión `btree_gist` solo hace falta si la exclusión compara también columnas normales con `=` (por ejemplo, «mismo barbero y horarios que se solapan»); una exclusión solo de rangos con `&&` funciona sin ella, no solo en la pantalla.
- **Prueba siempre con dos usuarios** y con un visitante sin sesión.

## Reglas de los conectores
1. Cada conector tiene su archivo en `lib/` y nunca se llama directamente desde un componente del navegador si usa una clave secreta.
2. Toda variable nueva se añade a `.env.example` sin valor, con un comentario de dónde conseguirla.
3. Nunca pidas una clave en el chat: indica el nombre de la variable y el enlace del panel donde se obtiene.
4. Antes de publicar, cambia a claves de producción y repite la prueba completa.
