(function () {
  var CATEGORIAS = {
    trabalhista: 'Trabalhista',
    previdenciario: 'Previdenciário',
    familia: 'Família e Sucessões',
    civel: 'Cível'
  };

  function norm(t) {
    return String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }

  function fmtDate(iso) {
    if (!iso) return '';
    return new Date(iso).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
  }

  async function fetchPublished() {
    var campos = 'titulo,slug,categoria,resumo,capa_url,minutos_leitura,publicado_em';
    function consulta(sel) {
      return window.sb.from('artigos').select(sel).eq('status', 'publicado').order('publicado_em', { ascending: false });
    }
    // capa_clara_url é uma coluna nova: se o banco ainda não a tem, a lista carrega do mesmo jeito (sem capa clara).
    var r = await consulta(campos + ',capa_clara_url');
    if (r.error) r = await consulta(campos);
    if (r.error) throw r.error;
    return r.data || [];
  }

  async function fetchBySlug(slug) {
    var r = await window.sb.from('artigos').select('*').eq('slug', slug).eq('status', 'publicado').maybeSingle();
    if (r.error) throw r.error;
    return r.data || null;
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function message(container, text) {
    container.replaceChildren();
    var p = el('p', null, text);
    p.style.cssText = 'grid-column:1/-1;text-align:center;color:var(--text-muted)';
    container.appendChild(p);
  }

  function renderCards(list, container) {
    container.replaceChildren();
    if (!list.length) return message(container, 'Nenhum artigo encontrado.');
    list.forEach(function (a) {
      var card = el('article', 'article-card');
      var capa = window.capaDoArtigo ? window.capaDoArtigo(a) : a.capa_url;
      if (capa) {
        var img = el('img', 'article-cover');
        img.src = capa; img.alt = ''; img.loading = 'lazy';
        if (window.lcMarcarCapa) window.lcMarcarCapa(img, a);
        card.appendChild(img);
      }
      var c = el('div', 'article-content');
      var meta = el('div', 'article-meta');
      meta.appendChild(el('span', 'article-tag', CATEGORIAS[a.categoria] || a.categoria));
      meta.appendChild(el('span', 'article-time', a.minutos_leitura + ' min leitura'));
      c.appendChild(meta);
      c.appendChild(el('h3', 'article-title', a.titulo));
      c.appendChild(el('p', 'article-excerpt', a.resumo));
      var link = el('a', 'article-link', 'Ler artigo →');
      link.href = 'artigo.html?slug=' + encodeURIComponent(a.slug);
      c.appendChild(link);
      card.appendChild(c);
      container.appendChild(card);
    });
  }

  function initHome() {
    var grid = document.getElementById('articlesGrid');
    if (!grid) return;
    var search = document.getElementById('articlesSearch');
    var filters = document.getElementById('articlesFilters');
    var all = [], cat = '';
    message(grid, 'Carregando artigos…');

    function apply() {
      var q = norm(search ? search.value : '');
      renderCards(all.filter(function (a) {
        if (cat && a.categoria !== cat) return false;
        return !q || norm(a.titulo + ' ' + a.resumo + ' ' + (CATEGORIAS[a.categoria] || '')).indexOf(q) !== -1;
      }), grid);
    }

    if (filters) {
      [['', 'Todos']].concat(Object.keys(CATEGORIAS).map(function (k) { return [k, CATEGORIAS[k]]; }))
        .forEach(function (p) {
          var b = el('button', 'filter-btn' + (p[0] === '' ? ' active' : ''), p[1]);
          b.type = 'button';
          b.addEventListener('click', function () {
            cat = p[0];
            filters.querySelectorAll('.filter-btn').forEach(function (x) { x.classList.toggle('active', x === b); });
            apply();
          });
          filters.appendChild(b);
        });
    }
    if (search) search.addEventListener('input', apply);

    // A seção Artigos fica sempre visível; sem artigos publicados mostra um aviso e esconde busca e filtros.
    var search_box = document.querySelector('.articles-search');
    function toggleTools(show) {
      if (search_box) search_box.hidden = !show;
      if (filters) filters.hidden = !show;
    }

    fetchPublished().then(function (d) {
      all = d;
      if (!d.length) { toggleTools(false); return message(grid, 'Em breve publicaremos novos artigos por aqui.'); }
      toggleTools(true);
      apply();
    }).catch(function () {
      toggleTools(false);
      message(grid, 'Não foi possível carregar os artigos agora. Tente novamente em instantes.');
    });
  }

  window.SCArticles = { CATEGORIAS: CATEGORIAS, fetchPublished: fetchPublished, fetchBySlug: fetchBySlug, renderCards: renderCards, fmtDate: fmtDate };
  document.addEventListener('DOMContentLoaded', initHome);
})();
