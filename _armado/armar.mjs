// Arma las páginas del sitio a partir de contenido.mjs y las plantillas de cada versión.
// Uso: node _armado/armar.mjs            (A en /a/ y B en /b/, para comparar)
//      node _armado/armar.mjs a          (A en la raíz y B en /b/)
//      node _armado/armar.mjs b          (B en la raíz y A en /a/)
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as A from './a.mjs';
import * as B from './b.mjs';
import { favicon as faviconA } from './logo-a.mjs';

const sitio = join(dirname(fileURLToPath(import.meta.url)), '..');
const raiz = process.argv[2];
const versiones = [
  { nombre: 'a', plantillas: A, carpeta: raiz === 'a' ? '' : 'a' },
  { nombre: 'b', plantillas: B, carpeta: raiz === 'b' ? '' : 'b' },
];

const paginas = ['inicio', 'proyectos', 'proyecto', 'recorrido', 'formacion'];
let total = 0;
for (const v of versiones) {
  for (const nombre of paginas) {
    const fn = v.plantillas[nombre];
    if (!fn) continue;
    const salida = [fn(v.carpeta)].flat();
    for (const p of salida) {
      const archivo = join(sitio, v.carpeta, p.ruta, 'index.html');
      await mkdir(dirname(archivo), { recursive: true });
      await writeFile(archivo, p.html);
      total++;
    }
  }
}
await writeFile(join(sitio, 'assets/a/favicon.svg'), faviconA + '\n');
console.log(`${total} páginas armadas` + (raiz ? ` (en la raíz: versión ${raiz.toUpperCase()})` : ' (A en /a/, B en /b/)'));
