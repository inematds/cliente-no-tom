const L = (l => TXT[l] ? l : 'pt')(new URLSearchParams(location.search).get('l') || (navigator.language || 'pt').slice(0, 2)), T = TXT[L], $ = i => document.getElementById(i);
document.documentElement.lang = L === 'pt' ? 'pt-BR' : L; document.title = T.titulo + ' · Cliente no Tom';
document.querySelectorAll('[data-t]').forEach(e => { e.textContent = T[e.dataset.t]; });
const põe = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k]);
function el(tag, txt, cls) { const e = document.createElement(tag); if (txt != null) e.textContent = txt; if (cls) e.className = cls; return e; }
const limpa = i => { const r = $(i); r.replaceChildren(); return r; };
const lista = as => { const u = el('ul'); for (const a of as) u.append(el('li', põe(T.A[a.codigo], a))); return u; };
function aba(n) { [0, 1, 2, 3].forEach(i => { $('s' + i).hidden = i !== n; $('t' + i).setAttribute('aria-selected', i === n); $('t' + i).tabIndex = i === n ? 0 : -1; }); }
[0, 1, 2, 3].forEach(i => { $('t' + i).onclick = () => aba(i); $('t' + i).onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const n = (i + d + 4) % 4; aba(n); $('t' + n).focus(); } }; });
$('b1').onclick = () => { const r = limpa('r1'), a = Regras.confereDossie($('d1').value); r.append(a.length ? lista(a) : el('p', '✓ ' + T.dosOk, 'ok')); };
$('b2').onclick = () => {
  const r = limpa('r2'); if (!$('d1').value.trim()) return r.append(el('p', T.semDossie, 'mal'));
  const ps = Regras.conferePecas($('d1').value, $('p2').value); if (!ps.length) return r.append(el('p', T.semPeca, 'mal'));
  r.append(el('p', põe(T.apontadas, { a: ps.filter(p => p.achados.length).length, b: ps.length })));
  for (const p of ps) { const d = el('div', null, 'item'); d.append(el('b', `${T.peca} ${p.n} · ${p.titulo || p.tipo}`), el('span', ` (${p.tamanho} ${T.chars}) `)); p.achados.length ? d.append(lista(p.achados)) : d.append(el('span', '✓ ' + T.nada, 'ok')); r.append(d); }
};
$('b3').onclick = () => {
  const r = limpa('r3'), c = Regras.comparaHoras($('h3').value), f = x => x.toLocaleString(document.documentElement.lang, { maximumFractionDigits: 1 });
  if (c.erros.length) r.append(lista(c.erros)); if (!c.etapas.length) return r.append(el('p', T.doisMeses, 'mal'));
  const [a, m] = c.meses, bom = c.poupadas >= 0;
  r.append(el('div', f(Math.abs(c.poupadas)), 'grande ' + (bom ? 'ok' : 'mal')), el('p', põe(bom ? T.ganho : T.perda, { a, m })));
  const w = el('div', null, 'rola'), t = el('table'), h = el('tr'); [T.etapa, `${T.antes} (${T.min})`, `${T.depois} (${T.min})`, T.total, T.poup + ' (h)'].forEach((x, i) => h.append(el('th', x, i ? 'n' : ''))); t.append(h);
  for (const e of c.etapas) { const l = el('tr'); [e.etapa, f(e.antes), f(e.depois), f(e.horasDepois), f(e.poupadas)].forEach((x, i) => l.append(el('td', x, i ? 'n' : ''))); t.append(l); }
  w.append(t); r.append(w, el('p', põe(T.maior, { e: c.etapas[0].etapa }))); if (c.fora) r.append(el('p', põe(T.fora, { n: c.fora })));
};
document.querySelectorAll('[data-abre]').forEach(b => { b.onclick = () => $(b.dataset.abre).click(); });
$('f1').onchange = async e => { const f = e.target.files[0]; if (f) $('d1').value = await f.text(); e.target.value = ''; };
document.querySelectorAll('[data-ex]').forEach(b => { b.onclick = () => { const x = EXEMPLOS[L] || EXEMPLOS.pt, q = b.dataset.ex; if (q !== 'horas') $('d1').value = x.dossie; if (q === 'pecas') $('p2').value = x.pecas; if (q === 'horas') $('h3').value = x.horas; $({ dossie: 'b1', pecas: 'b2', horas: 'b3' }[q]).click(); }; });
const K = KIT[L] || KIT.pt, textos = [K.modelo, K.etapas[0], K.instrucoes, ...K.etapas.slice(1)];
const baixa = (nome, txt) => { const a = el('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain;charset=utf-8' })); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
$('planilha').onclick = () => baixa('horas.csv', (EXEMPLOS[L] || EXEMPLOS.pt).horas.split('\n')[0] + '\n');
textos.forEach((txt, i) => {
  if (i === 0 || i === 3) $('etapas').append(el('h3', T.grupos[i ? 1 : 0]));
  const [nome, para] = T.passos[i], d = el('div', null, 'item'), l = el('div', null, 'linha'), e = el('div'), b = el('button', T.copiar, 'go');
  e.style.flex = '1 1 260px'; e.append(el('b', nome), el('p', para)); b.setAttribute('aria-label', T.copiar + ' ' + nome);
  const v = el('details'); v.append(el('summary', T.ver), el('pre', txt));
  b.onclick = async () => {
    try { await navigator.clipboard.writeText(txt); }
    catch { const a = el('textarea', txt); document.body.append(a); a.select(); document.execCommand('copy'); a.remove(); } // arquivo aberto do disco
    $('aviso').textContent = T.copiado + nome; b.textContent = '✓'; setTimeout(() => { b.textContent = T.copiar; }, 1500);
  };
  l.append(e); if (i === 0) { const x = el('button', T.baixar); x.onclick = () => baixa({ pt: 'dossie-modelo.md', en: 'client-file-template.md', es: 'ficha-modelo.md' }[L], txt); l.append(x); }
  l.append(b); d.append(l, v); $('etapas').append(d);
});
aba(0);
