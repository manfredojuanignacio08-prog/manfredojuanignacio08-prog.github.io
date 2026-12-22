'use strict';
// Arma la portada, la barra y los mapas con lo que hay en datos.js y escenas.js.
// Los textos entran siempre como texto. Solo los dibujos de escenas.js, que son fijos, entran como SVG.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const SVG = 'http://www.w3.org/2000/svg', raiz = document.documentElement;
function el(nombre, attrs = {}, ...hijos) {
  const e = nombre === 'svg' ? document.createElementNS(SVG, nombre) : document.createElement(nombre);
  for (const k in attrs) if (attrs[k] !== null && attrs[k] !== undefined) e.setAttribute(k, attrs[k]);
  e.append(...hijos);
  return e;
}
const ids = Object.keys(MAPAS), completo = m => m.largo || m.nombre;
const quieto = matchMedia('(prefers-reduced-motion:reduce)'), celu = matchMedia('(max-width:47.99rem)');
const logo = (id, t) => el('img', { src: 'logos/' + id + (id === 'jade' || id === 'ecosmart' ? '.png' : '.svg'), alt: '', width: t, height: t, class: 'logo' });
function lienzo(id, p, caja, ajuste) {
  const s = el('svg', { viewBox: caja, preserveAspectRatio: ajuste, 'aria-hidden': 'true', focusable: 'false' });
  s.innerHTML = ESCENAS[id].dibujo(p);
  if (quieto.matches) $$('animateMotion', s).forEach(a => a.remove());
  return s;
}

/* ---------- Portada: los ocho proyectos en un acordeón ---------- */
const main = $('main'), acordeon = $('.acordeon'), barra = $('.fichero');
ids.forEach(id => {
  const m = MAPAS[id], cuerpo = 'a-' + id;
  acordeon.append(el('li', { class: 'tapa', 'data-t': id, 'data-id': id },
    el('div', { class: 'arte' }, lienzo(id, 'p' + id, ESCENAS[id].tapa || ESCENAS[id].celu, 'xMidYMid slice')),
    el('h2', {}, el('button', { type: 'button', class: 'lomo', 'aria-expanded': 'false', 'aria-controls': cuerpo }, logo(id, 48), el('span', {}, m.nombre))),
    el('div', { class: 'cuerpo', id: cuerpo }, el('p', { class: 'nom' }, completo(m)), el('p', {}, m.que), el('div', { class: 'acc' },
      el('a', { class: 'btn va', href: '#' + id, 'aria-label': 'Qué hace ' + completo(m) }, 'Qué hace'),
      ...(m.codigo ? [el('a', { class: 'btn', href: '#' + id + '/codigo', 'aria-label': 'El código de ' + completo(m) }, 'Código')] : [])))));
  barra.append(el('a', { class: 'pest', href: '#' + id, 'data-id': id }, logo(id, 40), el('span', {}, m.nombre)));
});
const tapas = $$('.tapa'), tapa = id => $(`.tapa[data-id="${id}"]`, acordeon);
function destapar(li) {
  tapas.forEach(t => { const si = t === li; t.classList.toggle('abierta', si); $('.lomo', t).setAttribute('aria-expanded', si); });
}
destapar(tapa('jade'));
let espera = 0;
acordeon.addEventListener('pointerover', e => {
  const t = e.target.closest('.tapa');
  if (e.pointerType !== 'mouse' || !t || celu.matches) return;
  clearTimeout(espera); espera = setTimeout(() => destapar(t), 80);
});
acordeon.addEventListener('pointerleave', () => clearTimeout(espera));
acordeon.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) destapar(e.target.closest('.tapa')); });
// Un toque abre la tapa. Con la tapa ya abierta, entra al mapa.
acordeon.addEventListener('click', e => {
  const t = e.target.closest('.tapa');
  if (!t || e.target.closest('a')) return;
  if (t.classList.contains('abierta')) location.hash = t.dataset.id; else destapar(t);
});

/* ---------- La barra: una loma que se corre hasta el proyecto abierto ---------- */
const loma = $('.loma'), curva = $('path', loma), pos = { x: null, v: 0, w: 0 };
let cuadro = 0;
function dibujarLoma() {
  const W = Math.max(barra.scrollWidth, barra.clientWidth), H = barra.clientHeight, x = pos.x, a = pos.w / 2 + 4, k = 26, y = H + 1, t = 6;
  loma.setAttribute('viewBox', `0 0 ${W} ${H}`); loma.style.width = W + 'px';
  curva.setAttribute('d', `M-9 ${y + 9}V${y}H${x - a - k}C${x - a} ${y} ${x - a - 6} ${t} ${x - a + k} ${t}H${x + a - k}C${x + a + 6} ${t} ${x + a} ${y} ${x + a + k} ${y}H${W + 9}V${y + 9}z`);
}
function correrLoma(id, ya) {
  const p = $(`.pest[data-id="${id}"]`, barra);
  if (!p || !p.offsetWidth) return;
  const X = p.offsetLeft + p.offsetWidth / 2;
  cancelAnimationFrame(cuadro);
  ya = ya || pos.x === null || quieto.matches;
  if (barra.scrollWidth > barra.clientWidth) barra.scrollTo({ left: X - barra.clientWidth / 2, behavior: ya ? 'auto' : 'smooth' });
  const llegar = () => { Object.assign(pos, { x: X, v: 0, w: p.offsetWidth }); dibujarLoma(); };
  if (ya) return llegar();
  let antes = performance.now();
  const paso = t => {
    const dt = Math.min(.032, Math.max(0, t - antes) / 1000); antes = t;
    pos.v += ((X - pos.x) * 210 - pos.v * 25) * dt; pos.x += pos.v * dt; pos.w += (p.offsetWidth - pos.w) * Math.min(1, dt * 12);
    if (Math.abs(X - pos.x) < .3 && Math.abs(pos.v) < 3 && Math.abs(p.offsetWidth - pos.w) < .5) return llegar();
    dibujarLoma(); cuadro = requestAnimationFrame(paso);
  };
  cuadro = requestAnimationFrame(paso);
}

/* ---------- Un mapa: el dibujo con sus ramas y la ficha que se lee al lado ---------- */
const hechos = {};
function armar(id) {
  if (hechos[id]) return hechos[id];
  const m = MAPAS[id], E = ESCENAS[id], ficha = el('div', { class: 'ficha', id: 'f-' + id, role: 'region', 'aria-label': 'Detalle de la rama' });
  const nodos = el('ol', { class: 'nodos' }, ...m.ramas.map(([titulo, ideas], i) => {
    const [x, y, lado, giro] = E.nodos[i];
    return el('li', { class: 'nodo ' + lado, 'data-r': i, style: `--x:${x / 9.6}%;--y:${y / 6.4}%;--gira:${giro || 0}deg` },
      el('button', { type: 'button', class: 'rama', 'aria-pressed': 'false', 'aria-controls': 'f-' + id }, titulo),
      el('ul', { 'aria-hidden': 'true' }, ...ideas.map(([t], j) => el('li', { 'data-j': j }, el('span', {}, t)))));
  }));
  const dibujo = lienzo(id, 'm' + id, '0 0 960 640', 'xMidYMid meet');
  const h = el('section', { class: 'hoja', id: 'p-' + id, 'data-id': id, 'aria-labelledby': 'h-' + id },
    el('header', { class: 'cab' },
      el('div', { class: 'dice' }, el('h1', { id: 'h-' + id }, completo(m)), el('p', { 'data-de': 'hace' }, m.que), el('p', { 'data-de': 'codigo', hidden: '' }, m.codigo || '')),
      el('div', { class: 'acc' },
        ...(m.codigo ? [el('div', { class: 'llave', role: 'group', 'aria-label': 'Qué mapa ver' },
          el('button', { type: 'button', class: 'vista', 'data-v': 'hace', 'aria-pressed': 'true' }, 'Qué hace'),
          el('button', { type: 'button', class: 'vista', 'data-v': 'codigo', 'aria-pressed': 'false' }, 'Código')),
        el('a', { class: 'btn', 'data-de': 'codigo', hidden: '', href: 'codigo/visor.html?m=' + id }, 'Pantalla completa')] : []),
        el('a', { class: 'btn va', href: m.sitio }, m.boton || 'Abrir ' + m.nombre))),
    el('p', { class: 'guia-c', 'data-de': 'codigo', hidden: '' }, 'Entrá a una caja para ver lo que tiene adentro y tocá una pieza para leer qué hace y con quién se conecta. Si preferís que te lleve de la mano, apretá ', el('b', {}, 'Empezar el recorrido'), el('span', { class: 'en-celu' }, ', que está en Información'), '.'),
    el('div', { class: 'plano', 'data-de': 'codigo', hidden: '' }),
    el('div', { class: 'mapa', 'data-de': 'hace' }, el('div', { class: 'escena' }, dibujo, nodos), ficha));
  main.append(h);
  const cambiar = () => dibujo.setAttribute('viewBox', celu.matches ? E.celu : '0 0 960 640');
  celu.addEventListener('change', cambiar); cambiar();
  hechos[id] = { h, dibujo, ficha, i: -1 };
  elegir(id, 0);
  return hechos[id];
}
function elegir(id, i, idea) {
  const M = hechos[id], m = MAPAS[id], n = m.ramas.length, nueva = M.i < 0;
  i = (i + n) % n;
  if (M.i !== i) {
    const [titulo, ideas] = m.ramas[i];
    $$('.nodo', M.h).forEach(x => { const si = +x.dataset.r === i; x.classList.toggle('va', si); $('.rama', x).setAttribute('aria-pressed', si); });
    const paso = (d, t) => el('button', { type: 'button', class: 'paso', 'data-d': d }, el('span', { class: 'dir' }, t), ' ', el('span', {}, m.ramas[(i + d + n) % n][0]));
    const caja = el('div', { class: 'hojita', 'aria-live': 'polite' }, el('h2', {}, titulo),
      el('dl', {}, ...ideas.map(([t, d, reciente], j) => el('div', { 'data-j': j }, el('dt', {}, t, ...(reciente ? [' ', el('span', { class: 'nuevo' }, 'nuevo')] : [])), el('dd', {}, d)))));
    if (ESCENAS[id].figura) caja.append(el('img', { class: 'figura', alt: '', ...ESCENAS[id].figura(i) }));
    caja.append(el('div', { class: 'pasos' }, paso(-1, 'Anterior'), paso(1, 'Siguiente')));
    M.ficha.replaceChildren(caja);
    if (!nueva) caja.classList.add('llega');
    M.i = i; ESCENAS[id].al(M.dibujo, i);
  }
  $$('.toca', M.h).forEach(x => x.classList.remove('toca'));
  if (idea) $$(`.ficha [data-j="${idea}"], .nodo.va [data-j="${idea}"]`, M.h).forEach(x => x.classList.add('toca'));
}
main.addEventListener('click', e => {
  const h = e.target.closest('.hoja');
  if (!h) return;
  const id = h.dataset.id, v = e.target.closest('.vista'), p = e.target.closest('.paso'), nodo = e.target.closest('.nodo'), forma = e.target.closest('.escena svg [data-r]');
  if (v) { if (v.getAttribute('aria-pressed') !== 'true') location.hash = id + (v.dataset.v === 'codigo' ? '/codigo' : ''); }
  else if (p) { const d = p.dataset.d; elegir(id, hechos[id].i + +d); $(`.paso[data-d="${d}"]`, h).focus({ preventScroll: true }); }
  else if (nodo) elegir(id, +nodo.dataset.r, e.target.closest('[data-j]')?.dataset.j);
  else if (forma) elegir(id, +forma.dataset.r);
  // En el teléfono la ficha queda abajo: se sube lo justo para ver el dibujo, los botones y la ficha juntos.
  if ((p || nodo) && celu.matches) $('.escena', h).scrollIntoView({ block: 'start', behavior: quieto.matches ? 'auto' : 'smooth' });
});
main.addEventListener('keydown', e => {
  const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key], b = e.target.closest('.rama');
  if (!d || !b) return;
  e.preventDefault();
  const id = b.closest('.hoja').dataset.id;
  elegir(id, +b.parentNode.dataset.r + d); $('.nodo.va .rama', hechos[id].h).focus();
});
// La perilla de A Punto también se gira con el dedo o el mouse.
main.addEventListener('pointerdown', e => {
  if (!e.target.closest('#p-a-punto .perilla')) return;
  const s = hechos['a-punto'].dibujo;
  const mover = x => { const c = $('.perilla', s).getBoundingClientRect(), g = Math.atan2(x.clientX - c.left - c.width / 2, c.top + c.height / 2 - x.clientY) * 180 / Math.PI; elegir('a-punto', Math.floor((g + 360) % 360 / 60)); };
  const soltar = () => s.removeEventListener('pointermove', mover);
  e.preventDefault(); s.setPointerCapture(e.pointerId); s.addEventListener('pointermove', mover);
  s.addEventListener('pointerup', soltar, { once: true }); s.addEventListener('pointercancel', soltar, { once: true });
});

/* ---------- Ir de un lado a otro: la dirección guarda el proyecto y la vista ---------- */
const deHash = () => { const [h, v] = location.hash.slice(1).split('/'); return [ids.includes(h) ? h : 'inicio', v === 'codigo' && MAPAS[h]?.codigo ? v : 'hace']; };
let actual = null;
function mostrar([id, v]) {
  const inicio = id === 'inicio', M = inicio ? null : armar(id);
  raiz.dataset.t = id; raiz.dataset.v = v;
  document.title = inicio ? 'Mapas de los proyectos de Juan Ignacio Manfredo' : (v === 'codigo' ? 'El código de ' : 'Mapa de ') + completo(MAPAS[id]);
  $('.inicio').hidden = !inicio; $('.barra').hidden = inicio;
  $$('.hoja').forEach(h => { h.hidden = h !== M?.h; });
  $$('.pest', barra).forEach(p => p.dataset.id === id ? p.setAttribute('aria-current', 'page') : p.removeAttribute('aria-current'));
  if (M) {
    $$('.vista', M.h).forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v));
    $$('[data-de]', M.h).forEach(x => { x.hidden = x.dataset.de !== v; });
    // El visor del código pesa: se carga recién al pedirlo.
    const plano = $('.plano', M.h);
    if (v === 'codigo' && !plano.firstChild) plano.append(el('iframe', { src: 'codigo/visor.html?m=' + id, title: 'Mapa del código de ' + completo(MAPAS[id]) }));
    correrLoma(id, actual === null || actual === 'inicio');
  } else if (actual && actual !== 'inicio') destapar(tapa(actual));
  $('meta[name=theme-color]').content = getComputedStyle(raiz).getPropertyValue('--pag').trim();
  actual = id;
}
// Entre la portada y un mapa, la tapa crece hasta ser el dibujo.
const cara = (id, inicio) => inicio ? tapa(id) : $('#p-' + id + ' .escena');
function ir() {
  const d = deHash(), [id] = d, antes = actual, cambia = antes !== id;
  if (!cambia || !document.startViewTransition || quieto.matches || document.hidden) { mostrar(d); if (cambia) scrollTo(0, 0); return; }
  const cual = antes === 'inicio' ? id : id === 'inicio' ? antes : null;
  const marca = inicio => { $$('.crece').forEach(x => x.classList.remove('crece')); if (cual) cara(cual, inicio)?.classList.add('crece'); };
  marca(antes === 'inicio');
  document.startViewTransition(() => { mostrar(d); scrollTo(0, 0); marca(id === 'inicio'); }).finished.finally(() => $$('.crece').forEach(x => x.classList.remove('crece')));
}
addEventListener('hashchange', ir);
const reubicar = () => { if (actual && actual !== 'inicio') correrLoma(actual, true); };
new ResizeObserver(reubicar).observe(barra);
document.fonts.ready.then(reubicar);
mostrar(deHash());
