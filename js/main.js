/* =========================================================
   main.js — comportamento da página de links da A Nova Saúde · v2
   Carregado no fim do <body>, depois do links.js e do HTML.
   ========================================================= */

// Abre o destino numa aba nova, sem dar à aba nova controle sobre a nossa.
function abrirFora(botao, href) {
  botao.href = href;
  botao.target = '_blank';
  botao.rel = 'noopener noreferrer';
}

// ===== 1. Preenche os botões com os links do links.js =====
// Cada botão no HTML tem data-link="nome" (o mesmo nome usado em LINKS).
{
  document.querySelectorAll('[data-link]').forEach((botao) => {
    const nome = botao.dataset.link;
    let href = '';

    if (nome === 'suporte') {
      href = SUPORTE.numero ? linkWhatsApp() : '';
    } else {
      const item = LINKS[nome];
      if (item && item.url) href = item.semUtm ? item.url : montarLink(item.url, item.content);
    }

    if (href) abrirFora(botao, href);
    else botao.classList.add('sem-link');       // link ainda não definido: marca como provisório
  });
}

// ===== 2. Campanha: só aparece se CAMPANHA.ativa = true =====
{
  const bloco = document.getElementById('campanha');
  if (CAMPANHA.ativa && bloco) {
    bloco.querySelector('.campanha-tag').textContent = CAMPANHA.etiqueta;
    bloco.querySelector('.campanha-titulo').textContent = CAMPANHA.titulo;
    bloco.querySelector('.campanha-linha').textContent = CAMPANHA.texto;
    const capa = bloco.querySelector('.campanha-capa');
    capa.src = CAMPANHA.imagem;
    capa.alt = CAMPANHA.titulo;
    abrirFora(bloco.querySelector('.campanha-card'), montarLink(CAMPANHA.url, CAMPANHA.campanha, CAMPANHA.campanha));
    bloco.hidden = false;                       // mostra o bloco
  }
}
