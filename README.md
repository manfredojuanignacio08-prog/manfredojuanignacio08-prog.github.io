# Portafolio de Juan Ignacio Manfredo

Sitio personal publicado en **https://manfredojuanignacio08-prog.github.io/**.

Muestra mis proyectos (A Punto, Saldado, Ambientes, Empires of the Jade Dragon, el Control de
Inserción de Trama, EcoSmart, Quantum y el análisis de proyectos), dónde estudio (la tecnicatura,
Hacking Ético en la UTN y el ingreso a la UTN FRBA en 2027), los ocho cursos con certificado, la
pasantía, mi recorrido desde 2020 y cómo contactarme. Es un sitio estático: HTML, CSS y
JavaScript, sin dependencias.

Páginas: Inicio, Proyectos (con filtros), una página por proyecto, Recorrido y Formación.
Cada proyecto enlaza a su propio mapa en https://mapas.probalo.workers.dev/

## Cómo está hecho

Las páginas no se escriben a mano: las arma un generador con Node.js a partir de un solo archivo
de contenido. El generador está en un repositorio aparte y este repositorio guarda solo el sitio
terminado.

```
index.html, proyectos/, recorrido/, formacion/   Las páginas
assets/css/   estilos.css y paginas.css
assets/js/    main.js: la mesa de capturas, los números que cuentan, el año fijo de Recorrido y el visor
assets/img/   Capturas, certificados (cert/ y cert/min/), íconos e imagen para compartir
b/            Redirecciones: los links viejos a /b/ llevan a la misma página en la raíz
```

Todo el movimiento usa lo que trae el navegador, sin librerías. Con «reducir movimiento»
activado, las páginas aparecen completas y quietas.

## Publicación

GitHub Pages publica la rama `main` tal como está (el archivo `.nojekyll` evita el paso de
Jekyll). En **Settings → Pages** la fuente es *Deploy from a branch*, `main`, carpeta `/ (root)`.

El sitio puede aparecer en Google y en los demás buscadores: `robots.txt` los deja pasar y les
indica el mapa del sitio (`sitemap.xml`). No está dado de alta en Google Search Console.
Las páginas de `b/` son solo redirecciones y no se indexan.
