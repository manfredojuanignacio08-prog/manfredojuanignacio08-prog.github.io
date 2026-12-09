// Versión A, «Placa»: tema, filtros de proyectos y visor de capturas y certificados.
(() => {
  const raiz = document.documentElement;
  const oscuroSistema = matchMedia('(prefers-color-scheme: dark)');
  const movimiento = matchMedia('(prefers-reduced-motion: no-preference)');

  /* ── tema ── */
  const botonTema = document.getElementById('tema');
  if (botonTema) {
    const esOscuro = () => raiz.dataset.tema ? raiz.dataset.tema === 'oscuro' : oscuroSistema.matches;
    const rotular = () => botonTema.setAttribute('aria-label', esOscuro() ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    botonTema.addEventListener('click', () => {
      raiz.dataset.tema = esOscuro() ? 'claro' : 'oscuro';
      try { localStorage.setItem('tema', raiz.dataset.tema); } catch (e) {}
      rotular();
    });
    oscuroSistema.addEventListener('change', rotular);
    rotular();
  }

  /* ── filtros: solo aparecen si este script corre; sin él se ven todos los proyectos ── */
  const barraFiltros = document.querySelector('.filtros');
  if (barraFiltros) {
    const botones = [...barraFiltros.querySelectorAll('.filtro')];
    const items = [...document.querySelectorAll('.lista-proyectos > li')];
    const estado = document.getElementById('filtro-estado');
    barraFiltros.hidden = false;
    const aplicar = (f) => {
      let n = 0;
      items.forEach((li) => { const ok = f === 'todos' || li.dataset.cat.split(' ').includes(f); li.hidden = !ok; if (ok) n++; });
      botones.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtro === f)));
      if (estado) estado.textContent = `${n} ${n === 1 ? 'proyecto' : 'proyectos'}`;
    };
    botones.forEach((b) => b.addEventListener('click', () => {
      const f = b.dataset.filtro;
      if (movimiento.matches && typeof document.startViewTransition === 'function') {
        raiz.classList.add('filtrando');
        const t = document.startViewTransition(() => aplicar(f));
        t.finished.finally(() => raiz.classList.remove('filtrando'));
      } else {
        aplicar(f);
      }
    }));
  }

  /* ── visor: capturas de un proyecto o certificados ── */
  const visor = document.getElementById('visor');
  if (visor) {
    const img = document.getElementById('visor-img');
    const txt = document.getElementById('visor-txt');
    const num = document.getElementById('visor-n');
    let lista = [], idx = 0, origen = null;
    const mostrar = () => {
      const b = lista[idx];
      img.src = b.dataset.src; img.alt = b.dataset.alt;
      txt.textContent = b.dataset.alt;
      num.textContent = `${idx + 1} de ${lista.length}`;
    };
    const mover = (d) => { idx = (idx + d + lista.length) % lista.length; mostrar(); };
    document.querySelectorAll('[data-visor]').forEach((b) => b.addEventListener('click', () => {
      lista = [...document.querySelectorAll(`[data-visor="${b.dataset.visor}"]`)];
      idx = lista.indexOf(b); origen = b;
      visor.dataset.tipo = b.dataset.tipo || '';
      mostrar();
      visor.showModal();
    }));
    document.getElementById('visor-ant').addEventListener('click', () => mover(-1));
    document.getElementById('visor-sig').addEventListener('click', () => mover(1));
    document.getElementById('visor-cerrar').addEventListener('click', () => visor.close());
    visor.addEventListener('click', (e) => { if (e.target === visor) visor.close(); });
    visor.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') mover(1);
      if (e.key === 'ArrowLeft') mover(-1);
    });
    visor.addEventListener('close', () => { if (origen) origen.focus({ preventScroll: true }); });
  }
})();
