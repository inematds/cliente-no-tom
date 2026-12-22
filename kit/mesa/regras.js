/* regras.js: o que dá para conferir sem IA. Sem dependência; roda no navegador e no Node.
   Lê o dossiê pelo NÚMERO das seções, então funciona em português, inglês ou espanhol. */
(function (raiz, fabrica) {
  if (typeof module === 'object' && module.exports) module.exports = fabrica();
  else raiz.Regras = fabrica();
})(this, function () {
  const semAcento = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const TIPOS = {
    legenda: ['legenda', 'caption', 'leyenda', 'copy'], reel: ['reel', 'reels'],
    carrossel: ['carrossel', 'carousel', 'carrusel'], stories: ['stories', 'story', 'historias'],
    'anúncio': ['anuncio', 'ad', 'ads'], hashtags: ['hashtags', 'hashtag'],
  };
  function tipo(nome) {
    const n = semAcento(nome || '').trim();
    for (const k in TIPOS) if (TIPOS[k].includes(n)) return k;
    return n;
  }
  function secoes(texto) {
    const s = {}; let atual = 0;
    for (const linha of texto.replace(/\r/g, '').split('\n')) {
      const m = linha.match(/^##\s+(\d+)\s*[.)]/);
      if (m) { atual = +m[1]; s[atual] = ''; continue; }
      if (atual) s[atual] += linha + '\n';
    }
    return s;
  }
  const itens = t => (t || '').split('\n').map(l => l.trim()).filter(l => /^[-*]\s+/.test(l)).map(l => l.replace(/^[-*]\s+/, ''));
  // Colchete a preencher: qualquer [..] que não seja [R1], [A1], [X1]
  const vagos = t => (t.match(/\[[^\]\n]+\]/g) || []).filter(x => !/^\[[A-Z]\d+\]$/.test(x));

  function leDossie(texto) {
    const s = secoes(texto), limites = {};
    for (const i of itens(s[7])) {
      const m = i.match(/^([^:]+):\s*(\d+)/);
      if (m) limites[tipo(m[1])] = +m[2];
    }
    return {
      secoes: s, limites, proibidas: itens(s[6]).filter(p => !vagos(p).length && !/^(nenhuma ainda|none yet|ninguna por ahora)[."”]*$/i.test(p)).map(p => p.replace(/^["“'`*]+|["”'`*.;]+$/g, '').trim()).filter(Boolean),
      regras: itens(s[5]).map(i => (i.match(/^\[(R\d+)\]/) || [])[1]).filter(Boolean),
      dados: (s[1] || '') + (s[8] || ''),
    };
  }

  /* Cada achado: {codigo, ...dados}. A tela traduz o código. */
  function confereDossie(texto) {
    const d = leDossie(texto), a = [];
    for (let n = 1; n <= 11; n++) {
      if (d.secoes[n] === undefined) a.push({ codigo: 'secao_falta', n });
      else if (n < 11 && !d.secoes[n].trim()) a.push({ codigo: 'secao_vazia', n });
      const v = vagos(d.secoes[n] || '');
      if (v.length) a.push({ codigo: 'preencher', n, trecho: v[0], total: v.length });
    }
    const rep = d.regras.filter((r, i) => d.regras.indexOf(r) !== i);
    for (const r of new Set(rep)) a.push({ codigo: 'regra_repetida', regra: r });
    if (d.secoes[5] !== undefined && !d.regras.length) a.push({ codigo: 'sem_regra' });
    const ap = itens(d.secoes[9]).length, re = itens(d.secoes[10]).length;
    if (ap < 3) a.push({ codigo: 'poucos_aprovados', total: ap });
    if (re < 2) a.push({ codigo: 'poucos_reprovados', total: re });
    for (const i of itens(d.secoes[11]))
      for (const r of i.match(/\[R\d+\]/g) || [])
        if (!d.regras.includes(r.slice(1, -1))) a.push({ codigo: 'ajuste_sem_regra', regra: r.slice(1, -1) });
    return a;
  }

  function lePecas(texto) {
    const p = []; let cur = null;
    for (const linha of texto.replace(/\r/g, '').split('\n')) {
      const m = linha.match(/^#{1,4}\s*\**\s*(?:PEÇA|PECA|PIECE|PIEZA)\s+(\d+)\s*[·|:\-–—]\s*([^·|:\-–—*]+?)\s*(?:[·|:\-–—]\s*(.*?))?\**\s*$/i);
      if (m) { cur = { n: +m[1], tipo: tipo(m[2]), titulo: (m[3] || '').trim(), texto: '' }; p.push(cur); }
      else if (cur) cur.texto += linha + '\n';
    }
    for (const x of p) x.texto = x.texto.replace(/\n-{3,}\s*$/, '').trim();
    return p;
  }

  const UNIDADES = [['hora', /^(h|horas?|hours?)$/], ['min', /^min(utos?|utes?)?$/], ['dia', /^(dias?|days?)$/], ['ano', /^(anos?|years?)$/], ['mil', /^mil$/], ['cliente', /^(clientes?|customers?)$/]];
  /* "R$ 31" -> "$31"; "31 anos" -> "31ano". R$ 31 e 31 anos são fatos diferentes. */
  // Só 31,00 = 31. Outra diferença de ponto ou vírgula muda de sentido conforme o país: na dúvida, avisa.
  const numero = n => n.replace(/[.,]00$/, '');
  function fatos(texto) {
    const m = new Map(), re = /(R\$|US\$|\$|€)\s*(\d+(?:[.,]\d+)*)|(\d+(?:[.,]\d+)*)\s*(%|(?:horas?|hours?|h|minutos?|minutes?|min|dias?|d[ií]as?|days?|anos?|años?|years?|mil|clientes?|customers?)(?![\p{L}]))/giu;
    for (const x of texto.matchAll(re)) {
      if (x[1]) { m.set(x[1].toUpperCase() + numero(x[2]), x[0].trim()); continue; }
      const u = semAcento(x[4]), n = (UNIDADES.find(([, r]) => r.test(u)) || [u])[0];
      m.set(numero(x[3]) + n, x[0].trim());
    }
    return m;
  }
  const escapa = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function conferePecas(dossie, texto) {
    const d = leDossie(dossie), confirmados = fatos(d.dados);
    return lePecas(texto).map(p => {
      const a = [], t = semAcento(p.titulo + '\n' + p.texto);
      for (const w of d.proibidas) {
        // palavra inteira, com plural simples; sem acento e sem maiúscula
        let base = escapa(semAcento(w)).replace(/\s+/g, '\\s+');
        base = /l$/.test(base) ? base.slice(0, -1) + '(l|is|eis|les|ls)' : base + '(s|es)?'; // artesanal, artesanais
        const re = new RegExp('(^|[^a-z0-9])' + base + '(?![a-z0-9])');
        if (re.test(t)) a.push({ codigo: 'proibida', trecho: w });
      }
      const max = d.limites[p.tipo], tam = [...p.texto].length;
      if (max !== undefined && tam > max) a.push({ codigo: 'limite', total: tam, max });
      const tags = (p.texto.match(/(^|\s)#[\p{L}\d_]+/gu) || []).length;
      if (d.limites.hashtags !== undefined && tags > d.limites.hashtags) a.push({ codigo: 'hashtags', total: tags, max: d.limites.hashtags });
      for (const v of vagos(p.texto).filter(x => /^\[(CONFIRMAR|CONFIRM)/i.test(x))) a.push({ codigo: 'confirmar', trecho: v });
      // Número com unidade ou moeda que não está, com a mesma unidade, nas seções 1 e 8: só avisa
      for (const [f, trecho] of fatos(p.texto)) if (!confirmados.has(f)) a.push({ codigo: 'numero', trecho });
      return { ...p, tamanho: tam, achados: a };
    });
  }

  function leHoras(csv) {
    const linhas = csv.replace(/\r/g, '').split('\n').map(l => l.trim()).filter(Boolean);
    const erros = [], dados = [];
    linhas.forEach((l, i) => {
      const sep = l.includes('\t') ? '\t' : l.includes(';') ? ';' : ',';
      const c = l.split(sep).map(x => x.trim().replace(/^"|"$/g, ''));
      if (i === 0 && isNaN(parseFloat(c[3]))) return;
      const h = parseFloat((c[3] || '').replace(',', '.')), p = parseInt(c[4], 10);
      if (c.length !== 5 || !(h >= 0) || !(p > 0)) erros.push({ codigo: 'linha_ruim', n: i + 1, trecho: l });
      else dados.push({ mes: c[0], cliente: c[1], etapa: c[2], horas: h, pecas: p });
    });
    return { dados, erros };
  }
  /* Compara o primeiro mês com o último, etapa por etapa, em minutos por peça.
     Só entra etapa+cliente que existe nos dois meses. */
  function comparaHoras(csv) {
    const { dados, erros } = leHoras(csv), meses = [...new Set(dados.map(d => d.mes))].sort();
    if (meses.length < 2) return { erros, meses, etapas: [] };
    const [a, b] = [meses[0], meses[meses.length - 1]], chave = d => d.cliente + '\u0000' + d.etapa;
    const de = m => dados.filter(d => d.mes === m), ka = new Set(de(a).map(chave)), kb = new Set(de(b).map(chave));
    const comuns = new Set([...ka].filter(k => kb.has(k)));
    const fora = new Set([...ka, ...kb].filter(k => !comuns.has(k))).size;
    const soma = (m, k) => de(m).filter(d => chave(d) === k).reduce((s, d) => ({ h: s.h + d.horas, p: s.p + d.pecas }), { h: 0, p: 0 });
    // Cada cliente é comparado só com ele mesmo. "esperado" = o volume de agora no ritmo antigo DELE.
    const por = {};
    for (const k of comuns) {
      const x = soma(a, k), y = soma(b, k), e = k.split('\u0000')[1], r = por[e] ||= { esperado: 0, horas: 0, pecas: 0 };
      r.esperado += x.h / x.p * y.p; r.horas += y.h; r.pecas += y.p;
    }
    const etapas = Object.entries(por).map(([e, r]) => ({
      etapa: e, antes: r.esperado * 60 / r.pecas, depois: r.horas * 60 / r.pecas, horasDepois: r.horas, poupadas: r.esperado - r.horas,
    })).sort((p, q) => q.horasDepois - p.horasDepois);
    return { erros, meses: [a, b], etapas, fora, poupadas: etapas.reduce((s, e) => s + e.poupadas, 0) };
  }
  return { leDossie, confereDossie, lePecas, conferePecas, leHoras, comparaHoras, tipo };
});
