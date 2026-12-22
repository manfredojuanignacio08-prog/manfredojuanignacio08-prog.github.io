'use strict';
// Elige el mapa (visor.html?m=saldado) y le entrega los datos al visor sin servidor: así abre también con doble clic.
(() => {
  const sitios = { 'a-punto': 'A Punto', 'saldado': 'Saldado', 'ambientes': 'Ambientes', 'quantum': 'Quantum', 'trama': 'Control de Inserción de Trama', 'ecosmart': 'EcoSmart', 'jade': 'Empires of the Jade Dragon' };
  const pedido = new URLSearchParams(location.search).get('m'), sitio = Object.hasOwn(sitios, pedido) ? pedido : 'a-punto';
  window.__SITIO = sitio;
  document.title = 'Mapa del código de ' + sitios[sitio];
  const cargar = src => new Promise((si, no) => { const s = document.createElement('script'); s.src = src; s.onload = si; s.onerror = no; document.body.append(s); });
  const json = (x, status = 200) => Promise.resolve(new Response(JSON.stringify(x), { status, headers: { 'Content-Type': 'application/json' } }));
  let fuente = null;
  window.fetch = url => {
    const u = new URL(url, 'https://mapa.local/'), que = u.pathname.split('/').pop(), M = window.MAPA_CODIGO;
    if (que === 'knowledge-graph.json') return json(M.grafo);
    if (que === 'config.json') return json({ outputLanguage: 'es' });
    // El código pesa más que el mapa: se baja la primera vez que alguien lo pide.
    if (que === 'file-content.json') return (M.conCodigo ? (fuente ??= cargar('datos/' + sitio + '-fuente.js')) : Promise.resolve()).then(() => {
      const c = window.MAPA_FUENTE?.[u.searchParams.get('path')];
      return c ? json(c) : json({ error: M.aviso || 'El código de esta pieza no está en el mapa.' }, 404);
    }, () => { fuente = null; return json({ error: 'No se pudo bajar el código. Probá de nuevo.' }, 503); });
    return json({}, 404);
  };
  cargar('datos/' + sitio + '.js').then(() => cargar('visor.js')).catch(() => { document.getElementById('root').textContent = 'No se pudo cargar el mapa. Probá recargar la página.'; });
})();
