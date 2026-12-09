# Portafolio de Juan Ignacio Manfredo

Sitio personal publicado en **https://manfredojuanignacio08-prog.github.io/**.

Muestra mis proyectos (A Punto, Saldado, Ambientes, Empires of the Jade Dragon, el Control de
Inserción de Trama, EcoSmart, Quantum y el análisis de proyectos), dónde estudio (la tecnicatura,
Hacking Ético en la UTN y el ingreso a la UTN FRBA en 2027), los ocho cursos con certificado, la
pasantía, mi recorrido desde 2020 y cómo contactarme. Es un sitio estático: HTML, CSS y
JavaScript, sin dependencias.

## Dos versiones

| Versión | Dirección | Idea |
|---|---|---|
| **A, «Placa»** | [/](https://manfredojuanignacio08-prog.github.io/) | El trabajo como una placa armada y andando: fondo marfil, pistas de cobre, LEDs que dicen qué está funcionando y cables de colores por tipo de proyecto. Letra Archivo. |
| **B, «Mesa»** | [/b/](https://manfredojuanignacio08-prog.github.io/b/) | El escritorio con luz de día de antes: colores apagados, el logo ‹JM›, Bricolage Grotesque e Instrument Sans y la mesa de capturas. |

Las dos tienen las mismas páginas: Inicio, Proyectos (con filtros), una página por proyecto,
Recorrido y Formación. Las decisiones de diseño (colores, letras, medidas y movimiento) están en
[`MASTER.md`](MASTER.md).

## Cómo se arma

Las páginas no se escriben a mano: salen de un solo contenido y una plantilla por versión.

```
_armado/contenido.mjs   Todo el contenido: proyectos, estudios, cursos, pasantía y recorrido
_armado/a.mjs           Plantillas de la versión A
_armado/b.mjs           Plantillas de la versión B
_armado/armar.mjs       Escribe las páginas
assets/a/               Versión A: tokens.css, estilos.css, main.js e íconos
assets/css/, assets/js/ Versión B: estilos.css (el de siempre), paginas.css y main.js
assets/img/             Capturas, la imagen para compartir (og.png para A, og-b.png para B) e íconos
assets/img/cert/        Los certificados (1400 px) y en min/ sus miniaturas (640 px)
```

Después de cambiar algo en `_armado/`, volver a armar el sitio con Node.js:

```
node _armado/armar.mjs a     # A en la raíz y B en /b/ (así está publicado)
node _armado/armar.mjs       # A en /a/ y B en /b/, para compararlas
```

## Movimiento

- **A:** seco y preciso (120 a 320 ms). En Recorrido, al bajar, el cobre llena la pista de 2020 a
  2026 y el LED de cada año se prende cuando la corriente llega; 2027 queda punteado, porque viene.
- **B:** la mesa que se reparte al abrir, las capturas y la luz que siguen al mouse, las partes que
  aparecen al bajar y los números que cuentan. En Recorrido, el año queda fijo al costado y debajo
  se suman los proyectos, cursos y meses de pasantía hasta ese año.
- **Las dos:** al tocar un proyecto, su captura viaja hasta su página (View Transitions); los
  certificados y las capturas se abren en un visor.

Todo usa lo que trae el navegador, sin librerías. Con «reducir movimiento» activado, las páginas
aparecen completas y quietas.

## Cómo sumar un proyecto

1. Guardar una captura en `assets/img/` (JPG de 960 × 600 px).
2. Agregar el proyecto en `proyectos` de `_armado/contenido.mjs`, con sus categorías (`web`,
   `hardware`, `juegos`, `ia`, `gestion`), el color de su cable, los textos y los links.
3. Volver a armar el sitio. Los filtros, los totales y el recorrido se actualizan solos.

## Cómo sumar un certificado

1. Guardar el certificado como JPG en `assets/img/cert/` (1400 px de ancho) y una copia de 640 px
   en `assets/img/cert/min/`, con el mismo nombre. **Antes, tapar el DNI y cualquier dato personal.**
2. Agregarlo en `cursos` de `_armado/contenido.mjs` y volver a armar el sitio.

## Publicación

GitHub Pages publica la rama `main` tal como está (el archivo `.nojekyll` evita el paso de
Jekyll). En **Settings → Pages** la fuente es *Deploy from a branch*, `main`, carpeta `/ (root)`.

Por ahora el sitio se ve solo con el link: cada página lleva `<meta name="robots" content="noindex,
nofollow">` para que Google y los demás buscadores no la muestren. Para volver a aparecer en
buscadores, borrar esa línea de `metas()` en `_armado/comun.mjs` y volver a armar el sitio.
