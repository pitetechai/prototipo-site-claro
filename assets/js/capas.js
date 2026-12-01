// Capas dos artigos com a marca Leonardo Campos Advocacia, uma para cada tema (escura e clara).
// Artigos antigos usam as imagens do próprio site (lista abaixo; a versão clara fica em /assets/capas/claro/).
// Artigos novos usam as capas enviadas no painel: "capa" (escura) e "capa clara". Sem capa clara, vale a escura.
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else {
    root.SCCapas = api;
    var escuro = function () { return root.document.documentElement.getAttribute('data-theme') === 'dark'; };
    root.capaPar = api.par;
    root.capaDoArtigo = function (a) {
      var p = api.par(a);
      return p ? (escuro() ? p.escura : p.clara) : null;
    };
    // Guarda as duas versões na imagem para o botão de tema trocar sem recarregar a página.
    root.lcMarcarCapa = function (img, a) {
      var p = api.par(a);
      if (!p) return;
      img.setAttribute('data-capa-escura', p.escura);
      img.setAttribute('data-capa-clara', p.clara);
    };
  }
})(this, function () {
  var CAPAS = {
    'auxilio-doenca-negado-pelo-inss-o-que-fazer-para-reverter': 'assets/capas/auxilio-doenca-negado.jpg?v=2',
    'bpc-loas-negado-por-renda-quando-e-possivel-reverter': 'assets/capas/bpc-loas-negado.jpg?v=2',
    'descobri-um-emprestimo-que-nao-contratei-como-cancelar-e-quais-sao-meus-direitos': 'assets/capas/emprestimo-nao-contratado.jpg?v=2',
    'horas-extras-nao-pagas-como-provar-e-cobrar-seus-direitos': 'assets/capas/horas-extras.jpg?v=2',
    'o-imovel-alugado-apresentou-problemas-quem-deve-pagar-pelo-conserto': 'assets/capas/imovel-alugado.jpg?v=2',
    'inventario-em-2026-prazo-de-60-dias-multa-do-itcmd-em-sp-e-como-fazer-em-cartorio': 'assets/capas/inventario-2026.jpg?v=2',
    'pensao-alimenticia-atrasada-o-que-fazer-quando-o-pai-ou-a-mae-nao-paga': 'assets/capas/pensao-alimenticia-atrasada.jpg?v=2',
    'fui-demitido-e-a-empresa-nao-pagou-a-rescisao-o-que-fazer': 'assets/capas/rescisao-nao-paga.jpg?v=2',
    'aposentadoria-regras-de-transicao-quem-tem-direito': 'assets/capas/aposentadoria-regras-de-transicao-quem-tem-direito.jpg?v=1',
    'divorcio-no-cartorio-ou-na-justica-como-escolher': 'assets/capas/divorcio-no-cartorio-ou-na-justica-como-escolher.jpg?v=1',
    'justa-causa-quando-vale-e-como-contestar': 'assets/capas/justa-causa-quando-vale-e-como-contestar.jpg?v=1',
    'testamento-doacao-em-vida-planejamento-sucessorio': 'assets/capas/testamento-doacao-em-vida-planejamento-sucessorio.jpg?v=1'
  };

  function claraDe(u) { return String(u).replace('assets/capas/', 'assets/capas/claro/'); }

  /** { escura, clara } do artigo, ou null se não houver capa. */
  function par(a) {
    if (!a) return null;
    var u = CAPAS[a.slug];
    if (u) return { escura: u, clara: claraDe(u) };
    var e = a.capa_url || null, c = a.capa_clara_url || null;
    if (!e && !c) return null;
    return { escura: e || c, clara: c || e };
  }

  return { CAPAS: CAPAS, claraDe: claraDe, par: par };
});
