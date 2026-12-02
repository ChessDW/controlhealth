# CORA · Design System

Identidad visual de CORA (monitoreo de signos vitales). Los tokens viven en
`vitalsync/static/cora/css/cora.css`; las pantallas del panel en `app.css`.

## Archivos
| Archivo | Contenido |
|---|---|
| `templates/base.html` | `<head>` compartido: fuentes, favicon, `cora.css`, `motion.js` |
| `templates/_admin_bar.html`, `_ecg.html` | Barra de administración y trazo de ECG reutilizables |
| `static/cora/css/cora.css` | Tokens, componentes base, login y administración |
| `static/cora/css/app.css` | Shell del panel (barra lateral / pestañas) y cada pantalla |
| `static/cora/js/motion.js` | Inclinación 3D por puntero y estados de carga de formularios |
| `static/cora/brand/` | Isotipo y logotipo con fondo transparente (azul y blanco), favicon |

## Color
- **Azul marino** `--navy-900 #0C2240` / `--navy-800 #12314E` (tinta del logo): identidad, texto principal, superficies nocturnas.
- **Azul oscuro** `--navy-950`, `--navy-700`, `--navy-600 #2A5C92` (trazo del isotipo): profundidad, degradados de luz, detalles.
- **Verde claro** `--green-300 #B4E6A2`: único acento interactivo (CTA sobre azul, foco, conexión en vivo, interruptores).
- **Verde oliva** `--olive-500 #7F8646`: detalles secundarios y el estado "Alerta".
- **Blanco / grises** `--white`, `--gray-25` (papel, igual al fondo del logo) … `--gray-700`.
- **Rojo** `--red-500` se reserva para emergencia y estado "Crítico".

## Tipografía
Sora (títulos y cifras, 300–600) + Manrope (interfaz, 400–800). Escala:
`--fs-micro 11` · `xs 12` · `sm 13` · `md 15` · `base 16` · `lg 18` · `xl 22` · `2xl/3xl/display` fluidos con `clamp()`.
Etiquetas en mayúsculas con `--tracking-label .14em`.

## Espacio, radios y elevación
Espaciado en base 4 (`--s-1` … `--s-20`), radios `8 / 12 / 16 / 24 / 32 / pill`,
elevaciones `--e-1` a `--e-3` (anillo de 1px + sombra suave), foco `--ring-focus`.

## Movimiento
- Curvas: `--ease-out` para entradas, `--ease-in-out` para cambios de estado, `--ease-spring` para confirmaciones, `--ease-drawer` para hojas inferiores.
- Duraciones: `120 / 200 / 320 / 520 / 820 ms`. Interacciones ≤ 320 ms; `:active` escala a .97.
- Solo `transform` y `opacity`. El latido del orbe usa la frecuencia real de la pulsera; el anillo de respiración dura exactamente cada fase.
- `prefers-reduced-motion`: todas las animaciones quedan en su estado final y la inclinación 3D se desactiva.

## Breakpoints
`480` teléfono grande · `768` tablet · `1024` laptop (aparece la barra lateral, desaparece la barra de pestañas) · `1280` escritorio.
