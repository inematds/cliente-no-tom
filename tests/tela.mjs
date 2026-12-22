/* Teste da tela no navegador: PLAYWRIGHT=<pasta do playwright> node tests/tela.mjs */
import { createRequire } from 'node:module'; import path from 'node:path'; import assert from 'node:assert/strict'; import { fileURLToPath } from 'node:url';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright');
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), url = 'file://' + raiz + '/kit/mesa/index.html';
const nav = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
await Promise.all(['pt', 'en', 'es'].map(async l => {
  const p = await nav.newPage({ viewport: { width: 360, height: 800 } }), erros = []; p.on('pageerror', e => erros.push(e.message));
  await p.goto(url + '?l=' + l);
  assert.equal(await p.locator('#etapas .item').count(), 9); await p.locator('#etapas button').nth(4).click(); await p.waitForFunction(() => document.getElementById('aviso').textContent.length > 8, null, { timeout: 5000 });
  const [baixado] = await Promise.all([p.waitForEvent('download'), p.locator('#etapas button').first().click()]); assert.match(baixado.suggestedFilename(), /\.md$/);
  if (process.env.PRINT) await p.screenshot({ path: `${process.env.PRINT}/mesa-${l}.png`, fullPage: true });
  for (const [n, q] of [[1, 'dossie'], [2, 'pecas'], [3, 'horas']]) { await p.click('#t' + n); await p.click(`[data-ex=${q}]`); }
  assert.equal(await p.locator('#r1 .ok').count(), 1, l + ' dossiê');
  assert.equal(await p.locator('#r2 .item').count(), 3); assert.equal(await p.locator('#r2 .item li').count(), 5, l + ' achados: 2 proibidas, preço, hora e confirmar');
  assert.match(await p.locator('#r3 .grande').innerText(), /^10[.,]3$/); assert.ok(!(await p.locator('body').innerText()).includes('undefined'));
  assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), l + ' rolagem lateral'); assert.deepEqual(erros, []);
  // texto sem cabeçalho não pode parecer aprovado
  await p.click('#t2'); await p.fill('#p2', 'texto solto'); await p.click('#b2'); assert.equal(await p.locator('#r2 .mal').count(), 1);
  if (process.env.PRINT) { await p.click('[data-ex=pecas]'); await p.screenshot({ path: `${process.env.PRINT}/conferidor-${l}.png`, fullPage: true }); }
}));
await nav.close(); console.log('tela ok em pt, en e es');
