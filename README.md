# Portafolio de Juan Ignacio Manfredo

Sitio personal publicado en **https://manfredojuanignacio08-prog.github.io/**.

Muestra mis proyectos (A Punto, Saldado, Empires of the Jade Dragon, el Control de Inserción de
Trama, EcoSmart, Quantum y el análisis de proyectos), dónde estudio, los cursos que terminé con su
certificado (y el ingreso a la UTN FRBA en 2027), mi recorrido desde 2020 y cómo contactarme.
Es un sitio estático: HTML, CSS y JavaScript, sin dependencias ni paso de compilación.

## Estructura

```
index.html              La página
assets/css/estilos.css  Colores, letras y diseño (claro y oscuro)
assets/js/main.js       Los filtros, el visor, el modo oscuro y el movimiento de la página
assets/img/             Capturas de los proyectos, la imagen para compartir (og.png) y el ícono
assets/img/cert/        Los certificados (1400 px de ancho) y en min/ sus miniaturas (640 px)
```

## Movimiento

Al abrir, el título se descubre y las capturas de la portada caen sobre la mesa una por una. Con el
mouse, las capturas se inclinan y la luz las sigue; las tarjetas se iluminan donde está el puntero.
Al bajar, cada parte aparece, los números cuentan, una línea fina bajo la barra marca el avance y el
recorrido se dibuja año por año. Los certificados y las capturas del juego crecen desde su miniatura
al abrirlos. Todo usa lo que trae el navegador (CSS, View Transitions e IntersectionObserver), sin
librerías. Si el equipo tiene activado «reducir movimiento», la página aparece completa y quieta.

## Cómo sumar un proyecto

1. Guardar una captura en `assets/img/` (JPG de 960 × 600 px).
2. Copiar un bloque `<article class="proyecto">` de `index.html`, cambiar la imagen, el texto y los
   enlaces, y poner en `data-cat` sus categorías (`hardware`, `web`, `juegos`, `ia`, `gestion`).
3. Actualizar el número de cada filtro en los botones de arriba de la grilla.

La grilla tiene seis columnas: una tarjeta común ocupa dos y una con la clase `grande`, tres.

## Cómo sumar un certificado

1. Guardar el certificado como JPG en `assets/img/cert/` (1400 px de ancho) y una copia de 640 px
   en `assets/img/cert/min/`, con el mismo nombre. **Antes, tapar el DNI y cualquier dato personal.**
2. Copiar un `<li>` de la lista `certs` de `index.html` y cambiar la imagen, el título, la
   institución, la fecha y el número de `data-i` (el orden en la lista, desde 0).

## Publicación

GitHub Pages publica la rama `main` tal como está. El repositorio tiene que ser público
(o la cuenta tener GitHub Pro) y en **Settings → Pages** la fuente es *Deploy from a branch*,
`main`, carpeta `/ (root)`.
