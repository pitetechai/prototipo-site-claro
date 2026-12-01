// Capas dos artigos com a marca Leonardo Campos Advocacia.
// As imagens originais (no armazenamento do Supabase) tinham o logo antigo; esta lista usa as versões novas
// pelo endereço do artigo. Artigos novos, sem entrada aqui, continuam usando a capa enviada no painel.
(function () {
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
  window.capaDoArtigo = function (a) {
    var u = a && CAPAS[a.slug];
    if (u) return window.lcCapaTema ? window.lcCapaTema(u) : u;
    return (a && a.capa_url) || null;
  };
})();
