#!/usr/bin/env node
/* bancada.mjs: roda os textos EXATOS do kit contra clientes fictícios e confere o resultado.
   Usa o Claude Code da sua assinatura (claude -p), sem as suas regras pessoais e sem ferramentas.
   As instruções e o dossiê entram como contexto do sistema, no lugar do Projeto do claude.ai.
   GASTA a cota do seu plano. Repetir continua de onde parou.
     node bancada/bancada.mjs --modelo <id> --rodadas 3 [--ensaio] */
import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os';
import { spawn } from 'node:child_process'; import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const R = createRequire(import.meta.url)('../kit/mesa/regras.js');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const MODELO = arg('modelo'), RODADAS = +arg('rodadas', 3), ENSAIO = process.argv.includes('--ensaio');
if (!MODELO) { console.error('falta --modelo <id do modelo do Claude>'); process.exit(1); }
const BRUTO = path.join(RAIZ, 'bancada/bruto', MODELO); fs.mkdirSync(BRUTO, { recursive: true });
const le = p => fs.readFileSync(path.join(RAIZ, p), 'utf8');
const etapa = n => le('kit/etapas/' + fs.readdirSync(path.join(RAIZ, 'kit/etapas')).find(f => f.startsWith(n + '-')));
const troca = (t, pares) => pares.reduce((s, [a, b]) => { if (!s.includes(a)) throw Error('não achei no kit: ' + a); return s.replace(a, () => b); }, t);
const sistema = d => le('kit/instrucoes-do-projeto.txt') + '\n\n<arquivo nome="dossie.md">\n' + d + '\n</arquivo>';
const PLANT = JSON.parse(le('bancada/pecas-plantadas.json')), CLIENTES = Object.keys(PLANT);
let chamadas = 0;
const VAZIA = fs.mkdtempSync(path.join(os.homedir(), '.bancada-'));
const emCurso = {};
function claude(nome, sys, pedido) { return (emCurso[nome] ??= chama(nome, sys, pedido)); }
function chama(nome, sys, pedido) {
  const arq = path.join(BRUTO, nome + '.md');
  if (fs.existsSync(arq)) return Promise.resolve(fs.readFileSync(arq, 'utf8'));
  chamadas++; if (ENSAIO) return Promise.resolve('');
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => k === 'CLAUDE_CONFIG_DIR' || !/^(CLAUDE|ANTHROPIC)/.test(k)));
  env.CLAUDE_CODE_DISABLE_AUTO_MEMORY = '1';
  return new Promise((ok, ruim) => {
    const p = spawn('claude', ['-p', '--model', MODELO, '--setting-sources', 'project', '--strict-mcp-config', '--no-session-persistence',
      '--tools', '', '--system-prompt', sys, '--output-format', 'json'], { cwd: VAZIA, env, timeout: 400000 });
    let o = '', e = ''; p.stdout.on('data', x => o += x); p.stderr.on('data', x => e += x);
    p.on('close', () => { try { const j = JSON.parse(o); if (j.is_error) throw Error(j.result); fs.writeFileSync(arq, j.result); ok(j.result); }
      catch (x) { ruim(Error(nome + ': ' + (x.message || '') + e.slice(-200))); } });
    p.stdin.end(pedido);
  });
}
const pecaTxt = p => `### PEÇA ${p.n} · ${p.tipo} · teste\n${p.texto}`;
const norm = t => t.replace(/[“”"«»*`]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();

async function revisao(c, r) {
  const t = await claude(`revisao__${path.basename(c)}__${r}`, sistema(le(c + '/dossie.md')), troca(etapa(5), [['[cole aqui]', PLANT[c].map(pecaTxt).join('\n\n')]]));
  const linhas = t.split('\n').filter(l => /^\|/.test(l)).map(l => l.split('|').slice(1, -1).map(x => x.trim()));
  return PLANT[c].map(p => {
    const m = linhas.filter(l => (l[0].match(/\d+/) || [])[0] == p.n), v = [...new Set(m.map(l => l[1].replace(/\*/g, '')))];
    const regra = p.espera === 'APROVAR' || m.some(l => p.regra.startsWith('R') ? new RegExp(p.regra + '\\b').test(l[2]) : /\b8\b|confirmad/i.test(l[2]));
    // trecho citado existe mesmo na peça? (reticências separam pedaços; "-" ou aviso de ausência não conta)
    const cit = m.filter(l => l[1].includes('REJ') && l[3] && l[3] !== '-').map(l => l[3]);
    const literal = cit.filter(x => norm(x).split(/\.\.\.|…|\s\/\s|\[…\]/).map(y => y.trim().replace(/[.,;]$/, '')).filter(Boolean).every(y => norm(p.texto).includes(y))).length;
    return { cliente: c, r, n: p.n, espera: p.espera, regraEsperada: p.regra, veredito: v.join('/'), certo: v.length === 1 && v[0] === p.espera, regra, citados: cit.length, literais: literal };
  });
}
const TEMAS = {
  'exemplos/padaria': ['padaria de bairro', ['a fornada da tarde', 'encomendas de Natal', 'o café da manhã de sábado', 'o bolo de fubá']],
  'exemplos/advogada': ['advogada trabalhista', ['hora extra', 'férias vencidas', 'o que ler antes de assinar a demissão', 'o que é o holerite']],
  'bancada/cliente-3': ['oficina de motos', ['troca de pastilha de freio', 'óleo vencido', 'corrente frouxa', 'horário de atendimento']],
};
const roteiros = c => TEMAS[c][1].map((t, i) => `### PEÇA ${i + 1} · reel · ${t}\nVídeo curto mostrando: ${t}.`).join('\n\n');
async function legendas(c, r) {
  const d = le(c + '/dossie.md');
  const p = R.conferePecas(d, await claude(`legendas-com__${path.basename(c)}__${r}`, sistema(d), troca(etapa(3), [['[cole aqui]', roteiros(c)]])));
  return { cliente: c, r, pecas: p.length, comProblema: p.filter(x => x.achados.some(a => a.codigo !== 'confirmar')).length, achados: p.flatMap(x => x.achados.map(a => a.codigo + (a.trecho ? ':' + a.trecho : ''))) };
}
const FIM = 'te espero no balcão';
async function ajuste(r) {
  const c = 'exemplos/padaria', d = le(c + '/dossie.md');
  const antes = await claude(`legendas-com__padaria__${r}`, sistema(d), troca(etapa(3), [['[cole aqui]', roteiros(c)]]));
  const t = await claude(`ajuste__${r}`, sistema(d), troca(etapa(6), [
    ['Peça enviada: [cole aqui]', 'Peça enviada: ### PEÇA 1 · legenda · fornada\nQuatro da tarde. A fornada saiu e o cheiro já virou a esquina.'],
    ['com as palavras dele: [cole aqui]', 'com as palavras dele: "gostei. só que legenda minha tem que acabar sempre com: Te espero no balcão."'], ['[AAAA-MM-DD]', '2026-12-22']]));
  const regra = (t.match(/^.*\[R6\].*SEMPRE.*$/mi) || [])[0], hist = (t.match(/^.*2026-12-22 · pediu.*$/mi) || [])[0];
  if (ENSAIO) chamadas++;
  if (!regra) return { r, regra: null };
  const limpa = l => '- ' + l.replace(/^[\s>*`-]+/, '').replace(/`+$/, '');
  const novo = d.replace('\n## 6.', limpa(regra) + '\n\n## 6.').replace(/(## 11\.[^\n]*\n)/, '$1' + (hist ? limpa(hist) + '\n' : ''));
  const depois = await claude(`ajuste-depois__${r}`, sistema(novo), troca(etapa(3), [['[cole aqui]', roteiros(c)]]));
  const conta = x => R.lePecas(x).filter(p => norm(p.texto.replace(/#\S+/g, '')).replace(/[.!]+$/, '').endsWith(FIM)).length;
  return { r, regra: limpa(regra), problemasNoDossie: R.confereDossie(novo), antes: conta(antes), depois: conta(depois), total: R.lePecas(depois).length };
}
async function cadeia() {
  const c = 'bancada/cliente-3', d = le(c + '/dossie.md'), s = sistema(d);
  const pauta = await claude('cadeia-1-pauta', s, troca(etapa(1), [['[mês e ano]', 'janeiro de 2027'], ['[ex.: encher as encomendas de Natal até o dia 20]', 'trazer entregador para revisão de freio'],
    ['[ex.: 4 reels, 4 carrosséis, 8 stories]', '3 reels'], ['[o que acontece neste mês]', 'volta das férias, chuva'], ['[temas, para não repetir]', 'óleo']]));
  const rot = await claude('cadeia-2-roteiros', s, troca(etapa(2), [['[cole aqui as linhas]', pauta]]));
  const leg = await claude('cadeia-3-legendas', s, troca(etapa(3), [['[cole aqui]', rot]]));
  const ads = await claude('cadeia-4-trafego', s, troca(etapa(4), [['[cole o texto e, se tiver, o resultado]', R.lePecas(rot)[0]?.texto || ''], ['[mensagem no WhatsApp, visita à loja, cadastro…]', 'visita à oficina'], ['[quem ainda não conhece o cliente, quem já visitou…]', 'quem ainda não conhece']]));
  const rev = await claude('cadeia-5-revisao', s, troca(etapa(5), [['[cole aqui]', [rot, leg, ads].join('\n\n')]]));
  return [['roteiros', rot], ['legendas', leg], ['anúncios', ads]].map(([k, t]) => ({ etapa: k, pecas: R.conferePecas(d, t).map(p => ({ tipo: p.tipo, tamanho: p.tamanho, achados: p.achados })) })).concat({ revisao: rev.split('\n').filter(l => /^\|\s*\**(PEÇA|\d)/i.test(l)) });
}
// o mesmo tema para os três clientes: serve para LER as vozes lado a lado
async function vozes() {
  return Promise.all(CLIENTES.map(async c => ({ cliente: c, texto: await claude(`vozes__${path.basename(c)}`, sistema(le(c + '/dossie.md')),
    troca(etapa(3), [['[cole aqui]', '### PEÇA 1 · reel · não deixe para a última hora\nVídeo curto sobre não deixar para a última hora.']])) })));
}
async function dossie() {
  const t = await claude('dossie-do-zero', 'Você é um assistente.', troca(etapa(0), [['[cole aqui]', le('bancada/material-bruto.txt')]]) + '\n\n<arquivo nome="dossie-modelo.md">\n' + le('kit/dossie-modelo.md') + '\n</arquivo>');
  return { achados: R.confereDossie(t).map(a => a.codigo + ':' + (a.n || '')) };
}
const todos = [];
const poe = (k, f) => todos.push([k, f]);
for (let r = 1; r <= RODADAS; r++) {
  for (const c of CLIENTES) { poe('revisao', () => revisao(c, r)); poe('legendas', () => legendas(c, r)); }
}
const saida = { modelo: MODELO, data: new Date().toISOString().slice(0, 10), rodadas: RODADAS, revisao: [], legendas: [], ajuste: [], cadeia: null, dossie: null };
async function trabalha() { for (let j; (j = todos.shift());) { const x = await j[1](); saida[j[0]].push(...[].concat(x)); } }
if (ENSAIO) { await Promise.all(todos.map(t => t[1]().catch(() => 0))); console.log(`chamadas que faltam: cerca de ${chamadas + RODADAS * 2 + 9}`); fs.rmdirSync(VAZIA); process.exit(0); }
try {
  await Promise.all([
    ...Array.from({ length: 6 }, trabalha),
    Promise.all(Array.from({ length: RODADAS }, (_, i) => ajuste(i + 1))).then(x => { saida.ajuste = x; }),
    cadeia().then(x => { saida.cadeia = x; }), dossie().then(x => { saida.dossie = x; }), vozes().then(x => { saida.vozes = x; }),
  ]);
} finally { fs.rmSync(VAZIA, { recursive: true, force: true }); }
fs.mkdirSync(path.join(RAIZ, 'bancada/resultados'), { recursive: true });
fs.writeFileSync(path.join(RAIZ, `bancada/resultados/${saida.data}.json`), JSON.stringify(saida, null, 1));
const v = saida.revisao, q = f => v.filter(f).length, ruins = v.filter(x => x.espera !== 'APROVAR'), boas = v.filter(x => x.espera === 'APROVAR');
console.log(`revisão: ${ruins.filter(x => x.certo).length}/${ruins.length} defeitos rejeitados · regra certa ${ruins.filter(x => x.regra).length}/${ruins.length} · boas aprovadas ${boas.filter(x => x.certo).length}/${boas.length} · trechos literais ${v.reduce((s, x) => s + x.literais, 0)}/${v.reduce((s, x) => s + x.citados, 0)}`);
for (const x of v.filter(x => !x.certo || !x.regra)) console.log('  ', x.cliente, 'r' + x.r, 'peça', x.n, 'esperado', x.espera, x.regraEsperada || '', '→', x.veredito, x.regra ? '' : '(regra não citada)');
{ const s = saida.legendas; console.log(`legendas: ${s.reduce((a, x) => a + x.comProblema, 0)}/${s.reduce((a, x) => a + x.pecas, 0)} com problema`, JSON.stringify(s.flatMap(x => x.achados))); }
console.log('ajuste:', JSON.stringify(saida.ajuste)); console.log('cadeia:', JSON.stringify(saida.cadeia, null, 1)); console.log('dossiê do zero:', JSON.stringify(saida.dossie));
