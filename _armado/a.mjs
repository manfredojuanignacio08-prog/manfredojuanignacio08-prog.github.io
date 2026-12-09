// Versión A, «Placa»: plantillas de las páginas.
import { esc, rutas, iconos, scriptTema, metas, contarCategorias } from './comun.mjs';
import { simboloChip } from './logo-a.mjs';
import { persona, estudios, proyectos, categorias, cursos, recorrido, totales, saberes, idiomas, acumulado } from './contenido.mjs';

const canonica = (carpeta, ruta) => persona.sitio + (carpeta ? carpeta + '/' : '') + ruta;

const LED = { terminado: 'verde', 'en-curso': 'ambar', proximo: 'off' };
const porSlug = Object.fromEntries(proyectos.map((p) => [p.slug, p]));

// ── piezas ──

function led(estado, texto) {
  const clase = LED[estado] || 'verde';
  return `<span class="led ${clase}${clase === 'off' ? '' : ' on'}" aria-hidden="true"></span>${texto ? `<span>${esc(texto)}</span>` : ''}`;
}

function captura(p, r, { eager = false, nombreTransicion = true } = {}) {
  if (!p.img) {
    return `<span class="modulo-foto codigo" aria-hidden="true"><code>${p.codigo.map((l) => esc(l) || ' ').join('\n')}</code></span>`;
  }
  const vt = nombreTransicion ? ` style="view-transition-name: cap-${p.slug}"` : '';
  return `<span class="modulo-foto"><img src="${r.img(p.img.src)}" width="${p.img.w}" height="${p.img.h}" alt=""${eager ? '' : ' loading="lazy"'} decoding="async"${vt}></span>`;
}

function modulo(p, r, { fila = false, eager = false, largo = false } = {}) {
  return `<a class="modulo${fila ? ' fila' : ''}${largo ? ' largo' : ''}" href="${r.pagina(`proyectos/${p.slug}/`)}" style="--c: var(--cable-${p.cable})">
          ${captura(p, r, { eager })}
          <span class="modulo-pie">
            ${largo ? `<span class="serig">${esc(p.tipo)}, ${p.anio}</span>` : ''}
            <h3 class="modulo-nombre">${esc(p.nombre)}</h3>
            <span class="modulo-texto">${esc(largo ? p.resumen : p.corto)}</span>
            <span class="estado-led">${led('terminado', p.estado)}</span>
            <span class="serig">${esc(p.host)}</span>
          </span>
        </a>`;
}

function barra(r, actual) {
  const links = [
    ['proyectos', 'Proyectos', 'proyectos/'],
    ['recorrido', 'Recorrido', 'recorrido/'],
    ['formacion', 'Formación', 'formacion/'],
  ];
  return `<header class="barra">
  <nav class="barra-in" aria-label="Principal">
    <a class="marca" href="${r.pagina('')}" aria-label="${esc(persona.nombre)}, inicio">
      <svg class="chip" aria-hidden="true"><use href="#i-chip"/></svg>
      <span>${esc(persona.nombre)}</span>
    </a>
    <ul class="barra-links">
      ${links.map(([id, t, href]) => `<li><a href="${r.pagina(href)}"${actual === id ? ' aria-current="page"' : ''}>${t}</a></li>`).join('\n      ')}
      <li><a href="#contacto">Contacto</a></li>
    </ul>
    <button class="tema" type="button" id="tema" aria-label="Cambiar a modo oscuro">
      <svg class="tema-luna" aria-hidden="true"><use href="#i-luna"/></svg>
      <svg class="tema-sol" aria-hidden="true"><use href="#i-sol"/></svg>
    </button>
  </nav>
</header>`;
}

function pie(r) {
  return `<footer class="pie" id="contacto">
  <div class="pie-in">
    <div class="pie-texto">
      <h2>Contacto</h2>
      <p>La forma más rápida de hablar conmigo es LinkedIn. En GitHub está el código de los proyectos.</p>
    </div>
    <ul class="pie-links">
      <li><a class="boton" href="${persona.linkedin}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-linkedin"/></svg>Escribime en LinkedIn</a></li>
      <li><a class="boton borde" href="${persona.github}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-github"/></svg>Ver mi GitHub</a></li>
    </ul>
  </div>
  <div class="pie-bajo">
    <p>© 2026 ${esc(persona.nombre)}</p>
    <nav aria-label="Páginas">
      <a href="${r.pagina('')}">Inicio</a>
      <a href="${r.pagina('proyectos/')}">Proyectos</a>
      <a href="${r.pagina('recorrido/')}">Recorrido</a>
      <a href="${r.pagina('formacion/')}">Formación</a>
    </nav>
  </div>
</footer>`;
}

function documento({ r, actual, titulo, descripcion, canonica, cuerpo, clase = '', visor = false }) {
  return `<!doctype html>
<html lang="es-AR">
<head>
${metas({ titulo, descripcion, canonica, imagen: persona.sitio + 'assets/img/og.png', colorClaro: '#F1EFE8', colorOscuro: '#14171B' })}
<link rel="icon" href="${r.asset('a/favicon.svg')}" type="image/svg+xml">
<link rel="icon" href="${r.asset('a/favicon-32.png')}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${r.asset('a/apple-touch-icon.png')}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,100..900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${r.asset('a/tokens.css')}">
<link rel="stylesheet" href="${r.asset('a/estilos.css')}">
<script>${scriptTema}</script>
</head>
<body${clase ? ` class="${clase}"` : ''}>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">${simboloChip}${iconos}
</svg>
<a class="saltar" href="#contenido">Ir al contenido</a>
${barra(r, actual)}
<main id="contenido">
${cuerpo}
</main>
${pie(r)}
${visor ? dialogoVisor : ''}
<script src="${r.asset('a/main.js')}" defer></script>
</body>
</html>
`;
}

// ── Inicio ──

export function inicio(carpeta) {
  const r = rutas('', carpeta);
  const apps = ['a-punto', 'saldado', 'ambientes'].map((s) => porSlug[s]);
  const otros = proyectos.filter((p) => !['a-punto', 'saldado', 'ambientes'].includes(p.slug));
  const anios = recorrido.filter((a) => a.anio);
  const emisores = [...new Set(cursos.map((c) => c.quien.split(',')[0]))];

  const cuerpo = `<section class="portada" aria-labelledby="nombre">
  <div class="portada-texto">
    <p class="serig rol">${esc(persona.rol)}, ${esc(persona.lugar)}</p>
    <h1 class="nombre" id="nombre">${esc(persona.nombre)}</h1>
    <p class="bajada">Hago software que se usa todos los días: apps para cocinar, dividir la cuenta y elegir dónde vivir, y aparatos con ESP32 que mueven cosas reales.</p>
    <ul class="estado" aria-label="Dónde estudio">
      ${estudios.map((e) => `<li>${led(e.estado)}<b>${esc(e.corto)}</b><span>${esc(e.estadoTexto)}</span></li>`).join('\n      ')}
    </ul>
    <p class="busco">${esc(persona.busco)}</p>
    <div class="acciones">
      <a class="boton" href="${r.pagina('proyectos/')}">Ver los proyectos<svg aria-hidden="true"><use href="#i-flecha"/></svg></a>
      <a class="boton borde" href="${persona.linkedin}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-linkedin"/></svg>LinkedIn</a>
      <a class="boton borde" href="${persona.github}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-github"/></svg>GitHub</a>
    </div>
  </div>
  <div class="placa" aria-labelledby="placa-t">
    <p class="serig placa-t" id="placa-t">Tres apps andando en línea</p>
    <ul class="placa-modulos">
      ${apps.map((p) => `<li>${modulo(p, r, { fila: true, eager: true })}</li>`).join('\n      ')}
    </ul>
  </div>
</section>

<ul class="numeros" aria-label="En números">
  <li><b>${totales.anios}</b><span>años de formación</span></li>
  <li><b>${totales.proyectos}</b><span>proyectos terminados</span></li>
  <li><b>${totales.cursos}</b><span>cursos con certificado</span></li>
  <li><b>${totales.mesesPasantia}</b><span>meses de pasantía</span></li>
</ul>

<section class="seccion" aria-labelledby="mas-t">
  <div class="seccion-cabeza">
    <h2 id="mas-t">Más proyectos</h2>
    <p>Hardware que se conecta al mundo real, un juego publicado, inteligencia artificial y análisis de proyectos.</p>
    <a class="link" href="${r.pagina('proyectos/')}">Ver los ${proyectos.length} con filtros</a>
  </div>
  <ul class="modulos">
    ${otros.map((p) => `<li>${modulo(p, r)}</li>`).join('\n    ')}
  </ul>
</section>

<section class="seccion" aria-labelledby="rec-t">
  <div class="seccion-cabeza">
    <h2 id="rec-t">Recorrido</h2>
    <p>De la primera clase de la técnica, en 2020, a la universidad en 2027.</p>
    <a class="link" href="${r.pagina('recorrido/')}">Ver el recorrido año por año</a>
  </div>
  <ol class="bus">
    ${anios.map((a) => `<li class="${a.proximo ? 'viene' : ''}">${led(a.proximo ? 'proximo' : 'terminado')}<b>${a.anio}</b><span>${esc(a.resumen)}</span></li>`).join('\n    ')}
  </ol>
</section>

<section class="seccion" aria-labelledby="for-t">
  <div class="seccion-cabeza">
    <h2 id="for-t">Formación</h2>
    <p>${cursos.length} cursos con certificado, de ${emisores.slice(0, -1).map(esc).join(', ')} y ${esc(emisores.at(-1))}.</p>
    <a class="link" href="${r.pagina('formacion/')}">Ver los certificados</a>
  </div>
  <ul class="certs-mini" aria-label="Algunos certificados">
    ${cursos.slice(0, 4).map((c) => `<li><a href="${r.pagina('formacion/')}"><img src="${r.img(`cert/min/${c.img}.jpg`)}" width="${c.w}" height="${c.h}" alt="" loading="lazy" decoding="async"><span>${esc(c.titulo)}</span><span class="serig">${esc(c.quien.split(',')[0])}</span></a></li>`).join('\n    ')}
  </ul>
</section>`;

  return {
    ruta: '',
    html: documento({
      r, actual: 'inicio',
      titulo: `${persona.nombre}, portafolio`,
      descripcion: 'Técnico en informática de Buenos Aires. Apps para todos los días, hardware con ESP32, un juego publicado e inteligencia artificial; hacking ético en la UTN y ocho cursos con certificado.',
      canonica: canonica(carpeta, ''),
      cuerpo,
      clase: 'p-inicio',
    }),
  };
}

// ── el visor de capturas y certificados ──
const dialogoVisor = `<dialog class="visor" id="visor" aria-labelledby="visor-txt">
  <figure>
    <img id="visor-img" src="data:," alt="">
    <figcaption id="visor-txt"></figcaption>
  </figure>
  <div class="visor-botones">
    <button type="button" class="boton borde" id="visor-ant">Anterior</button>
    <span class="serig" id="visor-n" aria-live="polite"></span>
    <button type="button" class="boton borde" id="visor-sig">Siguiente</button>
    <button type="button" class="boton" id="visor-cerrar">Cerrar</button>
  </div>
</dialog>`;

function cabezaPagina({ titulo, bajada, id = 'titulo' }) {
  return `<header class="cabeza">
  <h1 class="titulo" id="${id}">${esc(titulo)}</h1>
  <p class="cabeza-bajada">${bajada}</p>
</header>`;
}

// ── Proyectos ──

export { proyectosPagina as proyectos };

function proyectosPagina(carpeta) {
  const r = rutas('proyectos/', carpeta);
  const cats = contarCategorias(proyectos, categorias);
  const cuerpo = `${cabezaPagina({
    titulo: 'Proyectos',
    bajada: `${proyectos.length} proyectos terminados: apps que se usan todos los días, hardware conectado al mundo real, un juego publicado, inteligencia artificial y análisis de proyectos. Cada uno tiene su página con capturas y links.`,
  })}

<div class="filtros" role="group" aria-label="Filtrar proyectos por tipo" hidden>
  <button type="button" class="filtro" data-filtro="todos" aria-pressed="true">Todos <span>${proyectos.length}</span></button>
  ${cats.map((c) => `<button type="button" class="filtro" data-filtro="${c.id}" aria-pressed="false" style="--c: var(--cable-${c.cable})">${esc(c.nombre)} <span>${c.n}</span></button>`).join('\n  ')}
</div>
<p class="vh" id="filtro-estado" aria-live="polite"></p>

<ul class="modulos lista-proyectos">
  ${proyectos.map((p) => `<li data-cat="${p.cats.join(' ')}" style="view-transition-name: mod-${p.slug}">${modulo(p, r, { largo: true })}</li>`).join('\n  ')}
</ul>`;
  return {
    ruta: 'proyectos/',
    html: documento({
      r, actual: 'proyectos',
      titulo: `Proyectos, ${persona.nombre}`,
      descripcion: 'Los proyectos de Juan Ignacio Manfredo: A Punto, Saldado, Ambientes, Empires of the Jade Dragon, Control de Inserción de Trama, EcoSmart, Quantum y un análisis de proyectos.',
      canonica: canonica(carpeta, 'proyectos/'),
      cuerpo,
      clase: 'p-proyectos',
    }),
  };
}

// ── Una página por proyecto ──

function botonLink(l, i) {
  const clase = i === 0 ? 'boton' : 'boton borde';
  const icono = l.github ? '<svg aria-hidden="true"><use href="#i-github"/></svg>' : '';
  const flecha = l.github ? '' : '<svg aria-hidden="true"><use href="#i-afuera"/></svg>';
  return `<a class="${clase}" href="${l.url}" target="_blank" rel="noopener">${icono}${esc(l.texto)}${flecha}</a>`;
}

export function proyecto(carpeta) {
  return proyectos.map((p, i) => {
    const ruta = `proyectos/${p.slug}/`;
    const r = rutas(ruta, carpeta);
    const ant = proyectos[(i - 1 + proyectos.length) % proyectos.length];
    const sig = proyectos[(i + 1) % proyectos.length];
    const tags = p.cats.map((c) => categorias.find((x) => x.id === c).nombre);
    const imagen = p.img
      ? `<img src="${r.img(p.img.src)}" width="${p.img.w}" height="${p.img.h}" alt="${esc(p.capturas[0] ? p.capturas[0].alt : '')}" decoding="async" style="view-transition-name: cap-${p.slug}">`
      : `<code aria-label="Un fragmento del código de ${esc(p.nombre)}">${p.codigo.map((l) => esc(l) || ' ').join('\n')}</code>`;
    const galeria = p.capturas.length > 1 ? `
<section class="seccion" aria-labelledby="capturas-t">
  <div class="seccion-cabeza">
    <h2 id="capturas-t">Capturas</h2>
    <p>Tocá una para verla grande.</p>
  </div>
  <ul class="capturas" style="--cols: ${p.capturas.length % 3 === 0 ? 3 : p.capturas.length === 1 ? 1 : 2}">
    ${p.capturas.map((c, k) => `<li><button type="button" class="captura" data-visor="capturas"${p.cats.includes('juegos') ? ' data-tipo="juego"' : ''} data-src="${r.img(c.src)}" data-alt="${esc(c.alt)}" data-i="${k}" aria-label="Ver grande: ${esc(c.alt)}"><img src="${r.img(c.src)}" width="${c.w}" height="${c.h}" alt="" loading="lazy" decoding="async"></button></li>`).join('\n    ')}
  </ul>
</section>` : '';

    const cuerpo = `<nav class="miga" aria-label="Estás en">
  <a class="link" href="${r.pagina('proyectos/')}"><svg aria-hidden="true"><use href="#i-volver"/></svg>Todos los proyectos</a>
</nav>

<article class="ficha" style="--c: var(--cable-${p.cable})">
  <header class="ficha-cabeza">
    <div class="ficha-texto">
      <p class="serig">${esc(p.tipo)}, ${p.anio}</p>
      <h1 class="titulo">${esc(p.nombre)}</h1>
      <p class="cabeza-bajada">${esc(p.resumen)}</p>
      <p class="estado-led">${led('terminado', p.estado)}</p>
      <div class="acciones">
        ${p.links.map(botonLink).join('\n        ')}
      </div>
    </div>
    <figure class="ficha-imagen${p.img ? '' : ' codigo'}">
      ${imagen}
    </figure>
  </header>

  <div class="ficha-cuerpo">
    <div class="ficha-texto-largo">
      <h2>Qué es</h2>
      ${p.texto.map((t) => `<p>${esc(t)}</p>`).join('\n      ')}
    </div>
    <aside class="ficha-datos" aria-label="Datos del proyecto">
      <h2 class="serig">Qué tiene</h2>
      <ul class="pines">
        ${p.tiene.map((t) => `<li>${esc(t)}</li>`).join('\n        ')}
      </ul>
      <h2 class="serig">Con qué está hecho</h2>
      <ul class="tec">${p.tec.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
      <h2 class="serig">Tipo</h2>
      <p class="ficha-tipo">${tags.map(esc).join(', ')}</p>
    </aside>
  </div>
</article>
${galeria}

<nav class="vecinos" aria-label="Otros proyectos">
  <a class="vecino" href="${r.pagina(`proyectos/${ant.slug}/`)}"><span class="serig">Anterior</span><b>${esc(ant.nombre)}</b></a>
  <a class="vecino siguiente" href="${r.pagina(`proyectos/${sig.slug}/`)}"><span class="serig">Siguiente</span><b>${esc(sig.nombre)}</b></a>
</nav>`;

    return {
      ruta,
      html: documento({
        r, actual: 'proyectos',
        titulo: `${p.nombre}, un proyecto de ${persona.nombre}`,
        descripcion: p.resumen,
        canonica: canonica(carpeta, ruta),
        cuerpo,
        clase: 'p-proyecto',
        visor: p.capturas.length > 1,
      }),
    };
  });
}

// ── Recorrido: la corriente ──

const TIPO = { estudio: 'Estudio', trabajo: 'Pasantía', proyecto: 'Proyecto', curso: 'Cursos', proximo: 'Próximo' };

function itemRecorrido(it, r) {
  const color = it.tipo === 'proyecto' && it.slugs ? `var(--cable-${porSlug[it.slugs[0]].cable})` : 'var(--tinta-2)';
  const links = it.slugs ? `<span class="anio-links">${it.slugs.map((s) => `<a class="link" href="${r.pagina(`proyectos/${s}/`)}">${esc(porSlug[s].nombre)}</a>`).join('')}</span>` : '';
  return `<li style="--c: ${color}"><span class="tipo serig">${TIPO[it.tipo]}</span><p>${it.html}${links ? ' ' : ''}</p>${links}</li>`;
}

export function recorrido_pagina(carpeta) {
  const r = rutas('recorrido/', carpeta);
  const hechos = recorrido.filter((a) => !a.proximo);
  const viene = recorrido.filter((a) => a.proximo);
  const bloque = (a) => a.tramo
    ? `<li class="tramo"><p>${esc(a.tramo)}</p></li>`
    : `<li class="anio">
        <span class="led ${a.proximo ? 'off' : 'on'}" aria-hidden="true"></span>
        <h2 class="anio-n">${a.anio}</h2>
        <ul class="anio-items">
          ${a.items.map((it) => itemRecorrido(it, r)).join('\n          ')}
        </ul>
      </li>`;
  const ac = acumulado(2026);
  const cuerpo = `${cabezaPagina({
    titulo: 'Recorrido',
    bajada: `De la primera clase de la técnica, en 2020, a la universidad en 2027: estudios, la pasantía, los proyectos y los cursos, año por año. Hasta hoy suman ${ac.proyectos} proyectos, ${ac.cursos} cursos con certificado y ${ac.meses} meses de pasantía.`,
  })}

<ul class="leyenda" aria-label="Qué es cada cosa">
  <li><span class="led on" aria-hidden="true"></span>Hecho</li>
  <li><span class="led off" aria-hidden="true"></span>Lo que viene</li>
  ${categorias.map((c) => `<li style="--c: var(--cable-${c.cable})"><span class="punto" aria-hidden="true"></span>${esc(c.nombre)}</li>`).join('\n  ')}
</ul>

<div class="corriente">
  <ol class="corriente-hecho">
    ${hechos.map(bloque).join('\n    ')}
  </ol>
  <ol class="corriente-viene" aria-label="Lo que viene">
    ${viene.map(bloque).join('\n    ')}
  </ol>
</div>

<section class="seccion" aria-labelledby="sabe-t">
  <div class="seccion-cabeza">
    <h2 id="sabe-t">Lo que sé hacer</h2>
    <p>Lo que aprendí en la técnica, la pasantía y los proyectos.</p>
  </div>
  <ul class="saberes">
    ${saberes.map((s) => `<li><h3 class="serig">${esc(s.titulo)}</h3><p>${esc(s.texto)}</p></li>`).join('\n    ')}
  </ul>
  <p class="idiomas"><span class="serig">Idiomas</span> ${esc(idiomas)}</p>
</section>`;
  return {
    ruta: 'recorrido/',
    html: documento({
      r, actual: 'recorrido',
      titulo: `Recorrido, ${persona.nombre}`,
      descripcion: 'De 2020 a 2027: la tecnicatura en el Instituto Leonardo Murialdo, la pasantía, los proyectos, los cursos con certificado, Hacking Ético en la UTN y el ingreso a la UTN FRBA.',
      canonica: canonica(carpeta, 'recorrido/'),
      cuerpo,
      clase: 'p-recorrido',
    }),
  };
}
export { recorrido_pagina as recorrido };

// ── Formación ──

export function formacion(carpeta) {
  const r = rutas('formacion/', carpeta);
  const cuerpo = `${cabezaPagina({
    titulo: 'Formación',
    bajada: `Dónde estudié y estudio, y los ${cursos.length} cursos que terminé con certificado, de redes a ciberseguridad. Tocá un certificado para verlo entero.`,
  })}

<ul class="estudios">
  ${estudios.map((e) => `<li class="estudio">
    <p class="estado-led">${led(e.estado, e.estadoTexto)}</p>
    <h2 class="estudio-t">${esc(e.titulo)}</h2>
    <p class="serig">${esc(e.donde)}</p>
    <p class="estudio-d">${esc(e.detalle)}</p>
  </li>`).join('\n  ')}
</ul>

<section class="seccion" aria-labelledby="certs-t">
  <div class="seccion-cabeza">
    <h2 id="certs-t">Cursos con certificado</h2>
    <p>Del más nuevo al más viejo. Tocá uno para verlo entero.</p>
  </div>
  <ul class="certs">
    ${cursos.map((c) => {
      const dato = `${c.cuando}${c.horas ? `, ${c.horas} horas` : ''}`;
      const alt = `Certificado de ${c.titulo}, ${c.quien}, ${dato.toLowerCase()}.`;
      return `<li><button type="button" class="cert" data-visor="certs" data-src="${r.img(`cert/${c.img}.jpg`)}" data-alt="${esc(alt)}">
      <span class="cert-img"><img src="${r.img(`cert/min/${c.img}.jpg`)}" width="${c.w}" height="${c.h}" alt="" loading="lazy" decoding="async"></span>
      <span class="cert-txt"><span class="serig">${esc(c.temaNombre)}</span><b>${esc(c.titulo)}</b><span>${esc(c.quien)}</span><small>${esc(dato)}</small></span>
    </button></li>`;
    }).join('\n    ')}
  </ul>
</section>`;
  return {
    ruta: 'formacion/',
    html: documento({
      r, actual: 'formacion',
      titulo: `Formación, ${persona.nombre}`,
      descripcion: 'Técnico en Informática en el Instituto Leonardo Murialdo, Experto Universitario en Hacking Ético en la UTN-BA, ingreso a la UTN FRBA en 2027 y ocho cursos con certificado.',
      canonica: canonica(carpeta, 'formacion/'),
      cuerpo,
      clase: 'p-formacion',
      visor: true,
    }),
  };
}
