(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.SCFaq = factory();
})(this, function () {
  function sortFaq(items) {
    return items.slice().sort(function (a, b) {
      return ((a.ordem || 0) - (b.ordem || 0)) || String(a.criado_em).localeCompare(String(b.criado_em));
    });
  }

  function nextOrdem(items) {
    return items.reduce(function (m, i) { return Math.max(m, i.ordem || 0); }, 0) + 1;
  }

  /** Muda a posição de um item e devolve só as linhas cuja ordem precisa ser regravada (renumera 1..n). */
  function moveItem(items, id, dir) {
    var s = sortFaq(items);
    var i = s.findIndex(function (x) { return x.id === id; });
    var j = i + dir;
    if (i < 0 || j < 0 || j >= s.length) return [];
    var tmp = s[i]; s[i] = s[j]; s[j] = tmp;
    var changes = [];
    s.forEach(function (x, k) { if (x.ordem !== k + 1) changes.push({ id: x.id, ordem: k + 1 }); });
    return changes;
  }

  function plainText(html) {
    return String(html == null ? '' : html)
      .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<\/(p|li|h[1-6]|div|ul|ol)>|<br\s*\/?>/gi, ' ')
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
      .replace(/\s+/g, ' ').trim();
  }

  function buildJsonLd(items) {
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: items.map(function (i) {
        return { '@type': 'Question', name: plainText(i.pergunta), acceptedAnswer: { '@type': 'Answer', text: plainText(i.resposta) } };
      })
    };
  }

  /** Valida e limpa a lista de perguntas de um artigo. Itens totalmente em branco são descartados. */
  function normalizeArticleFaq(items) {
    var out = [];
    var list = Array.isArray(items) ? items : [];
    for (var i = 0; i < list.length; i++) {
      var pergunta = String((list[i] && list[i].pergunta) || '').trim();
      var resposta = String((list[i] && list[i].resposta) || '').trim();
      var temPergunta = pergunta.length > 0;
      var temResposta = plainText(resposta).length > 0;
      if (!temPergunta && !temResposta) continue;
      if (!temPergunta || !temResposta) {
        return { items: [], error: 'Pergunta ' + (i + 1) + ': preencha a pergunta e a resposta, ou remova o item.' };
      }
      if (pergunta.length < 5) {
        return { items: [], error: 'Pergunta ' + (i + 1) + ': escreva a pergunta completa (mínimo 5 caracteres).' };
      }
      out.push({ pergunta: pergunta, resposta: resposta });
    }
    if (out.length > 20) return { items: [], error: 'Cada artigo pode ter no máximo 20 perguntas.' };
    return { items: out, error: null };
  }

  /** Devolve uma cópia do array com o item de índice idx trocado com o vizinho (dir = -1 sobe, 1 desce). */
  function moveInArray(arr, idx, dir) {
    var copy = arr.slice();
    var j = idx + dir;
    if (idx < 0 || idx >= copy.length || j < 0 || j >= copy.length) return copy;
    var tmp = copy[idx]; copy[idx] = copy[j]; copy[j] = tmp;
    return copy;
  }

  return { sortFaq: sortFaq, nextOrdem: nextOrdem, moveItem: moveItem, plainText: plainText, buildJsonLd: buildJsonLd, normalizeArticleFaq: normalizeArticleFaq, moveInArray: moveInArray };
});
