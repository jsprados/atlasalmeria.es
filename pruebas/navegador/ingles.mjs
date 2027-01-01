// Prueba de la versión en inglés de la interfaz (js/ingles.js).
// 1. El fichero: cada línea «español=>inglés» lleva las mismas cifras (#), lugares (@) y meses (MES) a los dos lados, y ninguna se repite.
// 2. Los indicadores: nombre, nombre corto, unidad, aviso y motivo de no agregarse de todos ellos tienen traducción, y también su frase de
//    lectura («En 2024, la renta neta…»), con las cifras en el mismo orden que en español («menores de 18 años», «bajo el 60 %»).
// 3. En una muestra de vistas, el 99 % o más de las palabras de la interfaz están en inglés y dentro de un elemento con lang="en"
//    (queda fuera lo que se deja en español a propósito: las notas de cálculo, los apartados de Método y la lista de fuentes).
// 4. Esas vistas dan las mismas cifras en los dos idiomas, cada una con su formato («1.234,5», «12 €» y «5 %»; «1,234.5», «€12» y
//    «5%»), texto a texto y en el mismo orden.
// 5. Al volver a ES, la vista queda como estaba antes de pasar por el inglés.
// 6. La tabla del mapa, las copias y los cortes manuales leen y escriben las cifras a la inglesa.
// 7. axe-core (WCAG 2.2 AA) en tres vistas; sin errores de consola ni peticiones fuera del sitio, y en español no se pide js/ingles.js.
// Uso: node ingles.mjs --dir ../.. [--cada 8] [--solo vista1,vista2] [--out ingles.json]; con --cada 1, todas las vistas del banco
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
import { lanza, sirve, escucha, estable, resumen } from './comun.mjs';

const require = createRequire(import.meta.url);
const AXE = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const ETIQUETAS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const DIR = path.resolve(arg('dir', '../..')), OUT = arg('out', null), CADA = +arg('cada', 8), SOLO = arg('solo', null), MINIMO = 99;
const fallos = [], r = { vistas: [], pares: 0 };

// 1. el fichero
const src = fs.readFileSync(path.join(DIR, 'js/ingles.js'), 'utf8'), a0 = src.indexOf('const TXT=`') + 12, lineas = src.slice(a0, src.indexOf('`', a0)).split('\n').filter(Boolean);
const cuenta = x => [/#/g, /@/g, /MES/g].map(e => (x.match(e) || []).length).join(), vistas1 = new Set();
for (const l of lineas) { const i = l.indexOf('=>'), es = l.slice(0, i), en = l.slice(i + 2);
  if (i < 1 || !en) fallos.push(`línea sin traducción: ${l.slice(0, 80)}`);
  else if (cuenta(es) !== cuenta(en)) fallos.push(`no lleva las mismas cifras, lugares y meses: ${es.slice(0, 100)}`);
  if (vistas1.has(es)) fallos.push(`repetida: ${es.slice(0, 100)}`); vistas1.add(es) }
r.lineas = lineas.length;

const b = await lanza(), ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, locale: 'es-ES', timezoneId: 'Europe/Madrid', reducedMotion: 'reduce' });
// el sitio de prueba no es https y el navegador no le da portapapeles: se le pone uno que guarda lo que se copia
await ctx.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: async t => { window.copiado = t } } }));
const errores = [], log = [], pedidas = []; await sirve(ctx, DIR, log); const p = await ctx.newPage(); escucha(p, errores); p.on('request', q => pedidas.push(new URL(q.url()).pathname));
const abre = async (v, en) => { await p.goto('about:blank'); await p.goto(`http://atlas.test/index.html${en ? '?lang=en' : ''}#${v}${en ? '~lang=en' : ''}`); await estable(p); await despliega() };
const despliega = async () => { await p.evaluate(() => document.querySelectorAll('details').forEach(d => { d.open = true })); await p.waitForTimeout(250) };
// los ordinales ingleses y los nombres de fichero de las notas no son cifras de la vista
// los textos de la página, sin los que se dejan en español a propósito ni los rótulos y avisos que dependen del momento
const FUERA = 'script,style,noscript,.tes,#portada,#idio,#pie,#pie-en,#fuentes,#enav,#map,#wl,#calc>div,#view section[id^=m-],#view a[href="#m-en"]';
const lee = () => p.evaluate(F => { const o = [], w = document.createTreeWalker(document.body, 5, null); let n;
  while (n = w.nextNode()) { const e = n.nodeType === 3 ? n.parentElement : n; if (!e || e.closest(F)) continue;
    const mete = s => { s = (s || '').replace(/\s+/g, ' ').trim(); if (s) o.push([s, e.closest('[lang]')?.getAttribute('lang') || 'es']) };
    if (n.nodeType === 3) mete(n.data); else for (const k of ['aria-label', 'title', 'placeholder', 'alt']) mete(n.getAttribute(k)) } return o }, FUERA);
// se lee hasta que la página deja de cambiar: mientras llegan los datos hay avisos de descarga que salen y se van
const quieta = async () => { let a = await lee(); for (let i = 0; i < 12; i++) { await p.waitForTimeout(200); const b = await lee(); if (b.length === a.length && b.every((x, j) => x[0] === a[j][0])) return b; a = b } return a };
const serie = (s, en) => ((en ? s.replace(/\b\d+(?:st|nd|rd|th)\b/g, '') : s.replace(/\([^()]*\.json\)|\b[\w/-]+\.json\b/g, '')).match(/\d+(?:[.,]\d+)*/g) || []).map(x => en ? (/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(x) ? x.replace(/,/g, '') : x)
  : /^\d{1,3}(\.\d{3})+(,\d+)?$/.test(x) ? x.replace(/\./g, '').replace(',', '.') : /^\d+,\d+$/.test(x) ? x.replace(',', '.') : x);
const cifras = (L, en) => L.flatMap(([s]) => serie(s, en)).sort();
const resta = (A, B) => { const m = new Map(); for (const x of A) m.set(x, (m.get(x) || 0) + 1); for (const x of B) m.set(x, (m.get(x) || 0) - 1); return [...m].filter(([, n]) => n).map(([k, n]) => (n > 0 ? '−' : '+') + k) };
const axe = async v => { await p.evaluate(AXE); const x = await p.evaluate(async t => (await axe.run(document, { runOnly: { type: 'tag', values: t } })).violations.map(v => `${v.id}: ${v.nodes.slice(0, 3).map(n => n.target.join(' ')).join(' | ')}`), ETIQUETAS); for (const y of x) fallos.push(`axe en ${v}: ${y}`) };

// 3 a 5. la muestra
const casos = JSON.parse(fs.readFileSync(new URL('./direcciones.json', import.meta.url))).casos, todas = [...new Set(casos.map(c => (typeof c === 'string' ? c : c.hash || c.direccion || c.h || '').replace(/^.*#/, '').split('~lang')[0]).filter(Boolean))];
const muestra = SOLO ? SOLO.split(',') : [...new Set([...todas.filter((_, i) => i % CADA === 0), 'buscar-rnp-provincia-04-2024', 'zona-rnp-provincia-04-2024', 'elec-epar-municipio-04013-g20230723', 'elec-efue-provincia-04-g20230723', 'vulner-cdep-provincia-04-2026', 'trayect-ittipo-municipio-04013-2024', 'urban-ideg1-provincia-04-2026'])];
const CONAXE = new Set(['elec-epar-municipio-04013-g20230723', 'vulner-cdep-provincia-04-2026', muestra[0]]); let bien = 0, total = 0;
for (const v of muestra) {
  pedidas.length = 0; await abre(v, false); const es = await quieta(); if (pedidas.some(x => /ingles\.js$/.test(x))) fallos.push(`${v}: en español se pide js/ingles.js`);
  await p.evaluate(() => document.querySelector('#idio button[data-lang=es]').click()); await estable(p); await despliega(); const es2 = await quieta(); // la vista, ya repintada: así se compara con la vuelta
  await abre(v, true); const en = await quieta();
  const x = await p.evaluate(L => { const pal = s => (s.match(/\p{L}+/gu) || []).length, LET = /\p{Ll}/u; let si = 0, no = 0; const q = new Set(); for (const [s, l] of L) { const n = INGLES.norma(s).q; if (!LET.test(s) || !LET.test(n.replace(/MES/g, ''))) continue; if (l === 'en') si += pal(s); else { no += pal(s); for (const y of INGLES.sueltas(n)) q.add(y) } } return { si, no, q: [...q].slice(0, 8) } }, en);
  const pct = 100 * x.si / (x.si + x.no || 1), d = resta(cifras(es, false), cifras(en, true)); bien += x.si; total += x.si + x.no;
  if (pct < MINIMO - 2) fallos.push(`${v}: solo el ${pct.toFixed(1)} % en inglés; por ejemplo: ${x.q.join(' / ')}`);
  if (d.length) fallos.push(`${v}: cifras distintas en inglés (${d.slice(0, 8).join(', ')})`);
  // texto a texto: los dos idiomas pintan los mismos elementos, así que el texto número n de uno es el número n del otro
  // (salvo el rótulo «Tabla desplazable», que solo se pone a la que no cabe, y eso depende de lo largas que sean las palabras)
  const sinRotulo = L => L.filter(([s]) => !/^(Tabla desplazable|Scrollable table): /.test(s)), A = sinRotulo(es), B = sinRotulo(en);
  if (A.length !== B.length) fallos.push(`${v}: ${A.length} textos en español y ${B.length} en inglés`);
  else { const mal = A.map(([s], i) => [s, B[i][0]]).filter(([x, y]) => serie(x, false).join() !== serie(y, true).join()); r.pares += A.length;
    if (mal.length) fallos.push(`${v}: ${mal.length} textos con las cifras cambiadas; por ejemplo: «${mal[0][0].slice(0, 160)}» y «${mal[0][1].slice(0, 160)}»`) }
  const signo = B.filter(([s]) => /\d[\s\u00a0][€%]/.test(s)); if (signo.length) fallos.push(`${v}: ${signo.length} textos ingleses con el euro o el porcentaje a la española; por ejemplo: «${signo[0][0].slice(0, 120)}»`);
  if (CONAXE.has(v)) await axe(v);
  await p.click('#idio button[data-lang=es]'); await estable(p); await despliega(); const vu = await quieta(), t = L => L.map(y => y[0]), dv = resta(t(es2), t(vu));
  if (dv.length) fallos.push(`${v}: al volver a ES no queda como estaba (${dv.slice(0, 4).join(' / ')})`);
  if (await p.evaluate(() => !!document.querySelector('[data-ing]'))) fallos.push(`${v}: al volver a ES quedan marcas de idioma`);
  r.vistas.push([v, +pct.toFixed(2)]);
}
r.ingles = +(100 * bien / total).toFixed(2); if (r.ingles < MINIMO) fallos.push(`solo el ${r.ingles} % de las palabras de la interfaz está en inglés (mínimo, ${MINIMO} %)`);

// 2. los indicadores
await abre('renta-rnp-municipio-04013-2024', true);
const ind = await p.evaluate(() => { const o = []; let n = 0; for (const [k, I] of Object.entries(IND)) for (const f of ['t', 'ts', 'u', 'aviso', 'noagg', 'nomap', 'parteT']) { const v = I[f]; if (typeof v !== 'string' || !/\p{Ll}/u.test(v)) continue; n++; if (INGLES.texto(v) === null && !/^(Cs|Más País)$/.test(v)) o.push(`${k}.${f}: ${v.slice(0, 90)}`) } return { n, o } });
r.textos_indicadores = ind.n; for (const x of ind.o) fallos.push(`sin traducción, ${x}`);
const fr = await p.evaluate(() => Object.keys(IND).map(k => { const t = `En 2024, ${sujeto(k)[0]} de Almería es 4,1 %, 2,0 puntos por debajo de la de la provincia; puesto 53 de 101 municipios.`; return [k, t, INGLES.texto(t)] }));
r.frases = fr.length; for (const [k, t, e] of fr) if (!e) fallos.push(`sin frase en inglés, ${k}: ${t.slice(9, 120)}`); else if (serie(t, false).join() !== serie(e, true).join()) fallos.push(`frase con las cifras cambiadas, ${k}: ${e.slice(9, 160)}`);

// 6. tabla, copia y cortes
await p.click('#mtb'); await p.waitForTimeout(300);
r.tabla = await p.evaluate(() => [document.querySelector('#mtcap')?.textContent, document.querySelector('#mtst')?.textContent]);
if (!/^Mean net income per person by municipality, 2024 \(€\): the 103 municipalities drawn on the map$/.test(r.tabla[0] || '') || !/^Sorted by /.test(r.tabla[1] || '')) fallos.push(`la tabla del mapa no está en inglés: ${r.tabla.join(' / ')}`);
await p.click('#rkc'); await p.waitForTimeout(400); const copia = String(await p.evaluate(() => window.copiado)).split('\n'); r.copia = [copia[0], copia[1], copia[copia.length - 1]];
if (copia[0] !== 'Rank\tCode\tUnit\tInhabitants\tValue' || !/^1\t\d{5}\t[^\t]+\t[\d,]+\t€[\d,]+$/.test(copia[1]) || !/^Source: .+ Seccionado cedido por el Instituto Nacional de Estadística\.$/.test(copia[copia.length - 1])) fallos.push(`la copia del ranking no está en inglés o pierde la mención del INE: ${r.copia.join(' / ')}`);
await p.evaluate(() => { document.querySelector('#tramos details').open = true }); await p.selectOption('#trm', 'm'); await estable(p); await p.evaluate(() => { document.querySelector('#tramos details').open = true });
await p.fill('#trc', '12,000; 15,000'); await p.click('#tra'); await estable(p);
r.cortes = await p.evaluate(() => document.querySelector('#leg li.sub')?.innerText.trim()); if (r.cortes !== 'Method: manual breaks; breaks: €12,000; €15,000') fallos.push(`los cortes manuales no leen las cifras inglesas: ${r.cortes}`);

for (const e of [...new Set(errores)]) fallos.push(e); for (const l of [...new Set(log)]) fallos.push('petición ' + l);
await b.close();
const texto = `Versión en inglés: ${r.ingles} % de las palabras de la interfaz en ${muestra.length} vistas, ${r.lineas} frases, ${r.textos_indicadores} textos de indicadores; ${fallos.length} fallos`;
console.log(texto); for (const f of fallos) console.log(' - ' + f);
resumen(`### ${texto}\n${fallos.map(f => '- ' + f).join('\n')}`);
if (OUT) fs.writeFileSync(OUT, JSON.stringify({ ...r, fallos }, null, 1));
process.exit(fallos.length ? 1 : 0);
