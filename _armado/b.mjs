// Versión B, «Mesa»: el estilo que ya tenía el portafolio, con varias páginas.
import { esc, rutas, iconos, scriptTema, metas, contarCategorias } from './comun.mjs';
import { persona, estudios, proyectos, categorias, cursos, recorrido, totales, saberes, idiomas, acumulado } from './contenido.mjs';

const canonica = (carpeta, ruta) => persona.sitio + (carpeta ? carpeta + '/' : '') + ruta;

const porSlug = Object.fromEntries(proyectos.map((p) => [p.slug, p]));

// el logo ‹JM›, igual que en el sitio de antes
const simboloMarca = `<symbol id="i-marca" viewBox="0 0 52 40"><g fill="none" style="stroke:var(--acento)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 13.5 3.5 20l6 6.5"/><path d="M42.5 13.5 48.5 20l-6 6.5"/></g><path fill="currentColor" transform="translate(16.094 26.500) scale(0.01970 -0.01970)" d="M21.473259277641773 -7.30005981400609 7.320010986179113 124.04472778365016Q17.26655151322484 121.69810913130641 26.803118895739317 120.86479614302516Q36.339686278253794 120.03148315474391 39.84636840596795 120.03148315474391Q69.34664550423622 120.03148315474391 87.0901422072202 131.74156127870083Q104.83363891020417 143.45163940265775 112.51038268394768 169.45851256884634Q120.18712645769119 195.46538573503494 120.18712645769119 237.35912230238318V660H263.618325188756V234.69903319329023Q263.618325188756 152.9193749949336 241.32512633688748 98.79292174987495Q219.03192748501897 44.666468504816294 173.3155084196478 17.673230590298772Q127.59908935427666 -9.32000732421875 56.919414065778255 -9.32000732421875Q45.88630127161741 -9.32000732421875 38.30639038234949 -8.753360595554113Q30.72647949308157 -8.186713866889477 21.473259277641773 -7.30005981400609Z"/><path fill="currentColor" transform="translate(21.806 26.500) scale(0.01970 -0.01970)" d="M36.76024292036891 0V660H257.9105871580541L378.2442941981075 153.97048462554812H380.5448339805007L497.3457714766264 660H708.5096838288009V0H575.4536949142715V520.9555065892637H573.1315820217133L439.1910205036402 0H304.9989538528025L172.11185319201658 521.0688525363803H169.81833740323782V0Z"/></symbol>`;


function barra(r, actual) {
  const links = [['proyectos', 'Proyectos', 'proyectos/'], ['recorrido', 'Recorrido', 'recorrido/'], ['formacion', 'Formación', 'formacion/']];
  return `<header class="barra">
  <nav class="barra-in" aria-label="Principal">
    <a class="marca" href="${r.pagina('')}" aria-label="${esc(persona.nombre)}, inicio">
      <svg class="marca-logo" aria-hidden="true"><use href="#i-marca"/></svg>
      <span>${esc(persona.nombre)}</span>
    </a>
    <ul class="barra-links">
      ${links.map(([id, t, href]) => `<li><a href="${r.pagina(href)}"${actual === id ? ' aria-current="page"' : ''}>${t}</a></li>`).join('\n      ')}
      <li class="barra-contacto"><a href="#contacto">Contacto</a></li>
    </ul>
    <button class="tema" type="button" id="tema" aria-label="Cambiar a modo oscuro">
      <svg class="tema-luna" aria-hidden="true"><use href="#i-luna"/></svg>
      <svg class="tema-sol" aria-hidden="true"><use href="#i-sol"/></svg>
    </button>
  </nav>
</header>`;
}

function contacto() {
  return `<section class="seccion contacto" id="contacto" aria-labelledby="contacto-t">
    <div class="seccion-cabeza">
      <h2 id="contacto-t">Contacto</h2>
      <p>La forma más rápida de hablar conmigo es LinkedIn.</p>
    </div>
    <ul class="contacto-links">
      <li><a href="${persona.linkedin}" target="_blank" rel="noopener"><svg class="ic" aria-hidden="true"><use href="#i-linkedin"/></svg><span><b>LinkedIn</b><small>Escribime o conectemos</small></span><svg class="flecha" aria-hidden="true"><use href="#i-afuera"/></svg></a></li>
      <li><a href="${persona.github}" target="_blank" rel="noopener"><svg class="ic" aria-hidden="true"><use href="#i-github"/></svg><span><b>GitHub</b><small>El código y los sitios publicados</small></span><svg class="flecha" aria-hidden="true"><use href="#i-afuera"/></svg></a></li>
    </ul>
  </section>`;
}

function pie(r) {
  return `<footer class="pie">
  <p>© 2026 ${esc(persona.nombre)}</p>
  <nav class="pie-nav" aria-label="Páginas">
    <a href="${r.pagina('')}">Inicio</a>
    <a href="${r.pagina('proyectos/')}">Proyectos</a>
    <a href="${r.pagina('recorrido/')}">Recorrido</a>
    <a href="${r.pagina('formacion/')}">Formación</a>
  </nav>
</footer>`;
}

function documento({ r, actual, titulo, descripcion, canonica, cuerpo, extra = '' }) {
  return `<!doctype html>
<html lang="es-AR">
<head>
${metas({ titulo, descripcion, canonica, imagen: persona.sitio + 'assets/img/og-b.png', colorClaro: '#F3F3F0', colorOscuro: '#15171C' })}
<link rel="icon" href="${r.img('favicon.svg?v=4')}" type="image/svg+xml">
<link rel="icon" href="${r.img('favicon-32.png?v=4')}" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="${r.img('apple-touch-icon.png?v=4')}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,400..800&family=Instrument+Sans:wdth,wght@75..100,400..700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${r.asset('css/estilos.css')}">
<link rel="stylesheet" href="${r.asset('css/paginas.css')}">
<script>
  ${scriptTema}
  // lo que aparece al bajar arranca oculto solo si hay movimiento y main.js responde a tiempo
  if (matchMedia('(prefers-reduced-motion: no-preference)').matches && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('revela');
    setTimeout(() => { if (!window.revelaLista) document.documentElement.classList.remove('revela'); }, 2500);
  }
</script>
</head>
<body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">${simboloMarca}${iconos}
</svg>
<a class="saltar" href="#contenido">Ir al contenido</a>
${barra(r, actual)}
<main id="contenido">
${cuerpo}
${contacto()}
</main>
${pie(r)}
${extra}
<script src="${r.asset('js/main.js')}" defer></script>
</body>
</html>
`;
}

// tarjeta de proyecto, como en el sitio de antes; la foto lleva a la página del proyecto
function tarjeta(p, r, { grande = false } = {}) {
  const foto = p.img
    ? `<a class="foto" href="${r.pagina(`proyectos/${p.slug}/`)}" tabindex="-1" aria-hidden="true"><img src="${r.img(p.img.src)}" width="${p.img.w}" height="${p.img.h}" alt="" loading="lazy" decoding="async" style="view-transition-name: cap-${p.slug}"></a>`
    : `<a class="foto foto-chat" href="${r.pagina(`proyectos/${p.slug}/`)}" tabindex="-1" aria-hidden="true"><span class="chat"><span class="chat-codigo">${p.codigo.map((l) => esc(l) || ' ').join('\n')}</span></span></a>`;
  const principal = p.links.find((l) => l.principal);
  return `<article class="proyecto${grande ? ' grande' : ''}" data-cat="${p.cats.join(' ')}">
        ${foto}
        <div class="proyecto-cuerpo">
          <p class="meta">${esc(p.tipo)}, ${p.anio}</p>
          <h3><a class="proyecto-link" href="${r.pagina(`proyectos/${p.slug}/`)}">${esc(p.nombre)}</a></h3>
          <p>${esc(p.resumen)}</p>
          <ul class="tec">${p.tec.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
          <div class="proyecto-acciones">
            <a class="boton-chico" href="${r.pagina(`proyectos/${p.slug}/`)}">Ver el proyecto</a>
            ${principal ? `<a class="boton-chico" href="${principal.url}" target="_blank" rel="noopener">${principal.github ? '<svg aria-hidden="true"><use href="#i-github"/></svg>' : ''}${esc(principal.texto)}${principal.github ? '' : '<svg aria-hidden="true"><use href="#i-afuera"/></svg>'}</a>` : ''}
          </div>
        </div>
      </article>`;
}

// ── Inicio ──

export function inicio(carpeta) {
  const r = rutas('', carpeta);
  const destacados = ['a-punto', 'ambientes', 'empires-of-the-jade-dragon', 'saldado'].map((s) => porSlug[s]);
  const anios = recorrido.filter((a) => a.anio);

  const cuerpo = `<section class="portada">
    <div class="portada-texto">
      <p class="rol">${esc(persona.rol)} · ${esc(persona.lugar)}</p>
      <h1>${esc(persona.nombre)}</h1>
      <p class="bajada">Hago software que se usa: apps para cocinar, dividir la cuenta y elegir dónde vivir, firmware para ESP32, un juego y herramientas con inteligencia artificial.</p>

      <div class="ahora">
        <p class="ahora-t"><svg aria-hidden="true"><use href="#i-gorro"/></svg>Dónde estudio</p>
        <ul>
          ${estudios.map((e) => `<li><b>${esc(e.titulo)}</b><span>${esc(e.donde.replace('Universidad Tecnológica Nacional, Facultad Regional Buenos Aires', 'UTN, Facultad Regional Buenos Aires'))} · ${esc(e.estadoTexto.toLowerCase())}</span></li>`).join('\n          ')}
        </ul>
      </div>

      <p class="busco">${esc(persona.busco)}</p>
      <div class="acciones">
        <a class="boton" href="${r.pagina('proyectos/')}">Ver proyectos</a>
        <a class="boton boton-borde" href="${persona.linkedin}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-linkedin"/></svg>LinkedIn</a>
        <a class="boton boton-borde" href="${persona.github}" target="_blank" rel="noopener"><svg aria-hidden="true"><use href="#i-github"/></svg>GitHub</a>
      </div>
    </div>

    <figure class="mesa" aria-label="Capturas de algunos trabajos: A Punto, Ambientes, el juego Empires of the Jade Dragon, el proyecto EcoSmart y un certificado de Cisco.">
      <a class="mesa-c m1" href="${r.pagina('proyectos/a-punto/')}" tabindex="-1" aria-hidden="true"><img src="${r.img('a-punto-recetas.jpg')}" width="960" height="600" alt=""><i>App web</i></a>
      <a class="mesa-c m2" href="${r.pagina('proyectos/empires-of-the-jade-dragon/')}" tabindex="-1" aria-hidden="true"><img src="${r.img('jade-portada.jpg')}" width="630" height="394" alt=""><i>Juego</i></a>
      <a class="mesa-c m5" href="${r.pagina('proyectos/ambientes/')}" tabindex="-1" aria-hidden="true"><img src="${r.img('ambientes.jpg')}" width="960" height="600" alt=""><i>Ambientes, nuevo</i></a>
      <a class="mesa-c m3" href="${r.pagina('proyectos/ecosmart/')}" tabindex="-1" aria-hidden="true"><img src="${r.img('ecosmart.jpg')}" width="960" height="600" alt=""><i>IoT con ESP32</i></a>
      <a class="mesa-c m4 papel" href="${r.pagina('formacion/')}" tabindex="-1" aria-hidden="true"><img src="${r.img('cert/min/ciber.jpg')}" width="640" height="434" alt=""><i>Certificado</i></a>
    </figure>
  </section>

  <ul class="numeros" aria-label="En números">
    <li><b aria-hidden="true">${totales.anios}</b><span><span class="vh">${totales.anios} </span>años de formación</span></li>
    <li><b aria-hidden="true">${totales.proyectos}</b><span><span class="vh">${totales.proyectos} </span>proyectos</span></li>
    <li><b aria-hidden="true">${totales.cursos}</b><span><span class="vh">${totales.cursos} </span>cursos con certificado</span></li>
    <li><b aria-hidden="true">${totales.mesesPasantia}</b><span><span class="vh">${totales.mesesPasantia} </span>meses de pasantía</span></li>
  </ul>

  <section class="seccion" aria-labelledby="destacados-t">
    <div class="seccion-cabeza seccion-cabeza-link">
      <div>
        <h2 id="destacados-t">Proyectos</h2>
        <p>Cuatro de los ${proyectos.length}: tres apps que se usan todos los días y un juego publicado.</p>
      </div>
      <a class="boton-chico" href="${r.pagina('proyectos/')}">Ver los ${proyectos.length} proyectos</a>
    </div>
    <div class="grilla">
      ${destacados.map((p) => tarjeta(p, r, { grande: true })).join('\n      ')}
    </div>
  </section>

  <section class="seccion" aria-labelledby="recorrido-t">
    <div class="seccion-cabeza seccion-cabeza-link">
      <div>
        <h2 id="recorrido-t">Recorrido</h2>
        <p>De la primera clase de la técnica, en 2020, a la universidad en 2027.</p>
      </div>
      <a class="boton-chico" href="${r.pagina('recorrido/')}">Ver año por año</a>
    </div>
    <ol class="anios-mini">
      ${anios.map((a) => `<li${a.proximo ? ' class="viene"' : ''}><b>${a.anio}</b><span>${esc(a.resumen)}</span></li>`).join('\n      ')}
    </ol>
  </section>

  <section class="seccion" aria-labelledby="formacion-t">
    <div class="seccion-cabeza seccion-cabeza-link">
      <div>
        <h2 id="formacion-t">Formación</h2>
        <p>${cursos.length} cursos con certificado, de redes a ciberseguridad. Cada uno se ve entero en la página de formación.</p>
      </div>
      <a class="boton-chico" href="${r.pagina('formacion/')}">Ver los certificados</a>
    </div>
    <ul class="certs certs-inicio">
      ${cursos.slice(0, 4).map((c) => `<li><a class="cert" href="${r.pagina('formacion/')}">
        <span class="cert-img"><img src="${r.img(`cert/min/${c.img}.jpg`)}" width="${c.w}" height="${c.h}" alt="" loading="lazy"></span>
        <span class="cert-txt"><i class="tag t-${c.tema}">${esc(c.temaNombre)}</i><b>${esc(c.titulo)}</b><span>${esc(c.quien)}</span><small>${esc(c.cuando)}${c.horas ? ` · ${c.horas} horas` : ''}</small></span>
      </a></li>`).join('\n      ')}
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
    }),
  };
}

// ── el visor de siempre ──
function dialogoGaleria(datos) {
  return `<dialog class="galeria" id="galeria" aria-labelledby="galeria-txt">
  <figure>
    <img id="galeria-img" src="data:," alt="">
    <figcaption id="galeria-txt"></figcaption>
  </figure>
  <div class="galeria-botones">
    <button type="button" class="boton-chico" id="galeria-ant">Anterior</button>
    <span id="galeria-n" aria-live="polite"></span>
    <button type="button" class="boton-chico" id="galeria-sig">Siguiente</button>
    <button type="button" class="boton-chico galeria-cerrar" id="galeria-cerrar">Cerrar</button>
  </div>
</dialog>${datos ? `\n<script type="application/json" id="galeria-datos">${JSON.stringify(datos).replace(/</g, '\\u003c')}</script>` : ''}`;
}

// ── Proyectos ──

export function proyectos_pagina(carpeta) {
  const r = rutas('proyectos/', carpeta);
  const cats = contarCategorias(proyectos, categorias);
  const cuerpo = `<section class="seccion pagina-cabeza" aria-labelledby="proyectos-t">
    <div class="seccion-cabeza">
      <h1 id="proyectos-t">Proyectos</h1>
      <p>${proyectos.length} proyectos terminados: apps que se usan todos los días, hardware conectado al mundo real, un juego publicado, inteligencia artificial y análisis. Cada uno tiene su página con capturas y links.</p>
    </div>

    <div class="filtros" role="group" aria-label="Filtrar proyectos">
      <button type="button" class="filtro" data-filtro="todos" aria-pressed="true">Todos <span>${proyectos.length}</span></button>
      ${cats.map((c) => `<button type="button" class="filtro" data-filtro="${c.id}" aria-pressed="false">${esc(c.nombre)} <span>${c.n}</span></button>`).join('\n      ')}
    </div>

    <div class="grilla">
      ${proyectos.map((p, i) => tarjeta(p, r, { grande: i < 2 })).join('\n      ')}
    </div>
    <p class="vacio" id="vacio" hidden>No hay proyectos en esta categoría.</p>
  </section>`;
  return {
    ruta: 'proyectos/',
    html: documento({
      r, actual: 'proyectos',
      titulo: `Proyectos, ${persona.nombre}`,
      descripcion: 'Los proyectos de Juan Ignacio Manfredo: A Punto, Saldado, Ambientes, Empires of the Jade Dragon, Control de Inserción de Trama, EcoSmart, Quantum y un análisis de proyectos.',
      canonica: canonica(carpeta, 'proyectos/'),
      cuerpo,
    }),
  };
}
export { proyectos_pagina as proyectos };

// ── Una página por proyecto ──

export function proyecto(carpeta) {
  return proyectos.map((p, i) => {
    const ruta = `proyectos/${p.slug}/`;
    const r = rutas(ruta, carpeta);
    const ant = proyectos[(i - 1 + proyectos.length) % proyectos.length];
    const sig = proyectos[(i + 1) % proyectos.length];
    const foto = p.img
      ? `<figure class="foto ficha-b-foto"><img src="${r.img(p.img.src)}" width="${p.img.w}" height="${p.img.h}" alt="${esc(p.capturas[0] ? p.capturas[0].alt : '')}" decoding="async" style="view-transition-name: cap-${p.slug}"></figure>`
      : `<figure class="foto foto-chat ficha-b-foto"><span class="chat"><code class="chat-codigo" aria-label="Un fragmento del código de ${esc(p.nombre)}">${p.codigo.map((l) => esc(l) || ' ').join('\n')}</code></span></figure>`;
    const hayGaleria = p.capturas.length > 1;
    const grupo = p.cats.includes('juegos') ? 'juego' : 'proyecto';
    const galeria = hayGaleria ? `
  <section class="seccion" aria-labelledby="capturas-t">
    <div class="seccion-cabeza">
      <h2 id="capturas-t">Capturas</h2>
      <p>Tocá una para verla grande.</p>
    </div>
    <ul class="capturas-b" style="--cols: ${p.capturas.length % 3 === 0 ? 3 : p.capturas.length === 1 ? 1 : 2}">
      ${p.capturas.map((c, k) => `<li><button type="button" class="foto captura-b" data-galeria="${grupo}" data-i="${k}" aria-label="Ver grande: ${esc(c.alt)}"><img src="${r.img(c.src)}" width="${c.w}" height="${c.h}" alt="" loading="lazy" decoding="async"></button></li>`).join('\n      ')}
    </ul>
  </section>` : '';

    const cuerpo = `<section class="seccion ficha-b" aria-labelledby="ficha-t">
    <a class="boton-chico volver" href="${r.pagina('proyectos/')}"><svg aria-hidden="true"><use href="#i-volver"/></svg>Todos los proyectos</a>
    <div class="ficha-b-cabeza">
      <div class="ficha-b-texto">
        <p class="meta">${esc(p.tipo)}, ${p.anio}</p>
        <h1 id="ficha-t">${esc(p.nombre)}</h1>
        <p class="bajada">${esc(p.resumen)}</p>
        <ul class="tec">${p.tec.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        <div class="acciones">
          ${p.links.map((l, k) => `<a class="boton${k ? ' boton-borde' : ''}" href="${l.url}" target="_blank" rel="noopener">${l.github ? '<svg aria-hidden="true"><use href="#i-github"/></svg>' : ''}${esc(l.texto)}${l.github ? '' : '<svg aria-hidden="true"><use href="#i-afuera"/></svg>'}</a>`).join('\n          ')}
        </div>
      </div>
      ${foto}
    </div>
  </section>

  <section class="seccion ficha-b-cuerpo" aria-labelledby="que-t">
    <div class="ficha-b-largo">
      <h2 id="que-t">Qué es</h2>
      ${p.texto.map((t) => `<p>${esc(t)}</p>`).join('\n      ')}
    </div>
    <div class="ficha-b-tiene">
      <h3>Qué tiene</h3>
      <ul>
        ${p.tiene.map((t) => `<li>${esc(t)}</li>`).join('\n        ')}
      </ul>
    </div>
  </section>
${galeria}

  <nav class="vecinos-b" aria-label="Otros proyectos">
    <a href="${r.pagina(`proyectos/${ant.slug}/`)}"><svg class="ic" aria-hidden="true"><use href="#i-volver"/></svg><span><small>Anterior</small><b>${esc(ant.nombre)}</b></span></a>
    <a class="siguiente" href="${r.pagina(`proyectos/${sig.slug}/`)}"><span><small>Siguiente</small><b>${esc(sig.nombre)}</b></span><svg class="ic" aria-hidden="true"><use href="#i-flecha"/></svg></a>
  </nav>`;

    const datos = hayGaleria ? { [grupo]: p.capturas.map((c) => [r.img(c.src), c.alt]) } : null;
    return {
      ruta,
      html: documento({
        r, actual: 'proyectos',
        titulo: `${p.nombre}, un proyecto de ${persona.nombre}`,
        descripcion: p.resumen,
        canonica: canonica(carpeta, ruta),
        cuerpo,
        extra: hayGaleria ? dialogoGaleria(datos) : '',
      }),
    };
  });
}

// ── Recorrido: el año fijo ──

const TAG_B = { estudio: ['t-estudio', 'Estudio'], trabajo: ['t-trabajo', 'Pasantía'], proyecto: ['t-proyecto', 'Proyecto'], curso: ['t-curso', 'Cursos'], proximo: ['t-estudio', 'Próximo'] };
const totalTexto = (t) => `${t.proyectos} ${t.proyectos === 1 ? 'proyecto' : 'proyectos'}, ${t.cursos} ${t.cursos === 1 ? 'curso' : 'cursos'} con certificado y ${t.meses} meses de pasantía`;

export function recorrido_pagina(carpeta) {
  const r = rutas('recorrido/', carpeta);
  const anios = recorrido.filter((a) => a.anio);
  const primero = acumulado(anios[0].anio);
  const cuerpo = `<section class="seccion pagina-cabeza" aria-labelledby="recorrido-t">
    <div class="seccion-cabeza">
      <h1 id="recorrido-t">Recorrido</h1>
      <p>De la primera clase de la técnica, en 2020, a la universidad en 2027: estudios, la pasantía, los proyectos y los cursos, año por año.</p>
    </div>

    <div class="recorrido-b">
      <div class="anio-fijo" aria-hidden="true">
        <b>${anios[0].anio}</b>
        <dl>
          <div><dt>Proyectos</dt><dd data-total="proyectos">${primero.proyectos}</dd></div>
          <div><dt>Cursos con certificado</dt><dd data-total="cursos">${primero.cursos}</dd></div>
          <div><dt>Meses de pasantía</dt><dd data-total="meses">${primero.meses}</dd></div>
        </dl>
      </div>
      <ol class="linea">
        ${recorrido.map((a) => {
          if (a.tramo) return `<li class="tramo-b"><p>${esc(a.tramo)}</p></li>`;
          const t = acumulado(a.anio);
          return `<li class="anio${a.proximo ? ' viene' : ''}" data-anio="${a.anio}" data-proyectos="${t.proyectos}" data-cursos="${t.cursos}" data-meses="${t.meses}">
          <div class="anio-cabeza">
            <h2>${a.anio}</h2>
            <p class="anio-total">Hasta acá: ${totalTexto(t)}.</p>
          </div>
          <ul>
            ${a.items.map((it) => `<li><i class="tag ${TAG_B[it.tipo][0]}">${TAG_B[it.tipo][1]}</i><p>${it.html}${it.slugs ? ` <span class="anio-links">${it.slugs.map((s) => `<a href="${r.pagina(`proyectos/${s}/`)}">${esc(porSlug[s].nombre)}</a>`).join('')}</span>` : ''}</p></li>`).join('\n            ')}
          </ul>
        </li>`;
        }).join('\n        ')}
      </ol>
    </div>

    <h2 class="sub-t">Lo que sé hacer</h2>
    <div class="sabe">
      ${saberes.map((s) => `<div><h3>${esc(s.titulo)}</h3><p>${esc(s.texto)}</p></div>`).join('\n      ')}
    </div>
    <p class="idiomas">${esc(idiomas)}</p>
  </section>`;
  return {
    ruta: 'recorrido/',
    html: documento({
      r, actual: 'recorrido',
      titulo: `Recorrido, ${persona.nombre}`,
      descripcion: 'De 2020 a 2027: la tecnicatura en el Instituto Leonardo Murialdo, la pasantía, los proyectos, los cursos con certificado, Hacking Ético en la UTN y el ingreso a la UTN FRBA.',
      canonica: canonica(carpeta, 'recorrido/'),
      cuerpo,
    }),
  };
}
export { recorrido_pagina as recorrido };

// ── Formación ──

export function formacion(carpeta) {
  const r = rutas('formacion/', carpeta);
  const cuerpo = `<section class="seccion pagina-cabeza" aria-labelledby="formacion-t">
    <div class="seccion-cabeza">
      <h1 id="formacion-t">Formación</h1>
      <p>Dónde estudié y estudio, y los ${cursos.length} cursos que terminé con certificado. Tocá un certificado para verlo entero.</p>
    </div>

    <div class="estudios">
      ${estudios.map((e) => `<article class="estudio">
        <p class="estudio-cuando">${esc(e.cuando)} · ${{ 'en-curso': 'último año', terminado: 'terminado', proximo: 'próximo' }[e.estado]}</p>
        <h3>${esc(e.titulo)}</h3>
        <p class="estudio-donde">${esc(e.donde)}</p>
        <p>${esc(e.detalle)}</p>
      </article>`).join('\n      ')}
    </div>

    <h2 class="sub-t">Cursos con certificado</h2>
    <ul class="certs">
      ${cursos.map((c, i) => `<li><button type="button" class="cert" data-galeria="cert" data-i="${i}">
        <span class="cert-img"><img src="${r.img(`cert/min/${c.img}.jpg`)}" width="${c.w}" height="${c.h}" alt="" loading="lazy"></span>
        <span class="cert-txt"><i class="tag t-${c.tema}">${esc(c.temaNombre)}</i><b>${esc(c.titulo)}</b><span>${esc(c.quien)}</span><small>${esc(c.cuando)}${c.horas ? ` · ${c.horas} horas` : ''}</small></span>
      </button></li>`).join('\n      ')}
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
      extra: dialogoGaleria(null),
    }),
  };
}
