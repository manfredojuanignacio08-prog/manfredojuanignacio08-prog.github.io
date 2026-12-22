'use strict';
// El dibujo de cada mapa, en un lienzo de 960 × 640. Cada proyecto tiene el suyo:
//   dibujo(p)  el SVG; p va delante de los id para que la portada y el mapa puedan estar juntos
//   nodos      dónde va cada rama: [x, y, lado]. lado: i (texto hacia la izquierda), d (hacia la derecha), c (centrado)
//   celu       qué parte se ve en el teléfono y en la portada
//   al(svg, i) qué se mueve al elegir la rama i
const rad = g => g * Math.PI / 180, r1 = v => Math.round(v * 10) / 10;
const polar = (x, y, r, g) => r1(x + r * Math.sin(rad(g))) + ' ' + r1(y - r * Math.cos(rad(g)));
const veces = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const marcar = (svg, i) => svg.querySelectorAll('[data-r]').forEach(e => e.classList.toggle('va', +e.dataset.r === i));

window.ESCENAS = {
  /* ---------- A Punto: la perilla del timer ---------- */
  'a-punto': {
    celu: '270 110 420 420', tapa: '230 110 500 500', nodos: [[640, 62, 'd'], [706, 320, 'd m'], [640, 578, 'd b'], [320, 578, 'i b'], [254, 320, 'i m'], [320, 62, 'i']],
    dibujo: () => {
      const guia = [[30, 'H640'], [90, 'H706'], [150, 'H640'], [210, 'H320'], [270, 'H254'], [330, 'H320']];
      return `<g fill="none" stroke="#fff" stroke-opacity=".07" stroke-width="1.500">${veces(7, i => `<circle cx="480" cy="320" r="${225 + i * 48}"/>`)}</g>
      <g fill="none" stroke="#f5efe3" stroke-width="2">${guia.map(([g], i) => {
        const [x, y] = polar(480, 320, 186, g).split(' ').map(Number), [X, Y] = [[628, 80], [694, 320], [628, 560], [332, 560], [266, 320], [332, 80]][i];
        return `<path class="guia" data-r="${i}" d="M${x} ${y}L${X} ${Y}"/>`;
      }).join('')}</g>
      <circle cx="480" cy="328" r="176" fill="#3d0c14" opacity=".5"/>
      <circle cx="480" cy="320" r="176" fill="#16130f"/>
      <path fill="none" stroke="#f5efe3" stroke-width="2" stroke-opacity=".55" d="${veces(60, i => i % 5 ? `M${polar(480, 320, 166, i * 6)}L${polar(480, 320, 156, i * 6)}` : '')}"/>
      <path fill="none" stroke="#f5efe3" stroke-width="4.500" d="${veces(12, i => `M${polar(480, 320, 167, i * 30)}L${polar(480, 320, 150, i * 30)}`)}"/>
      <circle cx="480" cy="320" r="134" fill="none" stroke="#e2596a" stroke-width="7" pathLength="360" class="arco" transform="rotate(-90 480 320)"/>
      <g class="perilla"><circle cx="480" cy="320" r="118" fill="#f5efe3"/><circle cx="480" cy="320" r="113" fill="none" stroke="#c9bda5" stroke-width="10" stroke-dasharray="4 5.850"/>
        <circle cx="480" cy="320" r="100" fill="#fffaf0"/><path d="M480 212v52" stroke="#8e2a36" stroke-width="9" stroke-linecap="round"/></g>
      <path fill="#8e2a36" fill-rule="evenodd" d="M438 356 459 290h18l21 66h-16l-4-14h-21l-4 14zm23-27h14l-7-23z"/><circle cx="509" cy="348" r="9" fill="#8e2a36"/>`;
    },
    al(svg, i, antes) {
      marcar(svg, i);
      let g = this.g ?? 30; const va = [30, 90, 150, 210, 270, 330][i]; g += ((va - g) % 360 + 540) % 360 - 180; this.g = g;
      svg.style.setProperty('--giro', g + 'deg'); svg.style.setProperty('--arco', va);
    }
  },

  /* ---------- Saldado: los tickets sobre la mesa del bar ---------- */
  'saldado': {
    celu: '330 130 300 400', tapa: '250 130 460 470', nodos: [[172, 172, 'c', -2.5], [482, 160, 'c', 1.4], [792, 176, 'c', 3], [168, 474, 'c', 2], [478, 482, 'c', -1.600], [788, 470, 'c', -3]],
    dibujo: () => `<g fill="none" stroke="#7a4a1c" stroke-opacity=".35" stroke-width="5"><circle cx="332" cy="318" r="44"/><circle cx="650" cy="330" r="40" stroke-dasharray="190 30"/></g>
      ${[[322, 306], [640, 322]].map(([x, y]) => `<g transform="translate(${x} ${y})"><circle r="46" cy="5" fill="#04281b" opacity=".45"/><circle r="44" fill="#cfe9dc" fill-opacity=".35" stroke="#e8f7ef" stroke-opacity=".75" stroke-width="3"/><circle r="36" fill="#e9a52d"/><path fill="#fff6dc" d="M-30-14c6-14 18-20 32-19 16 1 27 10 31 24 2 12-3 14-9 12-7-3-9 3-17 2s-9-8-18-6-14 4-18-1-4-7-1-12z"/><circle cx="-9" cy="17" r="3" fill="#f7cd76"/><circle cx="6" cy="21" r="2.200" fill="#f7cd76"/><path fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3" stroke-linecap="round" d="M-33-22A40 40 0 0 1-14-38"/></g>`).join('')}
      <g fill="none" stroke="#c8eedb" stroke-width="2.500" stroke-dasharray="2 9" stroke-linecap="round" stroke-opacity=".8"><path d="M172 172C260 60 390 60 482 160S700 280 792 176 860 380 788 470 560 590 478 482 260 370 168 474"/></g>
      <g class="moneda"><circle r="19" cy="3" fill="#04281b" opacity=".45"/><circle r="18" fill="#f0c04a"/><circle r="13.500" fill="none" stroke="#a87613" stroke-width="2"/><path fill="none" stroke="#8a5e0b" stroke-width="2.600" stroke-linecap="round" d="M4.500-4.500C3-7-4.500-6.500-4.500-3S5 .5 5 3.700-3 7-5 4.500M0-9V9"/></g>
      <g class="tapa-sola" transform="translate(480 330) rotate(-6)"><path fill="#04281b" opacity=".4" d="M-108-158h224v330h-224z"/><path fill="#fff" d="M-112-168h224v320l-14 13-14-13-14 13-14-13-14 13-14-13-14 13-14-13-14 13-14-13-14 13-14-13-14 13-14-13-14 13-14-13z"/><g stroke="#1b1c1f" stroke-width="9" stroke-linecap="round"><path d="M-78-124h92M-78-70h70M-78-40h92M-78-10h52"/><path stroke="#1f9d6e" d="M54-70h24M54-40h24M54-10h24"/></g><path stroke="#b9b6ad" stroke-width="4" stroke-dasharray="9 9" d="M-84 22H84"/><path fill="none" stroke="#1f9d6e" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" d="M-42 82l30 30 58-66"/></g>`,
    al(svg, i) { const [x, y] = [[262, 74], [572, 70], [872, 74], [252, 378], [562, 380], [872, 372]][i]; svg.style.setProperty('--mx', x + 'px'); svg.style.setProperty('--my', y + 'px'); }
  },

  /* ---------- Ambientes: el plano de la casa ---------- */
  'ambientes': {
    celu: '40 34 640 572', nodos: [[84, 74, 'd'], [380, 74, 'd'], [686, 74, 'd'], [84, 352, 'd'], [342, 352, 'd'], [656, 352, 'd']],
    dibujo: p => {
      const cuartos = ['M58 50h292v274H58z', 'M350 50h306v274H350z', 'M656 50h246v274H656z', 'M58 324h254v266H58z', 'M312 324h314v266H312z', 'M626 324h276v266H626z'];
      return `<defs><pattern id="${p}gr" width="20" height="20" patternUnits="userSpaceOnUse"><path fill="none" class="gr" d="M20 0H0v20"/></pattern></defs>
      <path fill="url(#${p}gr)" d="M0 0h960v640H0z"/>
      ${cuartos.map((d, i) => `<path class="cuarto" data-r="${i}" d="${d}"/>`).join('')}
      <g class="mueble" fill="none" stroke-width="2" stroke-linejoin="round">
        <path d="M296 74h34v96h-34zM296 98h34M296 122h34M296 146h34"/>
        <path d="M494 236h140v64H494zM494 252h-12v48h12M634 252h12v48h-12M494 250h140M541 250v50M588 250v50"/><circle cx="604" cy="104" r="26"/><circle cx="604" cy="104" r="6"/><path d="M604 78v52M578 104h52"/>
        <path d="M790 256h96v44h-96zM812 236h40v20h-40zM862 268h16v16h-16zM802 268h44"/>
        <path d="M218 514h78v62h-78zM218 532h78M232 514v18M282 514v18"/><circle cx="100" cy="556" r="18"/><path d="M100 538c-8 8-8 28 0 36M100 538c8 8 8 28 0 36M82 556h36"/>
        <path d="M402 536h136v36H402zM422 554m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M450 554m-9 0a9 9 0 1 0 18 0a9 9 0 1 0-18 0M484 542h42v24h-42zM505 542v-6"/>
        <path d="M812 462h74v114h-74zM812 494h74M819 468h27v20h-27zM852 468h27v20h-27zM786 552h20v24h-20z"/></g>
      <g class="muro" fill="none" stroke-width="11" stroke-linecap="square">
        <path d="M58 50h70M250 50h170M590 50h120M850 50h52v60M902 230v170M902 520v70H700M520 590H220M120 590H58V520M58 420V314M58 234V50M350 50v186M350 312v12M656 50v274M58 324h100M232 324h148M454 324h230M758 324h144M312 324v176M312 574v16M626 324v176M626 574v16"/></g>
      <g class="muro" fill="none" stroke-width="2.500"><path d="M128 46h122v9H128zM420 46h170v9H420zM710 46h140v9H710zM898 110h9v120h-9zM898 400h9v120h-9zM54 420h9v100h-9zM520 586h180v9H520zM120 586h100v9H120z"/>
        <path d="M58 314h80a80 80 0 0 0-80-80M350 312h-76a76 76 0 0 1 76-76M158 324v-74a74 74 0 0 1 74 74M380 324v-74a74 74 0 0 1 74 74M684 324v-74a74 74 0 0 1 74 74M312 574h74a74 74 0 0 0-74-74M626 574h-74a74 74 0 0 1 74-74"/>
        <path d="M58 22h844M58 14v16M350 14v16M656 14v16M902 14v16M930 50v540M922 50h16M922 324h16M922 590h16" stroke-opacity=".5" stroke-width="1.500"/></g>`;
    },
    al: marcar
  },

  /* ---------- Quantum: el átomo ---------- */
  'quantum': {
    celu: '170 44 620 552', tapa: '190 60 580 600', nodos: [[664, 62, 'd'], [798, 320, 'd m'], [664, 578, 'd b'], [296, 578, 'i b'], [162, 320, 'i m'], [296, 62, 'i']],
    dibujo: p => {
      const pun = [[615, 86, 120], [750, 320, 0], [615, 554, 60], [345, 554, 120], [210, 320, 0], [345, 86, 60]], col = ['#e8590c', '#c99400', '#1f9d5b', '#1597ad', '#2f62e8', '#7f4ee8'];
      const orb = (g, i) => `<ellipse class="orb" data-r="${i}" cx="480" cy="320" rx="270" ry="92" transform="rotate(${g} 480 320)"/>`;
      return `<defs><radialGradient id="${p}n" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#b8c1ff"/><stop offset="1" stop-color="#4a55c8"/></radialGradient></defs>
      <circle class="halo" cx="480" cy="320" r="250"/><circle class="halo" cx="480" cy="320" r="160"/>
      <g fill="none" class="orbs">${[120, 0, 60].map((g, i) => orb(g, i)).join('')}</g>
      <g class="fotones">${[120, 0, 60].map((g, i) => `<g transform="rotate(${g} 480 320)"><circle r="6" fill="${col[i * 2]}"><animateMotion dur="${7 + i * 2}s" repeatCount="indefinite" path="M210 320a270 92 0 1 1 540 0a270 92 0 1 1-540 0"/></circle></g>`).join('')}</g>
      <circle class="nucleo" cx="480" cy="320" r="66"/>
      <circle cx="480" cy="320" r="54" fill="url(#${p}n)"/><circle cx="480" cy="320" r="24" fill="none" stroke="#14172b" stroke-width="8" stroke-linecap="round" stroke-dasharray="126 25" stroke-dashoffset="120"/><circle cx="480" cy="320" r="7" fill="#14172b"/><circle cx="499" cy="339" r="9" fill="#e8590c" class="chispa"/>
      ${pun.map(([x, y], i) => `<g class="elec" data-r="${i}" style="color:${col[i]};transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="25" fill="currentColor" opacity=".2"/><circle cx="${x}" cy="${y}" r="14" fill="currentColor"/><circle cx="${x - 5}" cy="${y - 5}" r="4" fill="#fff" opacity=".75"/></g>`).join('')}`;
    },
    al(svg, i) {
      marcar(svg, i); svg.querySelectorAll('.orb').forEach(o => o.classList.toggle('va', +o.dataset.r === i % 3));
      document.getElementById('p-quantum')?.style.setProperty('--ele', ['#c94a06', '#8d6700', '#187a47', '#0f7687', '#2f62e8', '#7f4ee8'][i]);
    }
  },

  /* ---------- Control de Trama: el telar ---------- */
  'trama': {
    celu: '400 40 400 330', nodos: veces(6, i => `${i},`).split(',').filter(Boolean).map(i => [22, 122 + i * 92, 'd m']),
    dibujo: p => {
      const col = ['#f2a33a', '#e4572e', '#59b3a4', '#8fb8dc', '#d98aa5', '#b7c46a'];
      return `<defs><pattern id="${p}ur" width="14" height="14" patternUnits="userSpaceOnUse"><path fill="#dce7f0" d="M2.500 0h9v14h-9z"/><path fill="#a9bccd" d="M9.500 0h2v14h-2z"/></pattern>
      ${col.map((c, i) => `<pattern id="${p}t${i}" width="28" height="22" patternUnits="userSpaceOnUse" y="${88 + i * 92}"><path fill="${c}" d="M-3 1h20v9H-3zM25 1h6v9h-6zM11 12h20v9H11zM-3 12h6v9h-6z"/><path fill="#0c1c2e" fill-opacity=".22" d="M-3 7.500h20V10H-3zM25 7.500h6V10h-6zM11 18.500h20V21H11zM-3 18.500h6V21h-6z"/></pattern>`).join('')}
      <clipPath id="${p}c"><path d="M238 62h708v562H238z"/></clipPath></defs>
      <path fill="#f3e9d2" d="M238 8h708v36H238z"/><g class="cinta" fill="#16304d">${veces(46, i => veces(3, j => (i * 7 + j * 5 + (i * j) % 3) % 4 < 2 ? `<circle cx="${252 + i * 15}" cy="${16 + j * 10}" r="3.200"/>` : ''))}</g>
      <path fill="#0f2138" d="M238 52h708v578H238z"/><g clip-path="url(#${p}c)"><path fill="url(#${p}ur)" d="M238 52h708v578H238z"/>
      ${col.map((c, i) => `<g class="pasada" data-r="${i}" style="--k:${i}"><path fill="url(#${p}t${i})" d="M238 ${88 + i * 92}h708v66H238z"/></g>`).join('')}</g>
      <path fill="#7a4c26" d="M226 46h732v12H226zM226 624h732v12H226z"/><path fill="#94602f" d="M226 46h732v4H226zM226 624h732v4H226z"/>
      <g class="lanza"><path fill="#0c1c2e" opacity=".4" d="M-44 6h76l16 9-16 9h-76l-14-9z"/><path fill="#94602f" d="M-44-9h76L50 0 32 9h-76L-58 0z"/><path fill="#5d3a1b" d="M-32-5h52v10h-52z"/><path class="hiloL" d="M-28-2.500h44M-28 2.500h44" stroke-width="3"/></g>
      ${col.map((c, i) => `<g class="bobina" data-r="${i}" transform="translate(200 ${121 + i * 92})"><path fill="${c}" d="M-14-19h28v38h-28z"/><path stroke="#0c1c2e" stroke-opacity=".28" stroke-width="2" d="M-14-12h28M-14-5h28M-14 2h28M-14 9h28"/><path fill="#f3e9d2" d="M-19-25h38v7h-38zM-19 18h38v7h-38z"/><path stroke="${c}" stroke-width="3" d="M14 0h24"/></g>`).join('')}`;
    },
    al(svg, i) {
      marcar(svg, i); svg.style.setProperty('--ly', 121 + i * 92 + 'px'); svg.style.setProperty('--lc', ['#f2a33a', '#e4572e', '#59b3a4', '#8fb8dc', '#d98aa5', '#b7c46a'][i]);
      const l = svg.querySelector('.lanza'); l.classList.remove('cruza'); void l.getBoundingClientRect(); l.classList.add('cruza');
    }
  },

  /* ---------- EcoSmart: el tacho con sus hojas ---------- */
  'ecosmart': {
    celu: '250 90 460 470', tapa: '170 90 620 580', nodos: [[716, 142, 'c'], [752, 320, 'c'], [716, 498, 'c'], [244, 498, 'c'], [208, 320, 'c'], [244, 142, 'c']],
    dibujo: p => {
      const hoja = 'M0 0C28-66 96-104 176-102c22 0 34 10 58 14 40 8 70 34 96 88-26 54-56 80-96 88-24 4-36 14-58 14C96 104 28 66 0 0z', nervio = 'M8 0h296M70 0C96-26 120-44 150-60M140 0c26-26 50-42 80-54M210 0c20-18 38-28 58-36M70 0c26 26 50 44 80 60M140 0c26 26 50 42 80 54M210 0c20 18 38 28 58 36';
      const pos = [[562, 216, -27, 1], [590, 320, 0, 1], [562, 424, 27, 1], [398, 424, -27, -1], [370, 320, 0, -1], [398, 216, 27, -1]];
      return `<defs><clipPath id="${p}b"><path d="M404 288h152l-17 160a14 14 0 0 1-14 12h-90a14 14 0 0 1-14-12z"/></clipPath><clipPath id="${p}t"><path d="M396 270c2-52 34-84 84-84s82 32 84 84z"/></clipPath></defs>
      <circle cx="480" cy="330" r="300" class="sol"/>
      ${pos.map(([x, y, g, s], i) => `<g class="hojaV" data-r="${i}" transform="translate(${x} ${y}) rotate(${g}) scale(${s} 1)"><g class="mece"><path class="hj" d="${hoja}"/><path class="nv" d="${nervio}"/></g></g>`).join('')}
      <ellipse cx="480" cy="474" rx="104" ry="13" fill="#0c3f20" opacity=".35"/>
      <path fill="#232323" d="M404 440h14v30h-14zM542 440h14v30h-14z"/>
      <path fill="#0b3d20" d="M404 282h152v20H404z"/>
      <g class="residuos"><g data-r="0"><path fill="#cfd6da" d="M462 196h36v52h-36z"/><path fill="#e4572e" d="M462 208h36v28h-36z"/><path fill="#9aa5ab" d="M462 196h36v5h-36zM462 243h36v5h-36z"/></g></g>
      <path fill="#00c063" d="M404 288h152l-17 160a14 14 0 0 1-14 12h-90a14 14 0 0 1-14-12z"/>
      <g clip-path="url(#${p}b)" fill="#07974f"><path d="M390 350 480 280h40L392 392zM400 470 560 330v40L450 470zM500 470l60-54v54zM396 300l30-24h16l-46 40z"/></g>
      <g fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round"><path d="M466 366l14-24 14 24M505 384l13 23h-27M469 407h-27l13-23"/></g><path fill="#fff" d="M500 358l4 18-17-5zM485 398v18l-13-9zM446 391l17-6-3 18z"/>
      <g class="tapaT"><path fill="#00c063" d="M396 270c2-52 34-84 84-84s82 32 84 84z"/><g clip-path="url(#${p}t)" fill="#07974f"><path d="M390 262l70-80h34l-76 92zM470 274l80-86 24 20-60 70z"/></g><path fill="#232323" d="M388 268h184a7 7 0 0 1 7 7v8a7 7 0 0 1-7 7H388a7 7 0 0 1-7-7v-8a7 7 0 0 1 7-7z"/></g>`;
    },
    al(svg, i) { marcar(svg, i); const t = svg; t.classList.remove('abre'); void t.getBoundingClientRect(); t.classList.add('abre'); }
  },

  /* ---------- Jade Dragon: la pantalla del juego, con su arte real ---------- */
  'jade': {
    celu: '250 20 460 556', tapa: '210 0 540 660', nodos: [[112, 92, 'd m'], [112, 316, 'd m'], [112, 540, 'd m'], [712, 92, 'd m'], [712, 316, 'd m'], [712, 540, 'd m']],
    dibujo: p => {
      const im = (n, x, y, w, h, c = '') => `<image href="arte/${n}.png" x="${x}" y="${y}" width="${w}" height="${h}" ${c}/>`;
      const sprites = [['lm_torre_0', 90, 126], ['lm_estupa_0', 90, 110], ['hero_shanque_0', 90, 126], ['chiyou_0', 124, 128], ['wukong_0', 108, 126], ['ryujin_0', 116, 96]];
      return `<defs><linearGradient id="${p}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140f30"/><stop offset=".3" stop-color="#3b1e62"/><stop offset=".55" stop-color="#93375f"/><stop offset=".72" stop-color="#d9634e"/><stop offset="1" stop-color="#2b1a3c"/></linearGradient></defs>
      <path fill="url(#${p}s)" d="M-200-200h1360v1040H-200z"/>
      <g fill="#fff">${veces(46, i => `<path opacity="${.35 + (i * 37 % 60) / 100}" d="M${(i * 197) % 958} ${(i * 83) % 250}h${i % 7 ? 2 : 4}v${i % 7 ? 2 : 4}h-${i % 7 ? 2 : 4}z"/>`)}</g>
      <g class="px">${im('titulo_luna', 398, 30, 164, 164)}
      <g class="lejos">${im('titulo_karst_0', -160, -56, 1280, 720)}</g><g class="medio">${im('titulo_karst_1', -160, -10, 1280, 720)}</g>${im('titulo_karst_2', -160, -4, 1280, 720)}${im('titulo_karst_3', -160, 14, 1280, 720)}
      ${im('titulo_palacio', 302, 262, 356, 304)}</g>
      <path fill="#1a1029" d="M-200 562h1360v280H-200z"/><g fill="#e88a4c" opacity=".5">${veces(16, i => `<path d="M${330 + (i * 61) % 300} ${574 + (i * 13) % 58}h${14 + (i * 7) % 30}v2h-${14 + (i * 7) % 30}z"/>`)}</g>
      <g class="grullas">${im('xianhe_0', 590, 214, 72, 54)}${im('xianhe_2', 300, 236, 54, 40)}</g>
      <g class="dragonV"><g class="cuadros px">${veces(4, i => im(`logo_dragon_${i}`, -230, -40, 459, 81, `style="--c:${i}"`))}</g></g>
      <g class="fichasJ">${sprites.map(([n, w, h], i) => { const x = i < 3 ? 58 : 634, y = [92, 316, 540][i % 3]; return `<g class="sp" data-r="${i}" style="transform-origin:${x}px ${y + 62}px">${im(n, x - w / 2, y + 62 - h, w, h)}</g>`; }).join('')}</g>`;
    },
    al(svg, i) { marcar(svg, i); const izq = i < 3; svg.style.setProperty('--dx', izq ? '530px' : '416px'); svg.style.setProperty('--dy', [96, 226, 470][i % 3] + 'px'); svg.style.setProperty('--ds', izq ? -1 : 1); },
    figura: i => { const [n, w, h] = [['obs_farol_1', 92, 124], ['lm_pabellon_0', 196, 212], ['hero_mei_0', 100, 140], ['nian_0', 264, 208], ['kyubi_0', 284, 212], ['palacio_0', 212, 252]][i]; return { src: `arte/${n}.png`, width: w, height: h }; }
  },

  /* ---------- Del problema real al proyecto: el árbol y sus raíces ---------- */
  'problema': {
    celu: '250 -20 460 640', tapa: '150 0 660 700', nodos: [[270, 544, 'i m'], [692, 550, 'd m'], [238, 330, 'i m'], [722, 322, 'd m'], [260, 112, 'i m'], [704, 112, 'd m']],
    dibujo: () => {
      const ramas = ['M470 440C452 500 400 530 302 544', 'M490 440c14 58 70 96 168 108', 'M472 380C430 372 380 330 272 330', 'M488 350c50 0 90-28 198-28', 'M474 270C450 190 390 118 294 112', 'M486 262c18-84 80-146 184-150'];
      const copa = [[480, 110, 92], [400, 150, 74], [566, 150, 78], [350, 214, 60], [614, 222, 62], [440, 220, 80], [530, 222, 82], [480, 60, 60]];
      return `<path class="t1" d="M-3000 436H-200v-8c180-14 340 12 520 4s260-18 420-8 280 2 420 2h2800v2400H-3000z"/><path class="t2" d="M-3000 500H-200c220 18 380-14 560 2s380 22 800-6h2800v2400H-3000z"/><path class="t3" d="M-3000 588H-200c260-12 420 16 640 6s460-10 720 4h2800v2400H-3000z"/>
      <g class="piedra"><ellipse cx="86" cy="476" rx="15" ry="9"/><ellipse cx="884" cy="466" rx="19" ry="11"/><ellipse cx="800" cy="618" rx="22" ry="11"/><ellipse cx="452" cy="606" rx="15" ry="8"/><ellipse cx="560" cy="478" rx="9" ry="6"/><ellipse cx="140" cy="616" rx="18" ry="10"/></g>
      <g class="copa">${copa.map(([x, y, r], i) => `<circle cx="${x}" cy="${y}" r="${r}" class="c${i % 3}"/>`).join('')}</g>
      <path class="tronco" d="M446 446c18-50 20-110 14-190-4-40 0-70 20-90 20 20 24 50 20 90-6 80-4 140 14 190z"/>
      <g fill="none" stroke-linecap="round">${ramas.map((d, i) => `<path class="rm" data-r="${i}" d="${d}" stroke-width="${i < 2 ? 15 : 13}"/><path class="sv" data-r="${i}" pathLength="1" d="${d}" stroke-width="6"/>`).join('')}
      <path class="rm" stroke-width="7" d="M480 440c4 60-8 100-2 150M440 512c-30 30-52 44-96 58M540 526c26 34 50 50 92 66"/></g>
      <g class="flores">${copa.slice(0, 7).map(([x, y, r], i) => `<circle cx="${x + (i % 2 ? r * .4 : -r * .35)}" cy="${y + (i % 3 - 1) * r * .4}" r="8"/>`).join('')}</g>
      <g class="brotes">${[[302, 544], [658, 548], [272, 330], [686, 322], [294, 112], [670, 112]].map(([x, y], i) => `<g class="br" data-r="${i}" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="17"/><text x="${x}" y="${y + 6.500}">${i + 1}</text></g>`).join('')}</g>`;
    },
    al(svg, i) { marcar(svg, i); svg.querySelectorAll('.sv,.br').forEach(e => e.classList.toggle('ya', +e.dataset.r <= i)); }
  }
};
