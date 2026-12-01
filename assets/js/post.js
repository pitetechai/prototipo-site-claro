    (function () {
      var box = document.getElementById('postContent');
      function notFound(msg) {
        box.replaceChildren();
        var p = document.createElement('p');
        p.textContent = msg;
        p.style.color = 'var(--text-muted)';
        box.appendChild(p);
      }
      var veioPronto = !!box.firstElementChild; // página já montada no servidor (título e descrição de SEO corretos)
      if (!box.firstElementChild) {
        var ld = document.createElement('p');
        ld.textContent = 'Carregando…';
        ld.style.color = 'var(--text-muted)';
        box.appendChild(ld);
      }
      var m = location.pathname.match(/^\/artigos\/([^\/]+)\/?$/);
      var slug = m ? decodeURIComponent(m[1]) : new URLSearchParams(location.search).get('slug');
      if (!slug) return notFound('Artigo não encontrado.');

      function render(a) {
        if (!veioPronto) {
          document.title = a.titulo + ' | Leonardo Campos Advocacia';
          var md = document.querySelector('meta[name="description"]');
          if (md) md.setAttribute('content', a.resumo);
        }

        box.replaceChildren();
        var capa = window.capaDoArtigo ? window.capaDoArtigo(a) : a.capa_url;
        if (capa) {
          var img = document.createElement('img');
          img.className = 'post-cover'; img.src = capa; img.alt = '';
          if (window.lcMarcarCapa) window.lcMarcarCapa(img, a);
          box.appendChild(img);
        }
        var tag = document.createElement('span');
        tag.className = 'article-tag';
        tag.textContent = SCArticles.CATEGORIAS[a.categoria] || a.categoria;
        box.appendChild(tag);
        var h1 = document.createElement('h1');
        h1.textContent = a.titulo;
        box.appendChild(h1);
        var meta = document.createElement('div');
        meta.className = 'post-meta';
        meta.textContent = [SCArticles.fmtDate(a.publicado_em), a.minutos_leitura + ' min de leitura'].filter(Boolean).join(' · ');
        box.appendChild(meta);
        var body = document.createElement('div');
        body.className = 'post-body';
        body.innerHTML = DOMPurify.sanitize(a.conteudo, { FORBID_ATTR: ['style'] });
        box.appendChild(body);
        renderFaq(a.faq);
      }

      // Perguntas frequentes do artigo: mesmo layout (acordeão) do FAQ do site.
      function renderFaq(raw) {
        var items = Array.isArray(raw) ? raw.filter(function (x) { return x && x.pergunta && x.resposta; }) : [];
        if (!items.length || !window.SCFaqUI) return;
        var sec = document.createElement('section');
        sec.className = 'post-faq';
        sec.id = 'postFaq';
        var h2 = document.createElement('h2');
        h2.textContent = 'Perguntas frequentes';
        var list = document.createElement('div');
        list.className = 'faq-container';
        list.id = 'postFaqList';
        sec.appendChild(h2);
        sec.appendChild(list);
        box.appendChild(sec);
        window.SCFaqUI.render(list, items, 'post-faq-a');
        if (window.SCFaq && !document.getElementById('faqLd')) {
          var ld = document.createElement('script');
          ld.type = 'application/ld+json';
          ld.id = 'faqLd';
          ld.textContent = JSON.stringify(window.SCFaq.buildJsonLd(items)).replace(/</g, '\\u003c');
          document.head.appendChild(ld);
        }
      }

      var embedded = document.getElementById('postData');
      if (embedded) {
        try { return render(JSON.parse(embedded.textContent)); } catch (e) { /* cai para a busca abaixo */ }
      }

      SCArticles.fetchBySlug(slug).then(function (a) {
        if (!a) return notFound('Artigo não encontrado.');
        render(a);
      }).catch(function () { notFound('Não foi possível carregar o artigo agora.'); });
    })();
