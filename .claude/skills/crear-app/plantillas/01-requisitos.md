# Requisitos · [Nombre de la app]

> Estado: borrador | aprobado el [fecha]
> Modo: prototipo | producto

## 1. Visión
**En una frase:** [La app] ayuda a [quién] a [hacer qué] sin [el problema actual].

**Sabremos que funciona si:** [métrica concreta, p. ej. «10 reservas reales en la primera semana»].

**La primera versión solo tiene que:** [lo único que debe hacer bien; lo demás va a «Fuera de alcance»].

**Recorrido principal:**
1. [El usuario entra en…]
2. [Elige…]
3. [Confirma…]
4. [Recibe…]
5. [ ]

## 2. Usuarios y roles
| Rol | Quién es | Puede | No puede |
|---|---|---|---|
| Visitante | [ ] | [ver la portada] | [ver datos de nadie] |
| Usuario | [ ] | [ ] | [ ] |
| Administrador | [ ] | [ ] | [ ] |

## 3. Historias de usuario

### R1 · [Título corto]
**Como** [rol] **quiero** [acción] **para** [beneficio].

Criterios de aceptación:
- CUANDO [evento] EL SISTEMA DEBE [respuesta].
- SI [condición de error] ENTONCES EL SISTEMA DEBE [respuesta].
- MIENTRAS [estado] EL SISTEMA DEBE [comportamiento].

Prioridad: imprescindible | importante | deseable

<!-- Si un criterio usa un valor que aún es un supuesto pendiente, añade «Depende de: S3 (pendiente)». Si el requisito sale del alcance, márcalo en el título: «### R5 · Emails (fuera de alcance, D7)». -->

### R2 · [Título corto]
…

## 4. Requisitos no funcionales
| Id | Tipo | Requisito |
|---|---|---|
| NF1 | Seguridad | Cada usuario solo puede ver y modificar sus propios datos. |
| NF2 | Seguridad | Ninguna clave secreta llega al navegador. |
| NF3 | Privacidad | [RGPD: aviso de privacidad y borrado de cuenta, si hay datos personales]. |
| NF4 | Rendimiento | Las pantallas principales cargan en menos de 2 s en 4G. |
| NF5 | Accesibilidad | Contraste AA, navegable con teclado, etiquetas en formularios. |
| NF6 | Móvil | Usable de 360 px de ancho en adelante. |

## 5. Fuera de alcance (esta versión)
- [ ]

## 6. Supuestos
- S1: [lo que hemos deducido sin preguntar, con su valor concreto: «máximo 2 citas futuras por cliente»] · pendiente | confirmado el [fecha]

## 7. Preguntas abiertas
- [ ]
