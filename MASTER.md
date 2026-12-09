# Sistema de diseño del portafolio

Fuente única de las decisiones visuales. Toda medida, color, letra y duración que use una página
sale de acá. Hay dos versiones del sitio, aprobadas las dos:

- **A, «Placa»**: rediseño entero.
- **B, «Mesa»**: el estilo que ya tenía el portafolio, con lo nuevo sumado.

Las dos comparten contenido y estructura de páginas (`_armado/contenido.mjs`). Cambia la capa visual.

## Estructura (las dos versiones)

| Página | Ruta | Qué suma |
|---|---|---|
| Inicio | `/` | Quién soy, qué está andando, dónde estudio, los proyectos destacados y el contacto |
| Proyectos | `/proyectos/` | Los 8 proyectos con filtros por tipo |
| Un proyecto | `/proyectos/<nombre>/` | Qué es, qué hice, con qué, capturas y links |
| Recorrido | `/recorrido/` | 2020 a 2027 año por año, la pasantía, lo que sé hacer y los idiomas |
| Formación | `/formacion/` | Dónde estudié y estudio, y los 8 certificados con visor |

El contacto (LinkedIn y GitHub) está en el pie de todas las páginas.

---

## Versión A, «Placa»

**Tesis visual.** Tu trabajo como una placa armada y andando: fondo marfil de protoboard, pistas
de cobre que unen los años con lo que hiciste, LEDs que dicen qué está funcionando, cables de
colores para cada tipo de proyecto, y una sola letra, Archivo: ancha para el nombre como lo
grabado en un equipo, angosta para las etiquetas como la serigrafía de una placa.

**Primer pantallazo.** Nombre, una frase y el estado de los estudios con su LED; al lado, A Punto,
Saldado y Ambientes como módulos con su captura real, el LED verde y su dirección. En el celular
los tres módulos van en filas (captura a la izquierda, nombre, LED y dirección a la derecha).

**Tesis de interacción.** Seco y preciso, como un aparato que responde: 120 a 320 ms con una sola
curva de salida; con el mouse encima el módulo sube 2 px y su LED se aviva; los links se subrayan
en cobre de izquierda a derecha; al bajar, lo único que se mueve es la corriente del recorrido; al
abrir un proyecto su imagen pasa a la página nueva en 320 ms. Prohibido: parallax, rebotes, nada
infinito, luz que siga al mouse, vidrio esmerilado, contenido escondido hasta que bajás.

**El movimiento principal: la corriente.** En Recorrido, al bajar, el cobre llena la pista de 2020
a 2027 y el LED de cada año se prende cuando la corriente llega (animación ligada al scroll). Sin
soporte, sin JavaScript o con «reducir movimiento»: pista llena y LEDs prendidos, todo visible.

**Patrones permitidos.** Pistas de cobre; brillo corto en los LEDs de estado (difuminado de 6 a
8 px, solo ahí); fila de pines arriba de cada módulo; etiquetas en Archivo angosta mayúscula;
fondo marfil liso (es el plástico de la protoboard). Los LEDs informan un estado real: verde,
terminado o andando; ámbar, en curso; apagado, lo que viene.

### Color

| Token | Claro | Oscuro | Trabajo |
|---|---|---|---|
| `--placa` | `#F1EFE8` | `#14171B` | Fondo de la página |
| `--modulo` | `#FBFAF5` | `#1C2026` | Superficie de módulos, barra, visor |
| `--tinta` | `#1C2127` | `#ECE8DF` | Texto principal (14,1:1 / 14,7:1) |
| `--tinta-2` | `#4E5761` | `#A9AFB6` | Texto secundario (6,4:1 / 8,1:1) |
| `--linea` | `#D8D3C6` | `#2E333A` | Bordes y separadores |
| `--cobre` | `#A4511D` | `#E08A4F` | Acción: botones, links, foco, la pista (4,8:1 / 6,8:1) |
| `--cobre-hondo` | `#833E12` | `#F0A472` | Acción con el mouse encima o apretada |
| `--cobre-suave` | `#F3E2D3` | `#3A2A1F` | Fondo de un filtro elegido |
| `--sobre-cobre` | `#FFFFFF` | `#1A130D` | Texto sobre cobre |
| `--led-verde` | `#1E9E4A` | `#3DDC74` | Señal: terminado o andando (solo marca) |
| `--led-ambar` | `#D98E04` | `#F5B53A` | Señal: en curso (solo marca) |
| `--led-off` | `#A3A79F` | `#4C525A` | Señal: lo que viene (solo marca) |
| `--cable-web` | `#2F5FD0` | `#6C93F0` | Tipo: apps web |
| `--cable-hard` | `#D2392B` | `#F0675A` | Tipo: hardware e IoT |
| `--cable-ia` | `#D9A400` | `#F2C531` | Tipo: inteligencia artificial |
| `--cable-juego` | `#7A4CC2` | `#A580E8` | Tipo: juegos |
| `--cable-gestion` | `#2A2E33` | `#C9CDD2` | Tipo: gestión |

Reglas: el cobre es lo único que se toca. Los LEDs solo dicen estado y siempre van con su texto al
lado («Andando», «En curso», «Próximo»). Los cables solo marcan tipo (una franja de 4 px o un punto
de 8 px), nunca como fondo grande ni como color de texto. Estudios, cursos y pasantía llevan punto
gris (`--tinta-2`).

### Letra

Archivo (Google Fonts, variable: ancho 62 a 125, peso 100 a 900), cargada con `display=swap` y
de respaldo `"Arial Narrow", Arial, sans-serif`. Por qué Archivo: nació para textos técnicos y
cambia de ancho sin cambiar de familia, así el nombre y las etiquetas salen de la misma letra.
Cifras tabulares (`tnum`) en los números: sin verificar en el archivo de la fuente.

| Token | Tamaño | Ancho | Peso | Interlineado | Uso |
|---|---|---|---|---|---|
| `--t-nombre` | `clamp(2.6rem, 6.4vw, 5rem)` | 125 | 800 | .95 | El nombre en Inicio |
| `--t-titulo` | `clamp(2.2rem, 4.8vw, 3.6rem)` | 125 | 800 | 1 | Título de cada página |
| `--t-h2` | `clamp(1.6rem, 2.8vw, 2.25rem)` | 112 | 700 | 1.05 | Secciones |
| `--t-h3` | `1.25rem` | 112 | 700 | 1.15 | Módulos, años |
| `--t-cuerpo` | `1.0625rem` | 100 | 400 | 1.6 | Texto |
| `--t-chico` | `.9375rem` | 100 | 400 | 1.5 | Texto secundario |
| `--t-etiqueta` | `.75rem` | 75 | 600 | 1.2 | Serigrafía: mayúscula, espaciado .07em |

### Espacio y grilla

Paso de 8 px. `--e-1` 4, `--e-2` 8, `--e-3` 12, `--e-4` 16, `--e-5` 24, `--e-6` 32, `--e-7` 48,
`--e-8` 64, `--e-9` 96 px. Página de 12 columnas, `--ancho` 1180 px, 24 px entre columnas,
`--lado` `clamp(16px, 4vw, 40px)`. Texto corrido a `--medida` 62ch. Una grilla de módulos toma
el ancho de la página; un párrafo nunca.

### Bordes, sombras y capas

Radios: `--r-1` 4 px (etiquetas, filtros), `--r-2` 6 px (módulos, botones, visor), LEDs redondos.
Sombras: `--s-1` reposo de módulo, `--s-2` módulo con el mouse encima, `--s-3` visor. Capas:
barra 20, visor 50.

### Movimiento

`--rapido` 120 ms (botón, link), `--medio` 200 ms (módulo, LED, filtro), `--lento` 320 ms (pasar
de página). Curva `--salida` `cubic-bezier(.2, .7, .2, 1)`. La corriente no tiene duración: la
maneja el scroll. Sin retrasos escalonados.

### Componentes

- **Botón**: cobre lleno, 44 px de alto mínimo, radio 6. Estados: normal, mouse encima
  (`--cobre-hondo`), foco (contorno cobre de 2 px separado 3 px), apretado (baja 1 px),
  desactivado (fondo `--linea`, texto `--tinta-2`). Variante con borde sobre `--modulo`.
- **Link**: cobre; con el mouse encima se subraya de izquierda a derecha en `--medio`.
- **Módulo**: tarjeta de proyecto. Franja de cable arriba, fila de pines, captura 16:10, nombre,
  LED con su texto y la dirección en serigrafía.
- **LED**: 10 px, estado real con texto al lado.
- **Filtro**: botón con `aria-pressed`; elegido: fondo `--cobre-suave` y punto del cable.
- **Visor**: `<dialog>` para certificados y capturas.

---

## Versión B, «Mesa»

**Tesis visual.** El escritorio con luz de día que ya tenía el portafolio, sin cambiar su
identidad: mismos colores apagados (índigo grisáceo, salvia, arena y arcilla), mismo logo ‹JM›,
Bricolage Grotesque para títulos e Instrument Sans para leer, la mesa de capturas en la portada,
ahora con Ambientes, y un recorrido donde el año queda fijo al costado mientras bajás.

**Tesis de interacción.** Queda el movimiento de nivel C (la mesa que se reparte, la inclinación
y la luz que siguen al mouse, las apariciones al bajar, los números que cuentan, el visor que
crece). Se ordenan las duraciones en cuatro y se suman el paso entre páginas (300 ms) y el año fijo.

**El movimiento principal: el año fijo.** En Recorrido, el año grande queda quieto al costado y
cambia al pasar al siguiente (300 ms); debajo se suman proyectos, cursos y meses de pasantía hasta
ese año. Sin JavaScript o con «reducir movimiento»: cada año muestra su título y sus totales en
el lugar, sin año fijo.

**Patrones permitidos (de la marca, se mantienen).** Luz difusa del fondo; luz y reflejo que
siguen al mouse en la mesa y las tarjetas; paneles de vidrio esmerilado; papel del certificado.

### Tokens que se mantienen

Los de `assets/css/estilos.css`, sin cambiar nombres ni valores: `--fondo`, `--panel`,
`--panel-borde`, `--tarjeta`, `--tinta`, `--tinta-2`, `--linea`, `--acento`, `--acento-hondo`,
`--sobre-acento`, `--acento-suave`, `--acento-texto`, `--salvia`, `--arena`, `--arcilla`,
`--azul`, `--papel`, `--luz-1` a `--luz-4`, `--sombra-suave`, `--sombra-foto`, `--ancho`,
`--lado`, `--titulo`, `--texto`, `--entrar`, `--rebote`.

### Tokens nuevos

| Token | Valor | Uso |
|---|---|---|
| `--d-1` | 150 ms | Color de botones y links |
| `--d-2` | 300 ms | Tarjetas, año fijo, paso entre páginas |
| `--d-3` | 600 ms | Apariciones al bajar, números que cuentan |
| `--d-4` | 900 ms | Mesa que se reparte, dibujo de la línea |
| `--paso` | 80 ms | Retraso entre elementos que aparecen en fila |

---

## Dials usados para consultar el dataset (solo A)

- Variance 5: «módulos en una página de 12 columnas».
- Motion 3: «seco y preciso, 120 a 320 ms; al bajar solo se mueve la corriente».
- Density 5: «12 columnas, paso de 8 px, renglones de 62 caracteres».

Del dataset se tomó: objetivos táctiles de 44 px, 150 a 300 ms para microinteracciones, filtros por
categoría. Se descartó: paleta monocroma con azul eléctrico, JetBrains Mono con IBM Plex
(monoespaciada, estilo hacker), vidrio esmerilado, botones con degradé, punto de estado que
late, resortes.
