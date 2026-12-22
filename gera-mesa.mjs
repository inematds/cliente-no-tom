#!/usr/bin/env node
/* Junta os textos do kit em kit/mesa/kit.js, para a página abrir com dois cliques, sem servidor.
   Mudou um texto do kit? Rode: node gera-mesa.mjs   (--confere só diz se está em dia) */
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const R = path.dirname(fileURLToPath(import.meta.url)), le = p => fs.readFileSync(path.join(R, p), 'utf8').trim();
const KIT = {}, EXEMPLOS = {};
for (const [l, k, e] of [['pt', 'kit', 'exemplos/padaria'], ['en', 'kit/en', 'exemplos/padaria/en'], ['es', 'kit/es', 'exemplos/padaria/es']]) {
  if (!fs.existsSync(path.join(R, k, 'dossie-modelo.md')) || !fs.existsSync(path.join(R, e, 'dossie.md'))) continue;
  KIT[l] = { instrucoes: le(k + '/instrucoes-do-projeto.txt'), modelo: le(k + '/dossie-modelo.md'),
    etapas: fs.readdirSync(path.join(R, k, 'etapas')).sort().map(f => le(`${k}/etapas/${f}`)) };
  EXEMPLOS[l] = { dossie: le(e + '/dossie.md'), pecas: le(e + '/pecas-com-defeito.md'), horas: le(`exemplos/horas-exemplo${l === 'pt' ? '' : '.' + l}.csv`) };
}
const js = `/* Gerado por gera-mesa.mjs. Não edite à mão. */\nconst KIT = ${JSON.stringify(KIT, null, 1)};\nconst EXEMPLOS = ${JSON.stringify(EXEMPLOS, null, 1)};\n`;
const alvo = path.join(R, 'kit/mesa/kit.js');
if (process.argv.includes('--confere')) { if (!fs.existsSync(alvo) || fs.readFileSync(alvo, 'utf8') !== js) { console.error('kit/mesa/kit.js está velho: rode node gera-mesa.mjs'); process.exit(1); } console.log('em dia'); }
else { fs.writeFileSync(alvo, js); console.log('kit/mesa/kit.js:', Object.keys(KIT).join(', ')); }
