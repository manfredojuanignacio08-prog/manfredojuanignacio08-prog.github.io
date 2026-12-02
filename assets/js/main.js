// Portafolio de Juan Ignacio Manfredo: tema, filtros, visor y el movimiento de la página.
(() => {
  const raiz = document.documentElement;
  const oscuroSistema = matchMedia('(prefers-color-scheme: dark)');
  const movimiento = matchMedia('(prefers-reduced-motion: no-preference)');
  const mouse = matchMedia('(hover: hover) and (pointer: fine)');
  window.revelaLista = true; // el encabezado espera esta marca antes de mostrar todo de golpe

  /* ── tema ── */
  const botonTema = document.getElementById('tema');
  const esOscuro = () => raiz.dataset.tema ? raiz.dataset.tema === 'oscuro' : oscuroSistema.matches;
  const rotularTema = () => botonTema.setAttribute('aria-label', esOscuro() ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  botonTema.addEventListener('click', () => {
    raiz.dataset.tema = esOscuro() ? 'claro' : 'oscuro';
    try { localStorage.setItem('tema', raiz.dataset.tema); } catch (e) {}
    rotularTema();
  });
  oscuroSistema.addEventListener('change', rotularTema);
  rotularTema();

  /* ── filtros de proyectos ── */
  const filtros = [...document.querySelectorAll('.filtro')];
  const items = [...document.querySelectorAll('.proyecto[data-cat]')];
  const vacio = document.getElementById('vacio');
  const grilla = document.querySelector('.grilla');
  filtros.forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.filtro;
    filtros.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    let visibles = 0;
    items.forEach((it) => {
      const ok = f === 'todos' || it.dataset.cat.split(' ').includes(f);
      it.hidden = !ok; if (ok) visibles++;
    });
    vacio.hidden = visibles > 0;
    grilla.classList.toggle('filtrada', f !== 'todos');
  }));

  /* ── cada parte se apoya al aparecer ──
     Solo si el encabezado marcó la página con .revela (hay movimiento y IntersectionObserver).
     Lo que entra junto se escalona de a 70 ms, hasta cinco pasos. */
  if (raiz.classList.contains('revela')) {
    const io = new IntersectionObserver((entradas) => {
      let k = 0;
      for (const e of entradas) {
        if (!e.isIntersecting) continue;
        e.target.style.setProperty('--retardo', `${Math.min(k++, 5) * 70}ms`);
        e.target.classList.add('visto');
        io.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.1 });
    document.querySelectorAll('.numeros, .seccion-cabeza, .filtros, .grilla > .proyecto, .estudio, .sub-t, .certs > li, .anio, .sabe > div, .idiomas, .contacto-links > li')
      .forEach((el) => io.observe(el));
  }

  /* ── los números cuentan desde cero cuando se ven ── */
  const numeros = [...document.querySelectorAll('.numeros b')];
  if (movimiento.matches && 'IntersectionObserver' in window && numeros.length) {
    const finales = numeros.map((b) => Number(b.textContent));
    numeros.forEach((b) => { b.textContent = '0'; });
    const io = new IntersectionObserver((entradas) => {
      if (!entradas.some((e) => e.isIntersecting)) return;
      io.disconnect();
      const t0 = performance.now();
      const paso = (t) => {
        const k = Math.min(1, (t - t0) / 900);
        const suave = 1 - (1 - k) ** 3;
        numeros.forEach((b, i) => { b.textContent = String(Math.round(finales[i] * suave)); });
        if (k < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    }, { threshold: 0.4 });
    io.observe(document.querySelector('.numeros'));
  }

  /* ── la portada sigue al mouse ──
     Cada captura se inclina hasta 6°, más las de adelante, y la luz se corre con el puntero.
     El valor se acerca de a poco (12 % por cuadro) y el bucle se apaga cuando llega. */
  const mesa = document.querySelector('.mesa');
  if (mesa && movimiento.matches && mouse.matches) {
    const fotos = [...mesa.querySelectorAll('.mesa-c')];
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0, rect = null;
    const dibujar = () => {
      cx += (tx - cx) * 0.12; cy += (ty - cy) * 0.12;
      fotos.forEach((f, i) => {
        const peso = 0.6 + 0.4 * (i / (fotos.length - 1));
        f.style.transform = `perspective(1100px) rotateX(${(-cy * 12 * peso).toFixed(2)}deg) rotateY(${(cx * 12 * peso).toFixed(2)}deg) translateZ(${i * 8}px)`;
      });
      mesa.style.setProperty('--lx', `${(50 + cx * 60).toFixed(1)}%`);
      mesa.style.setProperty('--ly', `${(45 + cy * 60).toFixed(1)}%`);
      raf = (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) ? requestAnimationFrame(dibujar) : 0;
    };
    const seguir = () => { if (!raf) raf = requestAnimationFrame(dibujar); };
    mesa.addEventListener('pointerenter', () => { rect = mesa.getBoundingClientRect(); mesa.classList.add('activa'); });
    mesa.addEventListener('pointermove', (e) => {
      rect = rect || mesa.getBoundingClientRect();
      tx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
      ty = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
      seguir();
    });
    mesa.addEventListener('pointerleave', () => { tx = 0; ty = 0; rect = null; mesa.classList.remove('activa'); seguir(); });
    addEventListener('scroll', () => { rect = null; }, { passive: true });
  }

  /* ── las tarjetas se iluminan donde está el mouse ── */
  if (mouse.matches) {
    document.addEventListener('pointermove', (e) => {
      const el = e.target.closest && e.target.closest('.proyecto, .cert, .estudio, .contacto-links a');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${Math.round(e.clientX - r.left)}px`);
      el.style.setProperty('--my', `${Math.round(e.clientY - r.top)}px`);
    }, { passive: true });
  }

  /* ── visor: capturas del juego y certificados ── */
  const certs = [...document.querySelectorAll('.cert')];
  const GALERIAS = {
    jade: [
      ['assets/img/jade-2.jpg', 'Pelea contra un jefe mientras las torres cuidan el palacio.'],
      ['assets/img/jade-3.jpg', 'Al subir de nivel se elige una mejora entre tres.'],
      ['assets/img/jade-4.jpg', 'El mapa del Reino Celestial, una de las tres dimensiones del juego.'],
      ['assets/img/jade-5.jpg', 'En el Templo de los Ancestros, los Méritos mejoran a los héroes para siempre.'],
      ['assets/img/jade-1.jpg', 'La Biblioteca cuenta la historia de cada héroe, demonio y jefe.'],
    ],
    // el texto de cada certificado sale de su tarjeta, para no escribirlo dos veces
    cert: certs.map((b) => {
      const src = b.querySelector('img').getAttribute('src').replace('/min/', '/');
      const t = b.querySelector('.cert-txt');
      return [src, `${t.querySelector('b').textContent}. ${t.querySelector('span').textContent}, ${t.querySelector('small').textContent.toLowerCase()}.`];
    }),
  };
  const dlg = document.getElementById('galeria');
  const img = document.getElementById('galeria-img');
  const txt = document.getElementById('galeria-txt');
  const num = document.getElementById('galeria-n');
  let lista = [], idx = 0, tipo = '', origen = null;
  const mostrar = () => {
    const [src, desc] = lista[idx];
    img.src = src; img.alt = desc; txt.textContent = desc; num.textContent = `${idx + 1} de ${lista.length}`;
  };
  // la miniatura desde la que crece la foto: el certificado que se está viendo, o la portada del juego
  const miniatura = () => (tipo === 'cert'
    ? certs[idx] && certs[idx].querySelector('img')
    : origen && origen.closest('.proyecto') && origen.closest('.proyecto').querySelector('.foto img'));
  const conVista = () => typeof document.startViewTransition === 'function' && movimiento.matches;
  // la foto grande se carga antes de la transición, para que no crezca un cuadro vacío
  const cargar = (src) => new Promise((listo) => {
    const im = new Image(); im.onload = im.onerror = () => listo(); im.src = src; setTimeout(listo, 600);
  });

  // Una sola transición a la vez: cada apertura o cierre cancela la anterior y limpia los nombres,
  // para que nunca haya dos imágenes con el mismo nombre (eso corta la transición).
  let tr = null, pedido = 0;
  const limpiarNombres = () => {
    document.querySelectorAll('.cert img, .proyecto .foto img').forEach((i) => { i.style.viewTransitionName = ''; });
  };
  const transicion = (cambio, alTerminar) => {
    if (tr) tr.skipTransition();
    dlg.classList.add('vt');
    const t = document.startViewTransition(cambio);
    tr = t;
    t.ready.catch(() => {});
    t.updateCallbackDone.catch(() => {});
    t.finished.finally(() => {
      if (tr !== t) return;
      tr = null; dlg.classList.remove('vt');
      if (alTerminar) alTerminar();
    });
  };

  async function abrir(boton) {
    const mio = ++pedido;
    tipo = boton.dataset.galeria; dlg.dataset.tipo = tipo;
    lista = GALERIAS[tipo]; idx = Number(boton.dataset.i || 0); origen = boton;
    const mini = miniatura();
    if (!conVista() || !mini || dlg.open) { mostrar(); if (!dlg.open) dlg.showModal(); return; }
    await cargar(lista[idx][0]);
    if (mio !== pedido || dlg.open) return; // mientras cargaba, se pidió otra cosa
    limpiarNombres();
    mini.style.viewTransitionName = 'galeria-foto';
    transicion(() => { mini.style.viewTransitionName = ''; mostrar(); if (!dlg.open) dlg.showModal(); });
  }
  function cerrar() {
    ++pedido; // si una apertura estaba esperando la foto, ya no corre
    if (!dlg.open) return;
    const mini = miniatura();
    if (!conVista() || !mini) { if (tr) tr.skipTransition(); dlg.close(); return; }
    limpiarNombres();
    transicion(() => { dlg.close(); mini.style.viewTransitionName = 'galeria-foto'; }, limpiarNombres);
  }

  document.querySelectorAll('[data-galeria]').forEach((b) => b.addEventListener('click', () => abrir(b)));
  document.getElementById('galeria-ant').addEventListener('click', () => { idx = (idx - 1 + lista.length) % lista.length; mostrar(); });
  document.getElementById('galeria-sig').addEventListener('click', () => { idx = (idx + 1) % lista.length; mostrar(); });
  document.getElementById('galeria-cerrar').addEventListener('click', cerrar);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) cerrar(); });
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); cerrar(); });
  dlg.addEventListener('close', () => { if (origen) origen.focus({ preventScroll: true }); });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') document.getElementById('galeria-sig').click();
    if (e.key === 'ArrowLeft') document.getElementById('galeria-ant').click();
  });
})();
