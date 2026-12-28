<p align="center">
  <img src="img/capa.webp" alt="Versão 2 da página de links da A Nova Saúde: a mesma página, mais direta. Topo de 560 para 360 px, um botão em destaque, duas páginas de cadastro, oito blocos" width="100%">
</p>

<p align="center">
  <img alt="Versão" src="https://img.shields.io/badge/versão-2.0-04B4FC?style=flat-square">
  <img alt="Status" src="https://img.shields.io/badge/status-em%20desenho-FFD166?style=flat-square">
  <img alt="Processo" src="https://img.shields.io/badge/processo-documentar%20→%20desenhar%20→%20codar%20→%20medir-0D4A8A?style=flat-square">
  <img alt="Base" src="https://img.shields.io/badge/base-v1%20·%20Lighthouse%2099-22D07A?style=flat-square">
</p>

> **Resumo**
> 1. **O quê:** a versão 2 da [página de links da A Nova Saúde](../../README.md), redesenhada sobre o mesmo código.
> 2. **Por quê:** na v1, o botão principal fica abaixo da primeira tela e a página ficou longa para quem decide em segundos.
> 3. **Como:** topo mais curto, um card principal enxuto, uma cor forte para um clique só, um cadastro próprio para a aula gratuita e para o grupo VIP, e botão direto para os dois protocolos de entrada.
> 4. **O que não muda:** UTM automática, cabeçalhos de segurança, nota 99 de desempenho e a regra de um papel por bloco.
> 5. **Processo:** cada decisão nasce numa sabatina, é escrita aqui com o porquê, desenhada tela por tela e só então vira código.

**Princípio da v2:** nada vai para o código sem estar documentado aqui e desenhado. Toda decisão tem um porquê escrito; se não tiver, ainda não é decisão.

---

## Índice

| Estratégia | Desenho | Execução |
|---|---|---|
| 1. [Por que refazer](#1-por-que-refazer) | 4. [Da v1 para a v2](#4-da-v1-para-a-v2-bloco-por-bloco) | 7. [Etapas de trabalho](#7-etapas-de-trabalho) |
| 2. [O que entra e o que fica de fora](#2-o-que-entra-e-o-que-fica-de-fora) | 5. [Jornada e cadastros](#5-jornada-e-cadastros) | 8. [Checklist antes de publicar](#8-checklist-antes-de-publicar) |
| 3. [Decisões e o porquê](#3-decisões-e-o-porquê) | 6. [Identidade visual](#6-identidade-visual) | 9. [Histórico](#9-histórico) |

---

## 1. Por que refazer

A v1 está no ar e funciona. Medindo como as pessoas chegam, três detalhes do desenho atrapalham quem decide em segundos.

<p align="center"><img src="img/diagnostico.webp" alt="Diagnóstico da v1: no navegador do Instagram cabem cerca de 650 px por tela; o topo ocupa 560 px e o botão principal fica abaixo da dobra. Três problemas: topo alto, card principal longo e parceiros ocupando quase uma tela" width="100%"></p>

| Problema | Onde | Efeito |
|---|---|---|
| O topo ocupa **560 px** | Foto do fundador | No navegador do Instagram cabem cerca de 650 px por tela: o botão principal fica abaixo da dobra |
| O card principal é longo | Vitrine de trilhas + 3 benefícios + botão | Muito texto antes do clique, e o texto do botão quebra em duas linhas |
| Os parceiros ocupam quase uma tela | Dois cards de cerca de 290 px | As marcas indicadas disputam atenção com a própria escola |

**Objetivo da v2:** quem é a A Nova Saúde e o botão principal **na primeira tela**. Logo abaixo, os dois protocolos de entrada, que a pessoa pode comprar primeiro; depois, para quem ainda não está pronto, a aula gratuita e o grupo VIP.

---

## 2. O que entra e o que fica de fora

**Entra:**
- A página da bio do perfil da A Nova Saúde, na versão para **celular**, onde chega o público da bio.
- Os oito blocos da [estrutura](#4-da-v1-para-a-v2-bloco-por-bloco) e a tela de campanha que liga e desliga.

**Fica de fora, de propósito:**
- **Cupom das marcas parceiras:** o desconto tiraria a exclusividade de quem já é aluno.
- **Formulário dentro da bio:** exigiria um serviço para guardar dados. O cadastro acontece numa página externa.
- **Vitrine com todos os produtos:** a bio divulga só os dois protocolos de entrada; os demais conteúdos ficam para a plataforma e para as campanhas.
- **Começar do zero:** o código da v1 já tem rastreio, segurança e desempenho prontos.

---

## 3. Decisões e o porquê

Fechadas numa sabatina de quatro rodadas e revistas durante o desenho (D9 e D16). Cada uma diz o que foi decidido, por quê e o que ficou de fora.

| # | Decisão | Por quê | Descartado |
|---|---|---|---|
| D1 | Bio da A Nova Saúde primeiro | Testar o modelo antes de levar para outros perfis | Trocar várias bios ao mesmo tempo |
| D2 | Identidade das páginas de venda | Bio e página de venda com a mesma cara: ninguém estranha a troca | Manter a identidade da v1 |
| D3 | Topo compacto, cerca de 360 px | O botão principal aparece sem rolar | Foto grande ocupando a primeira tela |
| D4 | A mesma frase, com marca-texto azul | A frase já funciona; o marca-texto é a assinatura da marca | Reescrever a frase do zero |
| D5 | Verde-neon só no botão principal | Se tudo é verde, nada se destaca: uma cor forte para um clique só | Botões verdes em todos os blocos |
| D6 | Card principal enxuto | Na bio a decisão leva segundos; os detalhes estão na página de venda | Manter a vitrine de trilhas |
| D7 | Aula gratuita com cadastro em página externa | Gera contatos sem guardar dados na bio | Aula sem cadastro ou formulário na bio |
| D8 | Grupo VIP com cadastro próprio | Quem quer a aula nem sempre quer o grupo: dois pontos de captura | Uma página única para os dois |
| D9 | Botão direto para dois protocolos: Zero Toxina e Desincha e Desinflama | Dois produtos de entrada logo após o card principal concentram o clique; uma vitrine de 17 dilui a escolha | Carrossel com os 17 produtos |
| D10 | Parceiros em cards compactos, sem cupom | Página mais curta, foco na escola, exclusividade de quem já é aluno | Cards grandes com foto e cupom |
| D11 | Suporte no fim | É para quem já comprou, que sabe procurar | Suporte logo abaixo do card principal |
| D12 | Poppins nos títulos, Inter nos textos | Poppins é a fonte da marca; Inter lê bem em tamanho pequeno | Poppins em tudo |
| D13 | Rodapé aponta para o Instagram do fundador | Quem chega já está no perfil da escola; o fundador reforça a autoridade | Linkar o próprio perfil de novo |
| D14 | Tela de campanha desenhada desde já | O bloco já existe no código; desenhar agora evita improviso | Desenhar só quando precisar |
| D15 | Evoluir o projeto que já existe | Rastreio, segurança e nota 99 já estão prontos | Uma página nova do zero |
| D16 | Aula e grupo VIP com miniatura; suporte com o símbolo do WhatsApp | Imagem diz o que é antes do texto: vídeo com play, grupo do Dr. William no WhatsApp | Ícones genéricos (play e estrela) |

> **Decisão revista:** a D2 substitui a escolha da v1 ("identidade das artes do Instagram"). Na v1, a página conversava com o lugar de onde vem o clique; na v2, ela conversa com o lugar para onde o clique vai. O registro fica no [histórico](#9-histórico).

> **Decisão revista:** a D9 trocava a lista de links por um carrossel com os 17 produtos. No desenho, a escolha mudou: a bio passa a divulgar só os dois protocolos de entrada, cada um com botão próprio, logo depois do card principal e antes da aula gratuita.

---

## 4. Da v1 para a v2, bloco por bloco

Uma ordem mais clara: primeiro a escola, depois os dois protocolos de entrada, em seguida a aula e o grupo VIP, por fim o que é para quem já é aluno.

<p align="center"><img src="img/estrutura.webp" alt="Comparativo de estrutura: blocos da v1 ligados por setas aos blocos da v2. O carrossel de produtos dá lugar a dois protocolos logo após o card principal, aula e grupo VIP vêm depois deles e o suporte desce para o fim; topo, card principal e parceiros encolhem; aula e VIP ganham cadastro" width="100%"></p>

| Ordem | Bloco | Destino do clique | `utm_content` | O que muda em relação à v1 |
|---|---|---|---|---|
| 1 | Topo | — | — | De 560 px para cerca de 360 px |
| 2 | Entrar na Nova Saúde | página de venda da plataforma | `plataforma` | Título, uma linha e o botão |
| — | Campanha *(liga e desliga)* | oferta da ação | nome da ação | Ganha desenho na identidade nova |
| 3 | Protocolos do Dr. William | página do Zero Toxina · quiz do Desincha e Desinflama | `zero-toxina` · `desincha-e-desinflama` | Entram no lugar do carrossel de 17 produtos |
| 4 | Aula gratuita | página de cadastro da aula | `aula-gratuita` | Miniatura de vídeo; o texto avisa que há cadastro |
| 5 | Grupo VIP | página de cadastro do VIP | `grupo-vip` | Miniatura com o Dr. William e o WhatsApp; o texto avisa que há cadastro |
| 6 | Marcas parceiras | loja de cada marca | nome da marca | Cards de ~290 px para 84 px |
| 7 | Fale com nosso time | WhatsApp com mensagem pronta | — | Desce para o fim, com o símbolo do WhatsApp |
| 8 | Rodapé | Instagram do fundador | — | Só a identidade nova |

Cada bloco é uma tela no desenho e uma seção marcada no `index.html` com `<!-- ===== NOME ===== -->`.

<p align="center"><img src="img/pagina.webp" alt="Prévia da página inteira da v2 no celular: topo com a foto do Dr. William, card com o botão verde Quero entrar na Nova Saúde, que termina antes da linha amarela do fim da primeira tela; depois os protocolos Zero Toxina e Desincha e Desinflama, a aula gratuita com miniatura de vídeo, o grupo VIP com o Dr. William e o símbolo do WhatsApp, as marcas VermeFree e Botanika, o suporte pelo WhatsApp e o rodapé com CRM" width="340"></p>

<p align="center"><sub>Prévia da página inteira. A linha amarela marca o fim da primeira tela no navegador do Instagram: o botão principal fica acima dela.</sub></p>

---

## 5. Jornada e cadastros

A grande novidade da v2: a aula gratuita e o grupo VIP passam por uma página de cadastro antes do destino. Os outros caminhos continuam indo direto, inclusive os dois protocolos.

<p align="center"><img src="img/jornada.webp" alt="Jornada da v2: da bio da A Nova Saúde saem oito botões. Aula gratuita passa pelo cadastro da aula até a aula gravada; grupo VIP passa pelo cadastro do VIP até o convite no WhatsApp; os dois protocolos, o Zero Toxina e o Desincha e Desinflama, e os demais vão direto ao destino" width="100%"></p>

- **A bio não guarda dados.** O cadastro acontece numa página externa; a bio continua estática, rápida e sem formulário.
- **Cada cadastro tem link e UTM próprios.** Assim dá para comparar qual dos dois caminhos traz mais contatos.
- **Aula e grupo VIP ficam separados.** São públicos diferentes: quem quer assistir à aula nem sempre quer entrar no grupo.
- **Os protocolos vêm antes da aula.** A página sugere a compra primeiro: o Zero Toxina vai à página de venda, o Desincha e Desinflama ao quiz que monta o protocolo. Aula e grupo VIP ficam para quem ainda não está pronto.
- **Todo link novo entra pelo [`js/links.js`](../../js/links.js)**, então já nasce com UTM.

---

## 6. Identidade visual

A v2 adota a identidade das páginas de venda da A Nova Saúde. Os valores viram variáveis no `css/style.css` e tokens no desenho, com os mesmos nomes.

<p align="center"><img src="img/marca.webp" alt="Identidade da v2: fundo #050611, azul da marca #005EFF, ciano #04B4FC, ação #22FF66 e alerta #F11F1F; Poppins nos títulos com marca-texto azul e Inter nos textos; hierarquia dos botões com um único botão verde" width="100%"></p>

| Papel | Valor | Onde aparece |
|---|---|---|
| Fundo | `#050611`, com brilho azul atrás da foto | Página inteira |
| Superfície dos cards | branco a 5% + borda branca a 12% | Aula, protocolos, VIP, suporte, parceiros |
| Azul da marca | `#005EFF` | Marca-texto da frase do topo |
| Ciano | `#04B4FC` | Ícones, rótulos, átomo do logo |
| Ação | `#22FF66`, texto preto em caixa alta | Só o botão "Quero entrar na Nova Saúde" |
| Alerta | `#F11F1F` | Só a tela de campanha |
| Títulos e botões | Poppins 600–700 | Frase do topo, títulos, botões |
| Textos | Inter 400–600 | Subtítulos, descrições, rodapé |

**Regras:**
- O verde aparece **uma vez** por tela. Se dois elementos pedirem verde, um deles está errado. Exceção: o símbolo do WhatsApp mantém o verde da própria marca (`#25D366`), só em tamanho de ícone.
- Nada abaixo de 13 px, sempre com contraste alto sobre o preto.
- Publicidade médica (regras do CFM): sem promessa de cura ou resultado, sem antes e depois, CRM e aviso "Conteúdo educativo. Não substitui a consulta médica." sempre visíveis.

---

## 7. Etapas de trabalho

Quatro fases. A próxima só começa com a aprovação da anterior.

<p align="center"><img src="img/etapas.webp" alt="Quatro fases: documentar (feito), desenhar (agora), codar e publicar e medir, com aprovações entre elas; e o caminho de uma decisão: sabatina, plano, desenho, código, decisões no README" width="100%"></p>

1. **Documentar.** Este documento. A v1 fica marcada como `v1.0` no Git antes de qualquer mudança, para a comparação ficar no histórico.
2. **Desenhar.** Uma tela por bloco, com as telas da v1 ao lado para comparar.
3. **Codar.** Cada bloco aprovado vira um commit: variáveis de cor e fonte primeiro, depois uma seção por vez, por último os links no `js/links.js`.
4. **Publicar e medir.** Deploy na Vercel, teste no navegador do Instagram, Lighthouse e cabeçalhos de segurança conferidos, e cliques por botão comparados com a v1.

**Commits:** um por etapa, em português, dizendo o que mudou e por quê. Ao final, a versão é marcada como `v2.0`.

---

## 8. Checklist antes de publicar

- [ ] Desenho aprovado (página, fotos e capas)
- [ ] Todos os links preenchidos no `js/links.js` (aula, VIP, os dois protocolos, parceiros e suporte), nenhum botão com a etiqueta "link provisório"
- [ ] UTM conferida em cada botão, inclusive nas duas páginas de cadastro
- [ ] Botão principal visível sem rolar num iPhone e num Android, dentro do navegador do Instagram
- [ ] Verde só no botão principal; vermelho só na campanha
- [ ] Lighthouse no celular com Performance 90 ou mais (v1: 99)
- [ ] Nota A ou A+ no securityheaders.com e Console sem erros de CSP
- [ ] Cartão de compartilhamento conferido no WhatsApp
- [ ] CRM e aviso educativo visíveis
- [ ] [README principal](../../README.md) e "Decisões de projeto" atualizados

---

## 9. Histórico

| Data | O que aconteceu |
|---|---|
| 22/12/2026 | v1 no ar: Lighthouse 99 · 100 · 100 · 100 |
| 27/12/2026 | Sabatina de quatro rodadas fecha as decisões D1 a D15 |
| 27/12/2026 | Telas da v1 separadas lado a lado no desenho, para comparar |
| 28/12/2026 | Documentação da v2 publicada; início do desenho |
| 28/12/2026 | Oito telas desenhadas e a página inteira montada: o botão principal fica acima da dobra |
| 28/12/2026 | D9 revista: sai o carrossel de produtos, entram os botões do Zero Toxina e do Desincha e Desinflama |
| 28/12/2026 | Protocolos sobem para antes da aula; aula e grupo VIP ganham miniatura e o suporte, o símbolo do WhatsApp (D16) |

---

<sub>Fotos, logos, capas de produtos e marcas pertencem aos seus donos e estão aqui só para mostrar o projeto. O código pode ser estudado; as imagens não podem ser reutilizadas.</sub>
