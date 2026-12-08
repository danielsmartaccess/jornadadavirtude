// F5.2 - mede passagens compartilhadas entre evidencias do lote 1.
// Uso: node medir-passagens.mjs <repo> <dirFontes>
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const [repo, fontesDir] = process.argv.slice(2);
if (!repo || !fontesDir) { console.error('uso: node medir-passagens.mjs <repo> <dirFontes>'); process.exit(1); }

const j = (p) => JSON.parse(readFileSync(join(repo, p), 'utf8'));
const evidencias = j('src/data/curadoria/evidencias.json').evidencias;
const relacoes = j('src/data/thinker-virtues.json').thinkerVirtues ?? j('src/data/thinker-virtues.json');

const ARQUIVO = {
  W01: 'nicomachaen.txt',
  W02: 'republic.txt',
  'Platão, Apologia de Sócrates': 'apology.html',
  'Platão, O Banquete': 'symposium.html',
  'Platão, Mênon': 'meno.html',
};

if (!existsSync(fontesDir)) {
  console.error(`diretorio de fontes nao encontrado: ${fontesDir}`);
  console.error('esperado: os arquivos do Internet Classics Archive usados na pesquisa do lote 1');
  console.error(`arquivos: ${Object.values(ARQUIVO).join(', ')}`);
  process.exit(2);
}
const faltando = [...new Set(Object.values(ARQUIVO))].filter((n) => !existsSync(join(fontesDir, n)));
if (faltando.length) {
  console.error(`fontes ausentes em ${fontesDir}: ${faltando.join(', ')}`);
  process.exit(2);
}

const cache = new Map();
function texto(nome) {
  if (cache.has(nome)) return cache.get(nome);
  let t = readFileSync(join(fontesDir, nome), 'utf8');
  if (nome.endsWith('.html')) {
    t = t.replace(/<[^>]+>/g, ' ')
         .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&')
         .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
         .replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  }
  t = t.replace(/\s+/g, ' ');
  cache.set(nome, t);
  return t;
}

// extrai o trecho citado mais longo de `localizacao`
function trecho(loc) {
  const cands = [...loc.matchAll(/[“"]([^”"]{12,})[”"]/g)].map((m) => m[1]);
  if (!cands.length) return null;
  return cands.sort((a, b) => b.length - a.length)[0].replace(/\s+/g, ' ').trim();
}

const itens = [];
const naoLocalizados = [];
for (const e of evidencias) {
  const chave = e.obraId ?? e.obraDescricao;
  const arq = ARQUIVO[chave];
  const t = trecho(e.localizacao ?? '');
  if (!arq || !t) { naoLocalizados.push([e.id, arq ? 'sem trecho citado' : `obra sem fonte: ${chave}`]); continue; }
  const src = texto(arq);
  let pos = src.indexOf(t);
  if (pos < 0) { // tolera reticencias internas: usa o primeiro fragmento longo
    const frag = t.split(/\s*(?:\.\.\.|…)\s*/).sort((a, b) => b.length - a.length)[0];
    pos = frag && frag.length >= 20 ? src.indexOf(frag) : -1;
  }
  if (pos < 0) { naoLocalizados.push([e.id, `trecho nao encontrado em ${arq}`]); continue; }
  const rel = relacoes.find((r) => r.id === e.relacaoId);
  itens.push({ id: e.id, arq, pos, fim: pos + t.length, nivel: e.nivel, prioridade: rel?.priority ?? null,
               virtude: rel?.virtueId ?? null, tipoRelacao: e.tipoRelacao, chars: t.length });
}

console.log(`localizados: ${itens.length}/${evidencias.length}`);
for (const [id, m] of naoLocalizados) console.log(`  NAO LOCALIZADO ${id}: ${m}`);

const pares = [];
for (let a = 0; a < itens.length; a++) for (let b = a + 1; b < itens.length; b++) {
  const x = itens[a], y = itens[b];
  if (x.arq !== y.arq) continue;
  const sobrepoe = x.pos < y.fim && y.pos < x.fim;
  const d = sobrepoe ? 0 : (x.pos < y.pos ? y.pos - x.fim : x.pos - y.fim);
  if (d <= 3000) pares.push({ a: x, b: y, d, sobrepoe });
}
pares.sort((p, q) => p.d - q.d);

const faixa = (p) => (p.sobrepoe || p.d <= 60 ? 'mesma frase' : p.d < 700 ? 'adjacente' : 'mesma regiao');
const conta = { 'mesma frase': 0, adjacente: 0, 'mesma regiao': 0 };
const envolvidas = new Set();
let doisF1 = 0, duasP1 = 0;

console.log('\n| par | obra | dist | faixa | niveis | prioridades |');
console.log('|---|---|---|---|---|---|');
for (const p of pares) {
  const f = faixa(p); conta[f]++;
  envolvidas.add(p.a.id); envolvidas.add(p.b.id);
  if (p.a.nivel === 'F1' && p.b.nivel === 'F1') doisF1++;
  if (p.a.prioridade === 1 && p.b.prioridade === 1) duasP1++;
  console.log(`| ${p.a.id} + ${p.b.id} | ${p.a.arq} | ${p.sobrepoe ? 'sobrepostos' : p.d} | ${f} | ${p.a.nivel}/${p.b.nivel} | ${p.a.prioridade}/${p.b.prioridade} |`);
}
console.log(`\npares: ${pares.length} | faixas: ${JSON.stringify(conta)}`);
console.log(`evidencias envolvidas: ${envolvidas.size} de ${evidencias.length}`);
console.log(`pares com dois F1: ${doisF1} | pares com duas prioridades 1: ${duasP1}`);
// priority null = referencia nao ranqueada; e o valor correto para 45 das 189 relacoes. Nao e defeito.
const semPrioridade = itens.filter((i) => i.prioridade === null).map((i) => i.id);
console.log(`evidencias de relacao nao ranqueada (priority null, valor normal): ${JSON.stringify(semPrioridade)}`);
const nulos = relacoes.filter((r) => r.priority === null).length;
console.log(`relacoes nao ranqueadas no acervo: ${nulos} de ${relacoes.length}`);
