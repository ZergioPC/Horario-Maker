# Cómo crear un tema de estilos para Horario Maker

Esta guía explica cómo está montado el sistema de temas, qué selectores, clases,
IDs y variables CSS puedes usar, y en qué orden conviene tocarlos para crear un
tema nuevo sin romper el resto de la interfaz.

> El proyecto no usa TypeScript, ni CSS Modules, ni utilidades tipo Tailwind.
> Todo el estilado es **CSS global** con variables CSS y selectores por clase.

---

## Índice

1. [Cómo funciona el sistema de temas](#1-cómo-funciona-el-sistema-de-temas)
2. [Pasos para añadir un tema](#2-pasos-para-añadir-un-tema)
3. [Variables CSS](#3-variables-css)
4. [Estructura global: IDs y selectores de elemento](#4-estructura-global-ids-y-selectores-de-elemento)
5. [Anatomía del DOM](#5-anatomía-del-dom)
6. [Catálogo de clases por zona](#6-catálogo-de-clases-por-zona)
7. [Clases de estado y atributos ARIA](#7-clases-de-estado-y-atributos-aria)
8. [Estilos y variables que inyecta JavaScript](#8-estilos-y-variables-que-inyecta-javascript)
9. [Pseudo-clases, pseudo-elementos, media queries y keyframes](#9-pseudo-clases-pseudo-elementos-media-queries-y-keyframes)
10. [Reglas y estrategia recomendada](#10-reglas-y-estrategia-recomendada)
11. [Plantilla completa de un tema](#11-plantilla-completa-de-un-tema)
12. [Checklist de verificación](#12-checklist-de-verificación)

---

## 1. Cómo funciona el sistema de temas

### 1.1 Tres capas de CSS

| Archivo | Papel |
| --- | --- |
| `src/index.css` | **Base obligatoria**. Define los tokens de `:root`, la estructura (`#root`, `header`, `aside`, `main`), todos los componentes y el aspecto neobrutalista por defecto. |
| `src/themes/theme-minimal.css` | Ejemplo real de variantes. Aporta dos paletas (`minimal`, `nocturno`) y una capa de estructura compartida (`minimal`). |
| `src/themes/theme-<tu-tema>.css` | El archivo que vas a crear. Se importa **después** de `index.css`. |

`src/App.css` existe pero está vacío: no lo uses para temas.

Orden de importación actual en `src/main.jsx`:

```js
import './index.css'
import './themes/theme-minimal.css'
```

Cualquier tema nuevo debe importarse **después de `index.css`** (y después de
`theme-minimal.css` si quieres poder sobrescribirlo). Así tus reglas ganan por
orden cuando la especificidad empata.

### 1.2 Los dos atributos de `<html>`

El tema activo se marca en el elemento raíz con dos atributos:

| Atributo | Valor | Significado |
| --- | --- | --- |
| `data-theme` | `id` del tema (`minimal`, `nocturno`, …) | Identifica la **paleta** concreta. |
| `data-estilo` | `estilo` del tema (`minimal`, …) | Identifica la **familia de estructura/componentes** compartida. Puede no existir. |

- El tema por defecto (`default`, neobrutalismo) **no tiene ningún atributo**:
  `aplicarTema` los elimina. Por eso `index.css` funciona sin selector extra.
- Si un tema solo cambia colores, puede declarar únicamente `data-theme` y
  reutilizar toda la estructura y los componentes de `index.css`.
- Varios temas pueden compartir `data-estilo`. Es lo que hacen `minimal` y
  `nocturno`: comparten la estructura y solo cambian la paleta.

### 1.3 Flujo completo

```
localStorage ('horario-maker:theme')
        │
        ▼
useLocalStorageState  ──►  estado `tema` en App.jsx
        │
        ▼
aplicarTema(tema)  ──►  html[data-theme="…"][data-estilo="…"]
        │
        ▼
CSS global  ──►  variables + reglas del tema
```

Además, el selector visual de temas (`HorarioThemeSelector`) pinta cada botón
con las variables `--tema-*` definidas en `ESTILOS_VISTA_TEMA` (en línea), sin
activar el tema. Esas variables se explican en la sección 3.6.

### 1.4 Dónde se registra un tema

Todo está en `src/constants/themes.js`:

- `TEMAS`: array con `{ id, nombre, descripcion, estilo }`. El orden define el
  orden del `<select>` de Ajustes y de las tarjetas del selector.
- `ESTILOS_VISTA_TEMA`: mapa `id → variables --tema-*` para la vista previa.
- `normalizarTema`: resuelve alias antiguos (`ALIAS_TEMAS`).
- `aplicarTema`: pone o quita los atributos de `<html>`.

No hace falta tocar `aplicarTema`: es genérica.

---

## 2. Pasos para añadir un tema

### Paso 1 — Elige un `id` estable

Usa un slug en minúsculas, sin espacios ni acentos (`candy`, `retro`, `papel`).
Ese `id` se guarda en `localStorage` y se usa como valor de `data-theme`; si lo
cambias después, los usuarios que lo eligieron pierden el tema. Si necesitas
renombrarlo, añade un alias en `ALIAS_TEMAS`.

### Paso 2 — Regístralo en `TEMAS`

```js
const TEMAS = [
  // …
  {
    id: 'candy',
    nombre: 'Candy',
    descripcion: 'Colores pastel y esquinas suaves.',
    estilo: 'candy', // o 'minimal' para reutilizar esa estructura
  },
];
```

- `nombre` y `descripcion` se muestran en Ajustes y en el selector.
- `estilo` es opcional. Si lo omites, el tema **solo** cambia variables
  (hereda toda la estructura neobrutalista de `index.css`).
- Si reutilizas `estilo: 'minimal'`, heredas todas las reglas
  `:root[data-estilo="minimal"]` ya existentes y solo necesitas una paleta.

### Paso 3 — Añade su vista previa

```js
const ESTILOS_VISTA_TEMA = {
  // …
  candy: {
    '--tema-fondo': '#fff5f8',
    '--tema-superficie': '#ffffff',
    '--tema-texto': '#3b2b33',
    '--tema-borde': '#f0c4d4',
    '--tema-borde-ancho': '2px',
    '--tema-radio': '14px',
    '--tema-primario': '#ffd1e0',
    '--tema-primario-texto': '#3b2b33',
    '--tema-acento': '#ff7aa8',
    '--tema-sombra': '0 6px 18px rgba(255, 122, 168, 0.18)',
    '--tema-sombra-hover': '0 10px 24px rgba(255, 122, 168, 0.28)',
    '--tema-hover': 'translateY(-2px)',
    '--tema-activo': 'translateY(0)',
  },
};
```

Si no añades entrada, el selector usará `ESTILOS_VISTA_TEMA.default` como
fallback. Aun así, añádela: es la carta de presentación del tema.

### Paso 4 — Crea el archivo CSS

Ruta recomendada: `src/themes/theme-<id>.css`.

```css
/* Variables de la paleta. */
:root[data-theme="candy"] {
  --color-fondo: #fff5f8;
  /* … */
}

/* Estructura y componentes (solo si no reutilizas otro estilo). */
:root[data-estilo="candy"] {
  --borde: 2px solid var(--color-borde);
  --borde-grueso: 2px solid var(--color-borde);
  --sombra: 0 6px 18px rgba(255, 122, 168, 0.18);
  --sombra-sm: 0 3px 10px rgba(255, 122, 168, 0.14);
  --radio: 14px;
  --radio-sm: 10px;
}

:root[data-estilo="candy"] body {
  background-image: none;
}
```

### Paso 5 — Impórtalo en `main.jsx`

```js
import './index.css'
import './themes/theme-minimal.css'
import './themes/theme-candy.css'
```

### Paso 6 — Verifica

Ejecuta `pnpm lint` y prueba el tema en escritorio y móvil. La checklist está
al final del documento.

---

## 3. Variables CSS

Todas las variables viven en el ámbito global (`:root`). Un tema puede
redefinirlas en `:root[data-theme="…"]` o en `:root[data-estilo="…"]` según si
el cambio es de paleta o de estructura.

### 3.1 Paleta principal

Definidas en `src/index.css`. Son las que más se usan: casi todos los
componentes las consumen con `var()`.

| Variable | Uso principal | Por qué existe |
| --- | --- | --- |
| `--color-fondo` | Fondo de `body`, `.inicio` y fondo del PNG exportado. | Separar el lienzo de las tarjetas. |
| `--color-superficie` | Fondo de `header`, `aside`, `main`, `.modal`, botones e inputs. | Color de las “hojas” que flotan sobre el fondo. |
| `--color-texto` | Texto general, iconos y bordes de texto. | Contraste base. |
| `--color-borde` | Bordes, sombras duras y detalles. | En neobrutalismo, el borde es casi tan importante como el relleno. |
| `--color-menos` | Texto secundario (ayudas, metadatos, `.inicio-autor`). | Jerarquía sin bajar el contraste principal. |
| `--color-primario` | Relleno de botones principales, pestaña activa, cabecera de modal y scrollbar. | Color de marca/acción. |
| `--color-primario-oscuro` | Reservada. Actualmente **sin usos**. | Compatibilidad con temas antiguos. |
| `--color-acento` | `outline` de foco y algunos `:hover`. | Accesibilidad y foco visible. |
| `--color-cielo` | Cabeceras de tabla, hover de elementos, `legend`. | Segunda superficie de apoyo. |
| `--color-lima` | Hover de botones y estados “activo/éxito” suaves. | Tercera superficie de apoyo. |
| `--color-fila-alternada` | Fondo de las filas pares del cuerpo de `.tabla-horario`. | Rayado cebra para seguir una fila sin perder el hilo. |
| `--color-ok` | Reservada. Actualmente **sin usos**. | Compatibilidad. |

### 3.2 Colores de conflicto

Se usan cuando dos materias se solapan en la misma celda.

| Variable | Uso |
| --- | --- |
| `--color-conflicto` | Relleno de `.item-horario.conflicto`, `.error`, `.item-borrar:hover`, rayas animadas. |
| `--color-conflicto-fondo` | Fondo de `.celda-horario.conflicto`, `.importar-bloque-error`, `.item-borrar:hover`. |
| `--color-conflicto-oscuro` | Texto/botones de borrar en hover. |
| `--color-conflicto-calido` | Segunda franja del patrón animado de conflicto. |
| `--color-conflicto-borde` | Borde del bloque de conflicto en el tema minimal. |
| `--color-conflicto-brillo` | Reservada. Actualmente **sin usos**. |
| `--color-conflicto-brillo-calido` | Reservada. Actualmente **sin usos**. |

### 3.3 Estructura, tipografía y scroll

| Variable | Por defecto | Uso |
| --- | --- | --- |
| `--borde` | `3px solid var(--color-borde)` | Borde estándar de tarjetas, botones e inputs. |
| `--borde-grueso` | `4px solid var(--color-borde)` | Bordes de `header`, `aside`, `main`, `.modal` y cabecera de modal. |
| `--sombra` | `6px 6px 0 var(--color-borde)` | Sombra dura de paneles y botones grandes. |
| `--sombra-sm` | `3px 3px 0 var(--color-borde)` | Sombra de botones pequeños y elementos de lista. |
| `--grosor-scroll` | `8px` | Ancho de scrollbar y reserva de espacio en `.tabs-scroll`. |
| `--fuente` | `"Space Grotesk", system-ui, …` | Tipografía base de `body`. |
| `--fuente-titulo` | `"Archivo Black", …` | Títulos, cabeceras de tabla y nombre de la app. |
| `--radio` | *sin definir* (fallback `0`) | Radio usado por `.inicio-card` y `.inicio-boton`. El tema minimal lo define. |
| `--radio-sm` | *sin definir* (fallback `0`) | Radio pequeño de `.inicio-boton-icono` y `.inicio-boton-flecha`. |

> Las fuentes de Google se importan al principio de `index.css`. Si tu tema
> usa otra fuente, añade su `@import` **al inicio de tu archivo** (antes de
> cualquier regla) o un `<link>` en `index.html`, y luego reasigna `--fuente`
> y `--fuente-titulo`.

### 3.4 Tokens extra del tema minimal

El tema minimal introdujo variables propias que **no están en `index.css`**.
Existen solo dentro de `:root[data-theme="minimal"]` y `:root[data-theme="nocturno"]`.
Puedes copiar el patrón si tu tema necesita matices que la paleta base no cubre.

| Variable | Para qué |
| --- | --- |
| `--superficie-suave` | Fondo de tarjetas secundarias, ítems y cabecera de la app. |
| `--superficie-hover` | Hover de ítems y botones. |
| `--borde-fuerte` | Bordes que deben destacar más que `--color-borde`. |
| `--fondo-etiqueta` | Fondo de la etiqueta de grupo (`.item-grupo`). |
| `--tab-activa-fondo` | Fondo de `.tab-horario.activa`. |
| `--tab-activa-borde` | Borde de `.tab-horario.activa`. |
| `--hover-suave` | Hover de pestañas y botones de cerrar. |
| `--hover-medio` | Hover del botón de quitar materia del tablero. |
| `--seleccion` | Color de `::selection`. |
| `--scroll-thumb` | Pulgar de scrollbar. |
| `--scroll-thumb-hover` | Pulgar de scrollbar en hover. |
| `--velo` | Fondo de `.modal-fondo`. |
| `--sombra-modal` | Sombra de `.modal`. |
| `--sombra-lateral` | Sombra del `aside` móvil. |
| `--sombra-toggle` | Sombra del botón flotante de materias. |
| `--boton-fondo` | Fondo de botones principales del tema minimal. |
| `--boton-texto` | Texto de esos botones. |
| `--boton-hover` | Hover de esos botones. |

> Si tu tema no define estas variables, no pasa nada: solo se usan en reglas
> `:root[data-estilo="minimal"]`. Pero si reutilizas `estilo: 'minimal'`,
> **debes** definir al menos las que usa la estructura que quieras mantener.

### 3.5 Botones de edición

`index.css` ya usa `var(--btn-…, fallback)`; el tema minimal las redefine.

| Variable | Botón |
| --- | --- |
| `--btn-aceptar-fondo` / `--btn-aceptar-texto` / `--btn-aceptar-hover` | `.btn-editar-aceptar` |
| `--btn-descartar-fondo` / `--btn-descartar-texto` / `--btn-descartar-hover` | `.btn-editar-descartar` |
| `--btn-borrar-fondo` / `--btn-borrar-texto` / `--btn-borrar-hover` | `.btn-editar-borrar` |

Puedes ignorarlas y estilizar directamente `.btn-editar-*` desde tu tema.

### 3.6 Variables `--tema-*` de la vista previa

Estas variables **no** afectan a la app: solo se aplican en línea sobre cada
botón `.theme-picker-opcion` para simular el tema. Se declaran en
`ESTILOS_VISTA_TEMA` (`src/constants/themes.js`).

| Variable | Efecto en la tarjeta de vista previa |
| --- | --- |
| `--tema-superficie` | Fondo de la tarjeta. |
| `--tema-texto` | Color del texto “Actual”. |
| `--tema-borde` | Color del borde y de las sombras por defecto. |
| `--tema-borde-ancho` | Grosor del borde (`1px`, `3px`…). |
| `--tema-radio` | Radio de la tarjeta. |
| `--tema-primario` | Fondo de la etiqueta con el nombre si no hay `--tema-nombre-fondo`. |
| `--tema-primario-texto` | Texto de esa etiqueta. |
| `--tema-acento` | `outline` de la tarjeta seleccionada (`aria-pressed="true"`). |
| `--tema-sombra` | Sombra normal. |
| `--tema-sombra-hover` | Sombra en hover. |
| `--tema-sombra-activo` | Sombra al pulsar. |
| `--tema-hover` | `transform` en hover (por defecto `translate(-2px, -2px)`). |
| `--tema-activo` | `transform` al pulsar (por defecto `translate(2px, 2px)`). |
| `--tema-nombre-fondo` | Fondo de la etiqueta del nombre. |
| `--tema-nombre-borde-ancho` | Grosor del borde de la etiqueta. |
| `--tema-texto-transform` | `text-transform` del nombre (`uppercase` o `none`). |
| `--tema-fuente` | Tipografía del nombre. |
| `--tema-filtro-hover` | `filter` en hover. **No está en el mapa actual**, pero CSS lo acepta; si quieres usarlo, añádelo. |
| `--tema-fondo` | Se pasa, pero el CSS del selector actualmente no lo consume. Reservada. |

### 3.7 Deuda conocida (no la copies)

Detectado en el código actual; si tu tema los usa, define un fallback:

- `--color-texto-sec` se usa en `theme-minimal.css` (`.about-link-texto`) pero
  **nunca se define**.
- `--sombra-chica` se usa en `index.css` (`.about-link-card`) pero **tampoco se
  define**; al no tener fallback, esa declaración se ignora.
- `--color-primario-oscuro`, `--color-ok`, `--color-conflicto-brillo` y
  `--color-conflicto-brillo-calido` están definidas pero no tienen usos.

---

## 4. Estructura global: IDs y selectores de elemento

Solo hay **dos IDs** en toda la aplicación:

| Selector | Dónde | Por qué importa |
| --- | --- | --- |
| `#root` | `index.html` | Es el contenedor de React y define el **grid principal** (280px + 1fr en escritorio; una columna en móvil). Cambiarlo puede romper toda la composición. |
| `#importar-archivo` | `HorarioImportar` | El `<input type="file">` está oculto visualmente y se activa desde su `<label>`. No lo estilices por ID; usa `.importar-archivo`. |

Selectores de elemento usados directamente (sin clase):

| Selector | Papel |
| --- | --- |
| `body` | Fondo, tipografía y patrón de puntos. |
| `header` | Cabecera superior; ocupa la primera fila del grid. |
| `aside` | Panel lateral de materias; en móvil se convierte en hoja inferior. |
| `main` | Zona del horario; ocupa las dos filas del grid. |
| `button` | Tipografía y cursor heredados. |
| `h1`, `h2`, `h3` | Títulos dentro de `.about-descripcion`, `.modal-cabecera` y `.ajustes-seccion`. |
| `fieldset`, `legend` | Grupos del formulario de materia y del selector de color. |
| `input`, `select`, `textarea`, `a` | Foco visible y estilos base. |
| `ul`, `ol`, `li`, `p` | Listas y párrafos de “Acerca de”, novedades e importador. |
| `img` | Logos e iconos (`.horario-logo`, `.about-link-icon`). |

### Reglas estructurales que no deberías romper

```css
#root {
  display: grid;
  grid-template-columns: 280px 1fr;
  grid-template-rows: auto 1fr;
}
header { grid-column: 1 / 2; grid-row: 1 / 2; }
aside  { grid-column: 1 / 2; grid-row: 2 / 3; }
main   { grid-column: 2 / 3; grid-row: 1 / 3; }
```

En `@media (max-width: 900px)` el grid pasa a una columna y `aside` se vuelve
`position: fixed` (hoja inferior). Si tu tema cambia estos valores, prueba
siempre ambas anchuras.

---

## 5. Anatomía del DOM

Árbol simplificado de la pantalla principal (todo dentro de `#root`):

```
html[data-theme][data-estilo]
└─ body
   └─ #root
      ├─ header
      │  ├─ img.horario-logo.header-logo
      │  └─ div.header-botones
      │     └─ button.header-icono × 3
      ├─ div.aside-toggle-grupo[.oculto]        (solo móvil)
      │  ├─ button.aside-toggle
      │  └─ span.creditos-total
      ├─ aside.aside-horario[.abierto][.arrastrando]
      │  ├─ div.aside-manija
      │  │  ├─ span.manija-linea
      │  │  └─ button.aside-cerrar
      │  ├─ div.aside-contenido
      │  │  ├─ div.aside-acciones
      │  │  │  ├─ button                  (Nueva materia)
      │  │  │  └─ span.creditos-total
      │  │  └─ ul.lista-materias
      │  │     └─ li
      │  │        └─ div.fila-materia
      │  │           ├─ button.item-materia[.en-tablero][:disabled]
      │  │           │  ├─ span.item-nombre
      │  │           │  │  ├─ span.item-color
      │  │           │  │  └─ texto
      │  │           │  └─ span.item-grupo
      │  │           └─ button.item-menu
      │  └─ div.aside-fade
      └─ main
         ├─ nav.tabs-horarios
         │  ├─ button.tab-flecha
         │  ├─ div.tabs-scroll
         │  │  ├─ div.tab-horario[.activa]
         │  │  │  ├─ button.tab-nombre
         │  │  │  └─ button.tab-cerrar
         │  │  └─ button.tab-nueva
         │  └─ button.tab-flecha
         └─ div.tabla-scroll
            └─ table.tabla-horario
               └─ th.celda-hora / td.celda-horario[.conflicto]
                  └─ article.item-horario[.conflicto][style="--item-color:…"]
                     ├─ div.item-texto
                     │  ├─ span (materia)
                     │  └─ span (grupo)
                     └─ button.item-quitar
```

Los modales se montan también dentro de `#root`, pero con `position: fixed`:

```
div.modal-fondo
└─ div.modal[role="dialog"]
   ├─ header.modal-cabecera
   │  ├─ h2
   │  └─ button.modal-cerrar
   └─ div.modal-contenido
```

La pantalla de bienvenida sustituye al layout:

```
div.inicio
└─ div.inicio-card
   ├─ div.inicio-marca
   ├─ div.inicio-acciones
   └─ p.inicio-aviso
```

---

## 6. Catálogo de clases por zona

> Regla general: prefija tus reglas con `:root[data-estilo="…"]` o
> `:root[data-theme="…"]`. Así evitas afectar a otros temas y ganas
> especificidad sin `!important`.

### 6.1 Marca y cabecera

| Selector | Descripción |
| --- | --- |
| `.horario-logo` | Clase base de **todos** los logos (`img`). Controla tamaño y `object-fit`. |
| `.header-logo` | Modificador del logo de la cabecera (40×40). |
| `.inicio-logo` | Modificador del logo de la pantalla de inicio (72×72). |
| `.horario-export-logo` | Modificador del logo que se genera al exportar el PNG (44×44). |
| `.header-botones` | Contenedor flex de los botones de la derecha. |
| `.header-icono` | Botones de descargar, acerca de y ajustes. Tienen hover/active/disabled. |

### 6.2 Pestañas de horarios

| Selector | Descripción |
| --- | --- |
| `.tabs-horarios` | `nav` contenedor, con `role="tablist"`. |
| `.tabs-scroll` | Zona con scroll horizontal; reserva el alto de la scrollbar con `--grosor-scroll`. |
| `.tab-flecha` | Flechas ‹ y › para desplazar pestañas. |
| `.tab-horario` | Contenedor de cada pestaña. |
| `.tab-horario.activa` | Pestaña seleccionada (clase literal `activa`). |
| `.tab-nombre` | Botón con el nombre del horario. |
| `.tab-cerrar` | Botón ✕; usa `:disabled` cuando solo queda una pestaña. |
| `.tab-nueva` | Botón `+` para crear un horario. |

### 6.3 Panel lateral y lista de materias

| Selector | Descripción |
| --- | --- |
| `aside` / `.aside-horario` | El JSX usa `.aside-horario`, pero la base estiliza el elemento `aside`. Puedes usar cualquiera; `.aside-horario` permite más precisión. |
| `.aside-horario.abierto` | Panel desplegado en móvil. |
| `.aside-horario.arrastrando` | Se añade mientras se arrastra la hoja inferior; desactiva la transición. |
| `.aside-toggle-grupo` | Contenedor flotante del botón “Materias” y los créditos (solo móvil). |
| `.aside-toggle-grupo.oculto` | Se oculta cuando el panel está abierto. |
| `.aside-toggle` | Botón flotante para abrir el panel. |
| `.aside-manija` | Zona arrastrable superior de la hoja móvil. |
| `.manija-linea` | La rayita decorativa de la manija. |
| `.aside-cerrar` | Botón ✕ del panel móvil. |
| `.aside-contenido` | Contenedor flex que permite que la lista haga scroll. |
| `.aside-fade` | Degradado inferior que insinúa más contenido (solo móvil). |
| `.aside-acciones` | Fila con “Nueva materia” y el total de créditos. |
| `.creditos-total` | Etiqueta compacta de créditos; tiene `title` y `aria-label`. |
| `.creditos-total-numero` | El número. |
| `.creditos-total-unidad` | La “C” posicionada en la esquina. |
| `.lista-materias` | `ul` con scroll vertical. |
| `.fila-materia` | Fila que alinea el botón de materia y el menú. |
| `.item-materia` | Botón de materia. `:disabled` indica que ya está en el tablero. |
| `.item-materia.en-tablero` | Clase presente en el DOM cuando la materia está en el tablero. **Hoy no tiene estilos**; el estado visual lo da `:disabled`. Puedes usarla si quieres. |
| `.item-nombre` | Fila del punto de color + nombre. |
| `.item-grupo` | Etiqueta del grupo. |
| `.item-color` | Cuadrado de color. Su color viene **en línea** desde la paleta (ver sección 8). |
| `.item-horas` | Definida en CSS pero **sin uso actual** en el JSX. |
| `.item-menu` | Botón ⋮ para editar la materia. |
| `.item-borrar` | Definida en CSS pero **sin uso actual**. |

### 6.4 Horario (tabla)

| Selector | Descripción |
| --- | --- |
| `main` | Contenedor del horario. |
| `.tabla-scroll` | Scroll horizontal de la tabla; en móvil reserva espacio inferior. |
| `.tabla-horario` | Tabla completa (`border-collapse: collapse`). |
| `.tabla-horario th`, `.tabla-horario td` | Bordes y tipografía de celdas. |
| `.tabla-horario thead th` | Cabecera de días. |
| `.tabla-horario thead .celda-hora` | Celda “Hora” de la cabecera. |
| `.celda-hora` | Columna de horas. |
| `.celda-horario` | Celda de día/hora. |
| `.tabla-horario tbody tr:nth-child(even) td:not(.conflicto)` | Celdas de las filas pares del cuerpo: fondo cebra con `--color-fila-alternada`. |
| `.celda-horario.conflicto` | Celda con dos o más materias solapadas. |
| `.item-horario` | Tarjeta de materia dentro de la celda. Usa `background: var(--item-color, …)`. |
| `.item-horario.conflicto` | Tarjeta en conflicto, con patrón animado. |
| `.item-texto` | Columna con nombre y grupo. |
| `.item-texto span:last-child` | El grupo, con menor tamaño/opacidad. |
| `.item-quitar` | Botón ✕ para sacar la materia del tablero. |

> **Rayado cebra.** Las filas pares del `tbody` reciben un fondo tenue para
> facilitar la lectura horizontal. La regla vive en `index.css` (es estructura,
> no paleta) y solo consume el token `--color-fila-alternada`: para adaptarla a
> tu tema redefine ese token, no dupliques la regla. La columna de horas
> (`th.celda-hora`) mantiene su propio fondo y las celdas con `.conflicto`
> quedan excluidas (`td:not(.conflicto)`) para que su patrón de alerta se siga
> viendo sin mezclarse con el rayado. El valor por defecto se calcula con
> `color-mix(in srgb, var(--color-texto) 5%, transparent)`, así que un tema que
> solo cambie `--color-texto` ya obtiene un rayado coherente.

### 6.5 Modales y formularios

| Selector | Descripción |
| --- | --- |
| `.modal-fondo` | Velo `position: fixed` que cubre la pantalla. Cierra al hacer clic fuera. |
| `.modal` | Caja del modal. Tiene `role="dialog"` y `aria-modal`. |
| `.modal-cabecera` | Cabecera con título y botón de cerrar. |
| `.modal-cerrar` | Botón ✕. |
| `.modal-contenido` | Cuerpo con padding. |
| `.campo` | Grupo etiqueta + input. |
| `.campo label` | Etiqueta en columna. |
| `.campo input` | Inputs de texto y número. |
| `.error` | Mensaje de validación. |
| `fieldset` | Grupo de campos. |
| `legend` | Título del grupo. |
| `.campo-color` | `fieldset` del selector de color (sin borde). |
| `.selector-color` | Contenedor flex de opciones. |
| `.opcion-color` | `label` de cada color. |
| `.opcion-color.seleccionado` | Color elegido. |
| `.muestra-color` | Cuadrado de color. Su relleno viene en línea. |
| `.matriz-scroll` | Scroll horizontal de la matriz de horas. |
| `.matriz` | Tabla de días × horas. |
| `.casilla` | `label` que envuelve cada checkbox. |
| `.aviso-horas` | Aviso de que las horas no se editan. |
| `.acciones-edicion` | Fila de botones del formulario de edición. |
| `.btn-editar-aceptar`, `.btn-editar-descartar`, `.btn-editar-borrar` | Botones de edición. |

> El `<input type="file">` del importador está oculto con `clip`; su `label`
> hace de botón. Si cambias `.importar-archivo label`, cambia también el
> selector de foco `input[type="file"]:focus-visible + label`.

### 6.6 Acerca de y novedades

| Selector | Descripción |
| --- | --- |
| `.about-descripcion` | Contenedor del contenido de “Acerca de”. |
| `.about-descripcion h1` | Título. |
| `.about-descripcion p`, `ul`, `li` | Texto y listas. |
| `.about-descripcion a` | Enlaces con estilo de botón en neobrutalismo. |
| `.about-links` | Grid de tarjetas de enlaces. |
| `.about-link-card` | Tarjeta de enlace. |
| `.about-link-card--kofi` | Variante de Ko-fi. |
| `.about-link-icon` | Icono de la tarjeta. |
| `.about-link-icon--kofi` | Imagen ancha de Ko-fi. |
| `.about-link-titulo` | Título de la tarjeta. |
| `.about-link-texto` | Descripción de la tarjeta. |
| `.about-novedades` | Sección de novedades dentro de “Acerca de”. |
| `.novedades-fecha` | Fecha de la última actualización. |
| `.novedades-lista` | Lista de cambios. |

### 6.7 Pantalla de inicio (onboarding)

| Selector | Descripción |
| --- | --- |
| `.inicio` | Fondo fijo a pantalla completa. |
| `.inicio-card` | Tarjeta central. |
| `.inicio-marca` | Bloque del logo, nombre, autor y lema. |
| `.inicio-app` | Nombre de la app. |
| `.inicio-autor`, `.inicio-lema` | Texto secundario. |
| `.inicio-acciones` | Columna de botones. |
| `.inicio-boton` | Botón grande de acción. |
| `.inicio-boton-principal` | Variante destacada (“Comenzar”). |
| `.inicio-boton-icono` | Círculo/cuadrado del icono. |
| `.inicio-boton-texto` | Columna título + descripción. |
| `.inicio-boton-titulo` | Título del botón. |
| `.inicio-boton-descripcion` | Descripción del botón. |
| `.inicio-boton-flecha` | Círculo con la flecha del botón principal. |
| `.inicio-aviso` | Nota inferior. |

### 6.8 Ajustes y selector de tema

| Selector | Descripción |
| --- | --- |
| `.ajustes-seccion` | Cada sección del modal de Ajustes. |
| `.ajustes-seccion + .ajustes-seccion` | Separador superior entre secciones. |
| `.ajustes-seccion-titulo` | Título de sección (`h3`). |
| `.ajustes-seccion-descripcion` | Texto de ayuda. |
| `.ajustes-select` | `<select>` para elegir tema. |
| `.ajustes-boton` | Botón secundario (p. ej. importar). |
| `.theme-picker-opciones` | Grid de tarjetas de tema. |
| `.theme-picker-opcion` | Tarjeta de tema. Recibe `--tema-*` en línea. |
| `.theme-picker-opcion[aria-pressed="true"]` | Tarjeta del tema activo. |
| `.theme-picker-nombre` | Etiqueta con el nombre del tema. |
| `.theme-picker-actual` | Texto “Actual”. |

> Las tarjetas se animan con `theme-fade-in` y un retraso por `nth-child`.
> Solo hay retrasos definidos para las 4 primeras; a partir de la quinta no
> hay `animation-delay`.

### 6.9 Importador de materias

| Selector | Descripción |
| --- | --- |
| `.importar` | `form` principal. |
| `.importar-ayuda` | Párrafo de ayuda. |
| `.importar-enlaces` | Fila de enlaces. |
| `.importar-enlace` | Enlace de instrucciones o ejemplo. |
| `.importar-archivo` | Fila del input de archivo y su `label`. |
| `.importar-archivo input[type="file"]` | Input oculto visualmente. |
| `.importar-archivo label` | Botón visible para elegir archivo. |
| `.importar-nombre` | Nombre del archivo cargado. |
| `.importar textarea` | Área para pegar JSON. |
| `.importar-resultado` | Resumen del parseo. |
| `.importar-resumen` | Texto “N materias válidas…”. |
| `.importar-bloque` | Bloque de errores o avisos. |
| `.importar-bloque-error` | Bloque de errores (fondo de conflicto). |
| `.importar-bloque-aviso` | Bloque de avisos (fondo cielo). |
| `.importar-bloque-titulo` | Título del bloque. |
| `.importar-lista` | Lista de errores/avisos. |
| `.importar-exito` | Mensaje de éxito. |
| `.importar button[type="submit"]:disabled` | Botón de importar deshabilitado. |

### 6.10 Clases que solo existen al exportar el PNG

`src/utils/exportarHorario.js` crea un contenedor temporal con estas clases:

| Selector | Descripción |
| --- | --- |
| `.horario-export` | Contenedor temporal (estilos en línea, `opacity: 0`). |
| `.horario-export-cabecera` | Cabecera generada con logo y nombre del horario. |
| `.horario-export-marca` | Logo + nombre de la app. |
| `.horario-export-logo` | Modificador de `.horario-logo` para el PNG. |
| `.horario-export-app` | Nombre de la app. |
| `.horario-export-nombre` | Nombre del horario activo. |

El fondo del PNG se copia desde `body` (`background-color`, `background-image`,
`background-size`…). Por eso, si tu tema usa un patrón en `body`, aparecerá en
la imagen exportada. Además `index.css` desactiva la animación de conflicto
dentro de `.horario-export` para que la captura sea determinista.

---

## 7. Clases de estado y atributos ARIA

Estas clases se añaden o quitan desde React. No las inventes: ya existen.

| Estado | Selector | Cuándo aparece |
| --- | --- | --- |
| Pestaña activa | `.tab-horario.activa` | Pestaña seleccionada. |
| Color seleccionado | `.opcion-color.seleccionado` | Radio de color marcado. |
| Celda con solape | `.celda-horario.conflicto` | Dos o más materias en la misma celda. |
| Materia en conflicto | `.item-horario.conflicto` | La materia participa en un solape. |
| Materia ya colocada | `.item-materia.en-tablero` + `:disabled` | Está en el tablero activo. |
| Panel abierto | `.aside-horario.abierto` | Hoja inferior desplegada en móvil. |
| Panel arrastrándose | `.aside-horario.arrastrando` | Durante el gesto de arrastre. |
| Botón flotante oculto | `.aside-toggle-grupo.oculto` | El panel está abierto. |
| Tema activo | `.theme-picker-opcion[aria-pressed="true"]` | Tarjeta del tema actual. |
| Modal | `.modal[role="dialog"][aria-modal="true"]` | Modal abierto. |

Atributos que también puedes usar como gancho:

- `button:disabled` (descargar mientras exporta; cerrar la última pestaña;
  importar sin materias).
- `input:focus-visible`, `button:focus-visible`, `a:focus-visible`,
  `select:focus-visible`: todos comparten un `outline` con `--color-acento`.
- `aria-selected` en `role="tab"`.
- `aria-hidden="true"` en elementos decorativos (puntos de color, iconos, logo).
- `title` en `.creditos-total` y en `.item-materia`.

---

## 8. Estilos y variables que inyecta JavaScript

Hay dos casos que **no puedes cambiar solo con CSS** (o no del todo):

### 8.1 `--item-color` en `.item-horario`

`HorarioItem` aplica en línea:

```jsx
style={color ? { '--item-color': color } : undefined}
```

`color` es el valor hexadecimal de la paleta (`src/constants/paletas.js`),
resuelto con `usePaleta()` / `getColor()`.

`index.css` lo consume así:

```css
.item-horario {
  background: var(--item-color, var(--color-primario));
}
```

El tema minimal lo aprovecha con `color-mix()` para crear fondos y bordes
suaves a partir del color de la materia. Si tu tema quiere otro tratamiento,
usa `var(--item-color)` en lugar de intentar leer el color desde otra variable.

### 8.2 Colores de muestra

`.item-color` y `.muestra-color` reciben `style={{ backgroundColor: color.valor }}`.
Ese `background-color` en línea gana a cualquier `background` de tu CSS, así que:

- Para cambiar **los colores disponibles**, edita `src/constants/paletas.js`
  (las materias guardan un `colorId`, no el hexadecimal).
- Para cambiar **la forma, tamaño o borde** de la muestra, tu CSS sí funciona.

### 8.3 Variables de la vista previa del selector

Como se explicó en 3.6, `HorarioThemeSelector` aplica `ESTILOS_VISTA_TEMA[id]`
como `style` en línea sobre `.theme-picker-opcion`. No intentes cambiar esos
valores desde CSS: se sobrescribirían. Se cambian en `themes.js`.

### 8.4 Estilos en línea del arrastre

Mientras se arrastra la hoja móvil, `HorarioAside` aplica un `transform` en
línea. No añadas `transform` con `!important` a `.aside-horario`: romperías el
gesto.

---

## 9. Pseudo-clases, pseudo-elementos, media queries y keyframes

### 9.1 Pseudo-clases usadas

| Selector | Uso |
| --- | --- |
| `:hover` | Botones, tarjetas, pestañas, ítems de lista. |
| `:active` | Efecto de “pulsado” con `transform` y sombra reducida. |
| `:disabled` | Descarga en curso, última pestaña, materia ya colocada, importar vacío. |
| `:not(:disabled)` | Evita el hover en botones deshabilitados. |
| `:focus-visible` | Foco accesible por teclado. |
| `:focus` | Inputs y textarea. |
| `[aria-pressed="true"]` | Tema seleccionado. |
| `:nth-child(n)` | Retrasos de animación en las tarjetas de tema. |
| `input[type="file"]:hover + label` | Hover del botón “Elegir archivo”. |
| `input[type="file"]:focus-visible + label` | Foco del botón “Elegir archivo”. |
| `.opcion-color input:focus-visible + .muestra-color` | Foco del selector de color. |

### 9.2 Pseudo-elementos

| Selector | Uso |
| --- | --- |
| `::selection` | Color del texto seleccionado (el minimal lo define). |
| `::-webkit-scrollbar` | Ancho de scrollbar. |
| `::-webkit-scrollbar-track` | Riel. |
| `::-webkit-scrollbar-thumb` | Pulgar. |
| `::-webkit-scrollbar-thumb:hover` | Pulgar en hover. |
| `::-webkit-scrollbar-corner` | Esquina. |
| `*` con `scrollbar-width` / `scrollbar-color` | Scrollbar en Firefox. |

### 9.3 Media queries

| Query | Qué cambia |
| --- | --- |
| `@media (max-width: 900px)` | Layout de una columna, `aside` como hoja inferior, controles flotantes, ajustes de modales y del inicio. |
| `@media (prefers-reduced-motion: reduce)` | Desactiva la animación de conflicto y las animaciones de entrada. |
| `@media (min-width: 901px)` | El minimal ajusta el ancho de la columna del panel a 250px. |

### 9.4 Keyframes

| Keyframe | Uso |
| --- | --- |
| `conflicto-fondo` | Desplaza el patrón a rayas de `.item-horario.conflicto`. |
| `conflicto-sombra` | Alterna la sombra del conflicto. |
| `theme-fade-in` | Entrada suave de `.inicio-marca`, `.inicio-acciones`, `.inicio-aviso` y `.theme-picker-opcion`. |

Si tu tema desactiva animaciones, respeta `prefers-reduced-motion` y no animes
`box-shadow` en bucles largos.

---

## 10. Reglas y estrategia recomendada

1. **No edites `index.css` para crear un tema.** Añade un archivo en
   `src/themes/`.
2. **Prefija siempre** con `:root[data-estilo="tu-estilo"]` o
   `:root[data-theme="tu-id"]`. La especificidad resultante supera a las clases
   sueltas de `index.css` sin necesidad de `!important`.
3. **Si solo cambias colores**, no declares `estilo` y limita el CSS a
   `:root[data-theme="tu-id"] { --color-… }`. Heredarás toda la estructura
   neobrutalista.
4. **Si quieres una estructura nueva**, usa `estilo: 'tu-estilo'` y agrupa las
   reglas bajo ese atributo. Copia de `theme-minimal.css` el patrón, no los
   valores.
5. **Reutiliza tokens** (`--color-*`, `--borde*`, `--sombra*`, `--fuente*`,
   `--radio*`) en lugar de repetir valores hexadecimales. Así el tema se puede
   retocar desde un solo sitio.
6. **Cuida el contraste** en textos, foco y estados `:disabled`. El foco usa
   `--color-acento`; si tu paleta es clara, asegúrate de que se vea.
7. **Prueba los tres tamaños de interacción**: escritorio (>900px), móvil
   (≤900px) y el PNG exportado.
8. **No uses `!important`** salvo para una excepción muy justificada; rompe la
   capacidad de otros temas de sobrescribir.
9. **No cambies `#root`, `header`, `aside` ni `main`** sin probar el layout;
   son la columna vertebral del grid.
10. **Mantén el nombre del archivo** `theme-<id>.css` y el `id` igual al valor
    de `data-theme`.

### Cómo decidir entre paleta y estructura

| Quieres… | Configuración |
| --- | --- |
| Cambiar colores, sombras, bordes y fuentes manteniendo el layout neobrutalista. | `estilo` omitido + `:root[data-theme="id"]`. |
| Reutilizar la estética minimalista con otra paleta. | `estilo: 'minimal'` + `:root[data-theme="id"]`. |
| Crear una estética completamente nueva. | `estilo: 'id'` + `:root[data-estilo="id"]` y, si aplica, `:root[data-theme="id"]`. |

El rayado cebra de la tabla es el único caso donde el tema suele bastar con un
token: la regla estructural ya existe en `index.css`, así que solo redefine
`--color-fila-alternada` (más claro u oscuro según tu fondo) si el valor
derivado de `--color-texto` no te convence. No dupliques la regla
`tbody tr:nth-child(even) td:not(.conflicto)` en tu tema.

---

## 11. Plantilla completa de un tema

Ejemplo de un tema con paleta propia y estructura propia. Cópialo, cambia
`candy` por tu `id` y ajusta los valores.

```css
/* src/themes/theme-candy.css
   Tema "Candy": paleta pastel + estructura suave.
   Se importa después de index.css en src/main.jsx. */

/* ---------- Paleta ---------- */

:root[data-theme="candy"] {
  --color-fondo: #fff5f8;
  --color-superficie: #ffffff;
  --color-texto: #3b2b33;
  --color-borde: #f0c4d4;
  --color-menos: #8a707a;
  --color-primario: #ffd1e0;
  --color-primario-oscuro: #ffb3cc;
  --color-acento: #ff7aa8;
  --color-cielo: #e8f4ff;
  --color-lima: #e9fbe8;
  --color-fila-alternada: color-mix(in srgb, var(--color-texto) 4%, transparent);
  --color-conflicto: #e05a6d;
  --color-conflicto-fondo: #fff0f2;
  --color-conflicto-oscuro: #b83a4c;
  --color-conflicto-calido: #f2a65a;
  --color-conflicto-borde: #f6c2ca;
  --color-conflicto-brillo: rgba(224, 90, 109, 0.18);
  --color-conflicto-brillo-calido: rgba(242, 166, 90, 0.18);

  /* Tokens propios, opcionales. */
  --superficie-suave: #fff0f5;
  --superficie-hover: #ffe4ee;
  --borde-fuerte: #e6a9bf;
  --fondo-etiqueta: rgba(59, 43, 51, 0.06);
  --tab-activa-fondo: #ffe4ee;
  --tab-activa-borde: #e6a9bf;
  --hover-suave: rgba(59, 43, 51, 0.06);
  --hover-medio: rgba(59, 43, 51, 0.1);
  --seleccion: rgba(255, 122, 168, 0.28);
  --scroll-thumb: #f0c4d4;
  --scroll-thumb-hover: #e6a9bf;
  --velo: rgba(59, 43, 51, 0.32);
  --sombra-modal: 0 18px 48px rgba(59, 43, 51, 0.16);
  --sombra-lateral: 0 -8px 32px rgba(59, 43, 51, 0.14);
  --sombra-toggle: 0 4px 16px rgba(59, 43, 51, 0.18);
  --boton-fondo: #ff7aa8;
  --boton-texto: #ffffff;
  --boton-hover: #f06292;
}

/* ---------- Estructura y componentes ---------- */

:root[data-estilo="candy"] {
  --fuente: "Space Grotesk", system-ui, sans-serif;
  --fuente-titulo: "Archivo Black", var(--fuente);

  --borde: 2px solid var(--color-borde);
  --borde-grueso: 2px solid var(--borde-fuerte);
  --sombra: 0 6px 18px rgba(255, 122, 168, 0.18);
  --sombra-sm: 0 3px 10px rgba(255, 122, 168, 0.14);

  --radio: 14px;
  --radio-sm: 10px;
}

:root[data-estilo="candy"] body {
  background-color: var(--color-fondo);
  background-image: none;
}

:root[data-estilo="candy"] ::selection {
  background: var(--seleccion);
}

/* Scrollbar suave. */
:root[data-estilo="candy"] ::-webkit-scrollbar-thumb {
  background: var(--scroll-thumb);
  border: 2px solid var(--color-fondo);
  border-radius: 999px;
}

:root[data-estilo="candy"] ::-webkit-scrollbar-thumb:hover {
  background: var(--scroll-thumb-hover);
}

/* Cabecera y paneles. */
:root[data-estilo="candy"] header,
:root[data-estilo="candy"] aside,
:root[data-estilo="candy"] main {
  border-radius: var(--radio);
  box-shadow: var(--sombra);
}

:root[data-estilo="candy"] .header-icono {
  border-radius: var(--radio-sm);
  box-shadow: var(--sombra-sm);
}

/* Pestañas. */
:root[data-estilo="candy"] .tab-horario,
:root[data-estilo="candy"] .tab-flecha,
:root[data-estilo="candy"] .tab-nueva {
  border-radius: var(--radio-sm);
  box-shadow: var(--sombra-sm);
}

:root[data-estilo="candy"] .tab-horario.activa {
  background: var(--tab-activa-fondo);
  border-color: var(--tab-activa-borde);
}

/* Lista de materias. */
:root[data-estilo="candy"] .item-materia {
  border-radius: var(--radio-sm);
  box-shadow: var(--sombra-sm);
}

:root[data-estilo="candy"] .item-materia:hover:not(:disabled) {
  background: var(--superficie-hover);
}

:root[data-estilo="candy"] .item-materia:disabled {
  background: var(--superficie-suave);
  color: var(--color-menos);
}

/* Tabla. */
:root[data-estilo="candy"] .tabla-horario th,
:root[data-estilo="candy"] .tabla-horario td {
  border-color: var(--color-borde);
}

:root[data-estilo="candy"] .item-horario {
  background: color-mix(
    in srgb,
    var(--item-color, var(--color-primario)) 14%,
    var(--color-superficie)
  );
  border: 1px solid
    color-mix(
      in srgb,
      var(--item-color, var(--color-primario)) 32%,
      var(--color-superficie)
    );
  border-left: 4px solid var(--item-color, var(--color-primario));
  border-radius: 6px;
  box-shadow: none;
  color: var(--color-texto);
  text-shadow: none;
}

:root[data-estilo="candy"] .item-horario.conflicto {
  background: var(--color-conflicto-fondo);
  border-color: var(--color-conflicto-borde);
  border-left-color: var(--color-conflicto);
  color: var(--color-conflicto-oscuro);
  animation: none;
}

/* Modales. */
:root[data-estilo="candy"] .modal-fondo {
  background: var(--velo);
}

:root[data-estilo="candy"] .modal {
  border-radius: var(--radio);
  box-shadow: var(--sombra-modal);
}

:root[data-estilo="candy"] .modal-cabecera {
  background: var(--color-superficie);
  border-bottom: 1px solid var(--color-borde);
}

:root[data-estilo="candy"] .modal-contenido .campo input,
:root[data-estilo="candy"] .importar textarea,
:root[data-estilo="candy"] .ajustes-select {
  border-radius: var(--radio-sm);
  border: 1px solid var(--color-borde);
  background: var(--color-superficie);
  color: var(--color-texto);
}

/* Botones del inicio. */
:root[data-estilo="candy"] .inicio-boton {
  border-radius: var(--radio);
  box-shadow: var(--sombra-sm);
}

:root[data-estilo="candy"] .inicio-boton-principal {
  background: var(--boton-fondo);
  border-color: var(--boton-fondo);
  color: var(--boton-texto);
}

/* Ajustes y selector de tema. */
:root[data-estilo="candy"] .ajustes-boton,
:root[data-estilo="candy"] .importar-archivo label {
  border-radius: var(--radio-sm);
  box-shadow: var(--sombra-sm);
}

/* Móvil. */
@media (max-width: 900px) {
  :root[data-estilo="candy"] .aside-toggle {
    background: var(--boton-fondo);
    border-radius: 999px;
    color: var(--boton-texto);
    box-shadow: var(--sombra-toggle);
  }

  :root[data-estilo="candy"] aside {
    border-radius: 18px 18px 0 0;
    box-shadow: var(--sombra-lateral);
  }

  :root[data-estilo="candy"] .aside-fade {
    background: linear-gradient(to top, var(--superficie-suave), transparent);
  }
}

/* Exportación a PNG. */
:root[data-estilo="candy"] .horario-export .item-horario.conflicto {
  animation: none;
}

@media (prefers-reduced-motion: reduce) {
  :root[data-estilo="candy"] .theme-picker-opcion,
  :root[data-estilo="candy"] .inicio-marca,
  :root[data-estilo="candy"] .inicio-acciones,
  :root[data-estilo="candy"] .inicio-aviso {
    animation: none;
  }
}
```

---

## 12. Checklist de verificación

Antes de dar por terminado un tema:

- [ ] El `id` es único, en minúsculas y sin espacios.
- [ ] El tema aparece en `TEMAS` y tiene entrada en `ESTILOS_VISTA_TEMA`.
- [ ] El archivo se importa en `main.jsx` **después** de `index.css`.
- [ ] Se puede seleccionar desde la pantalla de inicio y desde **Ajustes**.
- [ ] Al recargar, el tema se conserva (`localStorage`).
- [ ] Volver a `default` quita los atributos `data-theme` y `data-estilo`.
- [ ] Se ven bien `header`, `aside`, `main` y las pestañas en escritorio.
- [ ] En móvil (≤900px) la hoja inferior, la manija y el botón flotante se ven
      correctamente.
- [ ] Los estados `:hover`, `:active`, `:disabled` y `:focus-visible` son
      visibles y coherentes.
- [ ] Las celdas e ítems en conflicto se distinguen con y sin animación
      (`prefers-reduced-motion`).
- [ ] Las filas pares del horario se distinguen ligeramente y las celdas en
      conflicto conservan su fondo de alerta por encima del rayado.
- [ ] Los modales, formularios, selector de color, importador, “Acerca de” y
      novedades mantienen buen contraste.
- [ ] La exportación a PNG conserva el fondo y la cabecera.
- [ ] `pnpm lint` pasa sin errores.

---

## Referencias rápidas

- Tokens base y componentes: `src/index.css`
- Ejemplo de tema completo: `src/themes/theme-minimal.css`
- Registro de temas y vista previa: `src/constants/themes.js`
- Paleta de colores de materias: `src/constants/paletas.js`
- Selector de tema: `src/components/HorarioThemeSelector/index.jsx`
- Modal de ajustes: `src/components/HorarioAjustes/index.jsx`
- Exportación a imagen: `src/utils/exportarHorario.js`
