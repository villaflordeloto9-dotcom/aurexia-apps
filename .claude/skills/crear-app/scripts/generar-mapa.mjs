#!/usr/bin/env node
// Genera docs/spec/mapa.html, docs/spec/estado.json (lo lee el panel del plugin) y la tabla de trazabilidad de 03-tareas.md,
// a partir de 01-requisitos.md y 03-tareas.md. Calcula también el presupuesto: tokens y tiempo estimados, gastados y restantes.
// Uso (desde la raíz del proyecto):  node <ruta-de-la-skill>/scripts/generar-mapa.mjs [carpeta-spec] [color-acento]
// 03-tareas.md es la única fuente de verdad: no edites el mapa ni la tabla de trazabilidad a mano.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const spec = process.argv[2] || 'docs/spec';
const accent = process.argv[3];
const root = resolve(spec, '..', '..');
const read = (f) => (existsSync(join(spec, f)) ? readFileSync(join(spec, f), 'utf8') : '');

const reqMd = read('01-requisitos.md');
let tasksMd = read('03-tareas.md');
if (!tasksMd) { console.error(`No encuentro ${join(spec, '03-tareas.md')}`); process.exit(1); }

const STATES = { ' ': 'pendiente', '~': 'en-curso', 'x': 'hecha', 'X': 'hecha', '!': 'bloqueada', '-': 'fuera-de-alcance' };
const app = (tasksMd.match(/^# Tareas · (.+)$/m) || reqMd.match(/^# Requisitos · (.+)$/m) || [, 'Mi app'])[1].trim();
const vision = ((reqMd.match(/\*\*En una frase:\*\*\s*(.+)/) || [, ''])[1]).trim();
const modo = ((reqMd + tasksMd).match(/\bModo:\s*\**\s*(prototipo|producto)/i) || [, ''])[1].toLowerCase();

// Requisitos. Un requisito sacado del alcance se marca en su título: «### R5 · Emails (fuera de alcance, D22)».
const requisitos = [];
const FUERA = /fuera de alcance/i;
for (const m of reqMd.matchAll(/^###\s+(R\d+)\s+·\s+(.+)$/gm)) {
  requisitos.push({ id: m[1], titulo: m[2].replace(/\s*\((?:[^)]*fuera de alcance[^)]*)\)\s*$/i, '').trim(), fuera: FUERA.test(m[2]) });
}
for (const m of reqMd.matchAll(/^\|\s*(NF\d+)\s*\|\s*([^|]+?)\s*\|\s*([^|]+?)\s*\|/gm)) {
  const txt = m[3].length > 90 ? m[3].slice(0, 87) + '…' : m[3];
  requisitos.push({ id: m[1], titulo: `${m[2]}: ${txt}`, fuera: FUERA.test(m[3]) });
}

// Tareas. Sublíneas: Archivos, Cubre, Depende de, Esfuerzo (S, M o L), Comprobar.
// «## Necesitas» lista lo que el usuario tiene que conseguir (cuentas, claves): «- [ ] Proyecto de Supabase».
const necesitas = [];
let enNecesitas = false;
const fases = [];
let fase = null, task = null;
const lines = tasksMd.split('\n');
const trazIdx = lines.findIndex((l) => /^##\s+Trazabilidad/i.test(l));
for (const line of trazIdx >= 0 ? lines.slice(0, trazIdx) : lines) {
  let m;
  if ((m = line.match(/^##\s+(F\d+)\s+·\s+(.+)$/))) { enNecesitas = false; fase = { id: m[1], nombre: m[2].trim(), tareas: [] }; fases.push(fase); task = null; continue; }
  if (/^##\s/.test(line)) { fase = null; task = null; enNecesitas = /^##\s+Necesitas/i.test(line); continue; }
  if (enNecesitas && (m = line.match(/^- \[([ xX])\]\s+(.+)$/))) { necesitas.push({ texto: m[2].replace(/`/g, '').trim(), hecho: m[1] !== ' ' }); continue; }
  if (!fase) continue;
  if ((m = line.match(/^- \[([ ~xX!\-])\]\s+\*\*(T[\d.]+)\*\*\s+(.+)$/))) {
    task = { id: m[2], titulo: m[3].replace(/`/g, '').trim(), estado: STATES[m[1]], cubre: [], comprobar: '', depende: [], archivos: [], esfuerzo: 'M' };
    fase.tareas.push(task); continue;
  }
  if (!task) continue;
  if ((m = line.match(/^\s+-\s+Cubre:\s*(.+)$/))) task.cubre = m[1].match(/\b(?:R|NF)\d+\b/g) || [];
  else if ((m = line.match(/^\s+-\s+Comprobar:\s*(.+)$/))) task.comprobar = m[1].replace(/`/g, '').trim();
  else if ((m = line.match(/^\s+-\s+Depende de:\s*(.+)$/))) task.depende = m[1].match(/\bT[\d.]+\d\b/g) || [];
  else if ((m = line.match(/^\s+-\s+Esfuerzo:\s*\**\s*([SML])\b/i))) task.esfuerzo = m[1].toUpperCase();
  else if ((m = line.match(/^\s+-\s+Archivos:\s*(.+)$/))) task.archivos = [...m[1].matchAll(/`([^`]+)`/g)].map((x) => x[1]);
}

const all = fases.flatMap((f) => f.tareas);
const activas = all.filter((t) => t.estado !== 'fuera-de-alcance');
const byId = Object.fromEntries(all.map((t) => [t.id, t]));

// Tabla de trazabilidad generada (sustituye todo lo que haya bajo «## Trazabilidad»).
const filas = requisitos.map((r) => {
  const ts = all.filter((t) => t.cubre.includes(r.id));
  const vivas = ts.filter((t) => t.estado !== 'fuera-de-alcance');
  let estado;
  if (r.fuera || (ts.length && !vivas.length)) estado = 'Fuera de alcance';
  else if (!vivas.length) estado = '⚠ Sin tareas';
  else if (vivas.every((t) => t.estado === 'hecha')) estado = 'Sí';
  else estado = `En curso (${vivas.filter((t) => t.estado === 'hecha').length}/${vivas.length})`;
  return `| ${r.id} | ${ts.map((t) => t.id).join(', ') || '—'} | ${estado} |`;
});
const tabla = ['## Trazabilidad', '', '> Generada por `generar-mapa.mjs`: no la edites a mano.', '', '| Requisito | Tareas | ¿Cubierto? |', '|---|---|---|', ...filas, ''].join('\n');
const head = (trazIdx >= 0 ? lines.slice(0, trazIdx).join('\n') : tasksMd).replace(/\s+$/, '');
tasksMd = `${head}\n\n${tabla}`;
writeFileSync(join(spec, '03-tareas.md'), tasksMd);

// Color: el acento se usa en barras y bordes; para texto pequeño se aclara hasta llegar a contraste AA (4,5:1) sobre el fondo.
const BG = '#0e1621';
const rgb = (h) => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map((c) => c + c).join(''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const hex = (c) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
function textoLegible(h) {
  let c = rgb(h);
  for (let i = 0; i < 20 && ratio(c, rgb(BG)) < 4.5; i++) c = c.map((v) => v + (255 - v) * 0.12);
  return hex(c);
}

// Presupuesto. Cada tarea pesa según su esfuerzo; el gasto por unidad sale de una construcción real medida
// (prototipo de 16 tareas: 28,9 M de tokens, 217.000 de salida, 39 min) y se recalibra con el consumo real
// del proyecto cuando el panel del plugin lo va apuntando en consumo.json.
const UNIDADES = { S: 1, M: 2, L: 4 };
const REFERENCIA = { tokens: 900000, salida: 7000, minutos: 1.25 };
const peso = (ts) => ts.reduce((n, t) => n + UNIDADES[t.esfuerzo], 0);
let consumo = null;
try { consumo = JSON.parse(read('consumo.json') || 'null'); } catch { consumo = null; }
const hechas = activas.filter((t) => t.estado === 'hecha');
const medidas = hechas.filter((t) => consumo && consumo.porTarea && consumo.porTarea[t.id] && consumo.porTarea[t.id].tokens > 0);
let ritmo = REFERENCIA, origen = 'referencia';
if (medidas.length >= 2) {
  const u = peso(medidas), s = (k) => medidas.reduce((n, t) => n + (consumo.porTarea[t.id][k] || 0), 0);
  ritmo = { tokens: s('tokens') / u, salida: s('salida') / u, minutos: (s('ms') / 60000) / u || REFERENCIA.minutos };
  origen = 'medido';
} else if (consumo && consumo.tokens > 0 && hechas.length >= 2) {
  const u = peso(hechas);
  ritmo = { tokens: consumo.tokens / u, salida: (consumo.salida || 0) / u, minutos: (consumo.minutos || 0) / u || REFERENCIA.minutos };
  origen = 'medido';
}
const por = (u) => ({ tokens: Math.round(u * ritmo.tokens), salida: Math.round(u * ritmo.salida), minutos: Math.round(u * ritmo.minutos) });
const uTotal = peso(activas), uHechas = peso(hechas);
const presupuesto = {
  origen,
  unidades: { total: uTotal, hechas: uHechas, restantes: uTotal - uHechas },
  total: por(uTotal),
  restante: por(uTotal - uHechas),
  gastado: consumo && consumo.tokens > 0 ? { tokens: consumo.tokens, salida: consumo.salida || 0, minutos: Math.round(consumo.minutos || 0), usd: consumo.usd } : null,
};

const plan = { app, vision, modo, actualizado: new Date().toISOString().slice(0, 10), requisitos, fases, presupuesto, necesitas };
let html = readFileSync(join(here, '..', 'plantillas', 'mapa.html'), 'utf8');
const json = JSON.stringify(plan, null, 2).replace(/</g, '\\u003c');
html = html.replace(/(<script id="plan" type="application\/json">)[\s\S]*?(<\/script>)/, (_, a, b) => `${a}\n${json}\n${b}`);
if (accent && /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(accent)) {
  html = html.replace(/--acc:#[0-9a-fA-F]+/, `--acc:${accent}`).replace(/--acc-txt:#[0-9a-fA-F]+/, `--acc-txt:${textoLegible(accent)}`);
}
writeFileSync(join(spec, 'mapa.html'), html);

// estado.json: lo mismo que el mapa, en pequeño, para el panel del plugin y para cualquier otra herramienta.
const actual = activas.find((t) => t.estado === 'en-curso') || activas.find((t) => t.estado === 'pendiente') || null;
const estado = {
  app, modo, actualizado: plan.actualizado,
  hechas: hechas.length, total: activas.length,
  bloqueadas: activas.filter((t) => t.estado === 'bloqueada').map((t) => ({ id: t.id, titulo: t.titulo })),
  actual: actual && { id: actual.id, titulo: actual.titulo, estado: actual.estado, comprobar: actual.comprobar },
  fases: fases.map((f) => { const a = f.tareas.filter((t) => t.estado !== 'fuera-de-alcance'); return { id: f.id, nombre: f.nombre, hechas: a.filter((t) => t.estado === 'hecha').length, total: a.length }; }),
  tareas: activas.map((t) => ({ id: t.id, estado: t.estado, unidades: UNIDADES[t.esfuerzo] })),
  presupuesto, necesitas,
};
writeFileSync(join(spec, 'estado.json'), JSON.stringify(estado, null, 2) + '\n');

// Resumen y avisos.
const done = activas.filter((t) => t.estado === 'hecha').length;
const fuera = all.length - activas.length;
console.log(`Mapa generado: ${join(spec, 'mapa.html')} · ${done}/${activas.length} tareas hechas${fuera ? ` · ${fuera} fuera de alcance` : ''} · ${fases.length} fases`);
console.log(`Trazabilidad regenerada en ${join(spec, '03-tareas.md')}`);
const M = (n) => (n >= 1e6 ? (n / 1e6).toFixed(1).replace('.', ',') + ' M' : Math.round(n / 1000) + ' k');
console.log(`Presupuesto (${origen}): total ~${M(presupuesto.total.tokens)} tokens y ~${presupuesto.total.minutos} min de agente · quedan ~${M(presupuesto.restante.tokens)} tokens y ~${presupuesto.restante.minutos} min${presupuesto.gastado ? ` · gastado ${M(presupuesto.gastado.tokens)}` : ''}`);
const faltan = necesitas.filter((n) => !n.hecho);
if (faltan.length) console.log(`Necesitas todavía: ${faltan.map((n) => n.texto).join(' · ')}`);
const avisos = [];
const cubiertos = new Set(activas.flatMap((t) => t.cubre));
const huerfanos = requisitos.filter((r) => !r.fuera && !cubiertos.has(r.id)).map((r) => r.id);
if (huerfanos.length) avisos.push(`requisitos sin ninguna tarea: ${huerfanos.join(', ')}`);
const sinCheck = activas.filter((t) => !t.comprobar).map((t) => t.id);
if (sinCheck.length) avisos.push(`tareas sin línea «Comprobar»: ${sinCheck.join(', ')}`);
for (const t of activas) {
  if (t.estado !== 'hecha' && t.estado !== 'en-curso') continue;
  const pend = t.depende.filter((d) => byId[d] && byId[d].estado !== 'hecha' && byId[d].estado !== 'fuera-de-alcance');
  if (pend.length) avisos.push(`${t.id} está ${t.estado} pero depende de ${pend.join(', ')}, que no está hecha`);
  if (!byId[t.id]) continue;
  for (const d of t.depende) if (!byId[d]) avisos.push(`${t.id} depende de ${d}, que no existe`);
}
for (const t of activas.filter((x) => x.estado === 'hecha')) {
  const faltan = t.archivos.filter((f) => !/[*?]|y relacionados/.test(f) && !existsSync(join(root, f)));
  if (faltan.length) avisos.push(`${t.id} está hecha pero no existen: ${faltan.join(', ')} (revisa el estado o la línea «Archivos»)`);
}
const rango = { prototipo: [12, 20], producto: [25, 45] }[modo];
if (rango && (activas.length < rango[0] || activas.length > rango[1])) avisos.push(`modo ${modo}: ${activas.length} tareas activas (lo esperado es ${rango[0]}–${rango[1]})`);
for (const a of avisos) console.log(`AVISO: ${a}`);
