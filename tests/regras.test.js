const test = require('node:test'), ok = require('node:assert/strict'), fs = require('fs'), path = require('path');
const R = require('../kit/mesa/regras.js');
const le = p => fs.readFileSync(path.join(__dirname, '..', p), 'utf8');
const PAD = le('exemplos/padaria/dossie.md'), ADV = le('exemplos/advogada/dossie.md');
const cod = l => l.map(a => a.codigo);
const peca = (t, tipo = 'legenda') => `### PEÇA 1 · ${tipo} · teste\n${t}`;
const um = (d, t, tipo) => cod(R.conferePecas(d, peca(t, tipo))[0].achados);

test('dossiês de exemplo estão completos', () => {
  for (const d of [PAD, ADV, le('bancada/cliente-3/dossie.md')]) ok.deepEqual(R.confereDossie(d), []);
});
test('modelo em branco pede preenchimento', () => {
  const c = R.confereDossie(le('kit/dossie-modelo.md'));
  ok.ok(cod(c).includes('preencher')); ok.ok(!cod(c).includes('secao_falta'));
});
test('seção que falta, regra repetida e ajuste solto', () => {
  ok.ok(R.confereDossie(PAD.replace(/## 8\.[\s\S]*?(?=## 9\.)/, '')).some(a => a.codigo === 'secao_falta' && a.n === 8));
  ok.ok(cod(R.confereDossie(PAD.replace('[R2]', '[R1]'))).includes('regra_repetida'));
  ok.ok(cod(R.confereDossie(PAD.replace('virou [R5]', 'virou [R99]'))).includes('ajuste_sem_regra'));
});
test('palavra proibida: acento, maiúscula, plural e palavra maior', () => {
  ok.deepEqual(um(PAD, 'Pão ARTESANAL quente'), ['proibida']);
  ok.deepEqual(um(PAD, 'pães artesanais'), ['proibida']);
  ok.deepEqual(um(PAD, 'imperdivel'), ['proibida']);
  ok.deepEqual(um(le('bancada/cliente-3/dossie.md'), 'parceiros'), ['proibida']);
  ok.deepEqual(um(le('bancada/cliente-3/dossie.md'), 'topo da rua'), []);
});
test('limite e hashtags', () => {
  ok.deepEqual(um(PAD, 'a'.repeat(500)), []); ok.deepEqual(um(PAD, 'a'.repeat(501)), ['limite']);
  ok.deepEqual(um(PAD, 'oi #a #b #c'), ['hashtags']);
});
test('número que não está nos dados confirmados', () => {
  ok.deepEqual(um(PAD, 'A fornada das 16h saiu'), []);
  ok.deepEqual(um(PAD, 'Fornada das 19h por R$ 12,90').sort(), ['numero', 'numero']);
});
test('[CONFIRMAR] é apontado', () => ok.deepEqual(um(ADV, 'Prazo: [CONFIRMAR: prazo]'), ['confirmar']));
test('cabeçalhos em outros idiomas e formatos', () => {
  const p = R.lePecas('### PIECE 1 · caption · x\na\n### **PIEZA 2 · carrusel · y**\nb\n## PEÇA 3 - anúncio - z\nc');
  ok.deepEqual(p.map(x => x.tipo), ['legenda', 'carrossel', 'anúncio']); ok.equal(p[1].texto, 'b');
});
test('texto sem cabeçalho não vira aprovado', () => ok.equal(R.conferePecas(PAD, 'texto solto').length, 0));
test('horas: compara por peça e ignora o que não tem par', () => {
  const r = R.comparaHoras('mes,cliente,etapa,horas,pecas\n2026-11,A,legendas,4,8\n2026-12,A,legendas,4,16\n2026-12,B,legendas,9,9');
  ok.equal(r.etapas[0].antes, 30); ok.equal(r.etapas[0].depois, 15); ok.equal(r.poupadas, 4); ok.equal(r.fora, 1);
});
test('horas: vírgula decimal com ponto e vírgula, e linha ruim', () => {
  const r = R.leHoras('mes;cliente;etapa;horas;pecas\n2026-11;A;pauta;1,5;1\nerrada');
  ok.equal(r.dados[0].horas, 1.5); ok.equal(r.erros.length, 1);
});
test('horas: piora aparece como negativa', () =>
  ok.ok(R.comparaHoras('2026-11,A,x,1,2\n2026-12,A,x,3,2').poupadas < 0));
test('a mesa leva os textos atuais do kit', () => require('node:child_process').execFileSync('node', [path.join(__dirname, '../gera-mesa.mjs'), '--confere']));
test('palavra proibida entre aspas e item com [A1]', () => {
  ok.deepEqual(um(PAD.replace('- gourmet', '- "gourmet"'), 'pão gourmet'), ['proibida']);
  ok.deepEqual(R.confereDossie(PAD.replace('- A1:', '- [A1]')), []);
});
test('número certo com unidade errada é apontado (R$ 31 x 31 anos)', () => {
  ok.deepEqual(um(PAD, 'Bolo por R$ 31.'), ['numero']); ok.deepEqual(um(PAD, 'Há 31 anos na mesma esquina'), []);
  ok.deepEqual(um(PAD, 'Desconto de 20%'), ['numero']); ok.deepEqual(um(PAD, 'às 16 horas'), []);
});
test('horas: mudar a mistura de clientes não vira economia', () => {
  const r = R.comparaHoras('2026-11,A,x,10,10\n2026-11,B,x,1,5\n2026-12,A,x,5,5\n2026-12,B,x,2,10');
  ok.ok(Math.abs(r.poupadas) < 1e-9); ok.ok(Math.abs(r.etapas[0].antes - r.etapas[0].depois) < 1e-9);
});
test('horas: duas linhas da mesma etapa e cliente se somam', () =>
  ok.equal(R.comparaHoras('2026-11,A,x,1,2\n2026-11,A,x,1,2\n2026-12,A,x,1,4').poupadas, 1));
test('milhar não vira centavo: R$ 31, R$ 31,00 e R$ 31.000', () => {
  const com = v => PAD.replace('## 9.', `- Preço: ${v}\n\n## 9.`);
  ok.deepEqual(um(com('R$ 31.000'), 'por R$ 31'), ['numero']); ok.deepEqual(um(com('R$ 31'), 'por R$ 31.000'), ['numero']);
  ok.deepEqual(um(com('R$ 31'), 'por R$ 31,00'), []); ok.deepEqual(um(com('R$ 31.000,00'), 'por R$ 31.000'), []); ok.deepEqual(um(com('1250%'), 'rende 1.250%'), ['numero']); ok.deepEqual(um(com('R$ 12,90'), 'por R$ 12,90'), []);
});
test('"nenhuma ainda" não é palavra proibida', () => {
  for (const x of ['nenhuma ainda', 'none yet', 'ninguna por ahora']) ok.deepEqual(R.leDossie('## 6. P\n- ' + x).proibidas, []);
  for (const x of ['nenhuma contraindicação', 'none', 'ninguna comisión']) ok.deepEqual(R.leDossie('## 6. P\n- ' + x).proibidas, [x]);
});
test('exemplo de horas nas três línguas dá a mesma conta', () => {
  for (const f of ['horas-exemplo.csv', 'horas-exemplo.en.csv', 'horas-exemplo.es.csv']) { const r = R.comparaHoras(le('exemplos/' + f)); ok.equal(r.erros.length, 0); ok.equal(r.poupadas.toFixed(1), '10.3'); }
});
