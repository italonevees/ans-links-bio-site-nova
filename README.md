<p align="center">
  <img src="docs/v2/img/capa.webp" alt="Página de links da A Nova Saúde, versão 2: a mesma página, mais direta. Com o Dr. William Araujo, fundador" width="100%">
</p>

<h1 align="center">A Nova Saúde · Página de links</h1>

<p align="center">
  A página do link da bio do Instagram da A Nova Saúde, feita à mão em HTML, CSS e JavaScript puros.<br>
  Cada visitante encontra o próximo passo certo em segundos, numa página rápida no 4G e fácil de manter.
</p>

<p align="center">
  <img alt="Versão" src="https://img.shields.io/badge/versão-2.0%20em%20desenvolvimento-04B4FC?style=flat-square">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-semântico-0D4A8A?style=flat-square&logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-puro-1A6CB5?style=flat-square&logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-vanilla-04B4FC?style=flat-square&logo=javascript&logoColor=white">
  <img alt="Vercel" src="https://img.shields.io/badge/Vercel-deploy-002A40?style=flat-square&logo=vercel&logoColor=white">
  <img alt="Lighthouse" src="https://img.shields.io/badge/Lighthouse-98%20·%20100%20·%20100%20·%20100-22D07A?style=flat-square&logo=lighthouse&logoColor=white">
</p>

> **Status:** a v2 está codada e em revisão. Ela vai ao ar quando as páginas de cadastro da aula e do grupo VIP, o quiz do Desincha e Desinflama e o WhatsApp do suporte estiverem prontos. A v1 está guardada na marca [`v1.0`](https://github.com/italonevees/ans-links-bio-site-nova/tree/v1.0).

---

## Índice

1. [Em resumo](#em-resumo)
2. [A página, de cima para baixo](#a-página-de-cima-para-baixo)
3. [Jornada e cadastros](#jornada-e-cadastros)
4. [Identidade visual](#identidade-visual)
5. [Decisões principais](#decisões-principais)
6. [Arquitetura](#arquitetura)
7. [Qualidade: performance, acessibilidade e segurança](#qualidade-performance-acessibilidade-e-segurança)
8. [Como medimos cada clique](#como-medimos-cada-clique)
9. [Rodar e manter](#rodar-e-manter)
10. [Versões e documentação](#versões-e-documentação)
11. [Ferramentas, autoria e direitos](#ferramentas-autoria-e-direitos)

---

## Em resumo

O link da bio é a única porta clicável de um perfil no Instagram. Esta página organiza esse clique: a escola e o botão principal na primeira tela, logo abaixo os dois protocolos de entrada, e depois os caminhos para quem ainda não está pronto e para quem já é aluno.

| | |
|---|---|
| **O que é** | Página de links da A Nova Saúde, escola de saúde fundada pelo Dr. William Araujo |
| **Para quem** | Quem chega pelo link da bio, no celular, dentro do navegador do Instagram |
| **Stack** | HTML5 semântico · CSS3 puro · JavaScript sem bibliotecas · Vercel |
| **Sem** | Framework, etapa de build, banco de dados, cookies |
| **Velocidade** | Lighthouse no celular: **98** Performance · **100** Acessibilidade, Boas práticas e SEO · texto em 0,9 s · 233 KB |
| **Rastreio** | UTM automática em todos os botões |
| **Segurança** | CSP rígida, HSTS, proteção contra iframe, nenhum script embutido no HTML |

**Restrições que guiaram o projeto:**

- **Abrir rápido no navegador do Instagram**, onde a paciência é curta e a conexão nem sempre ajuda.
- **Um único objetivo principal**, sem virar uma lista de botões iguais.
- **Manutenção simples:** trocar um link ou ligar uma campanha mexendo num arquivo só.
- **Publicidade médica:** sem promessa de cura, CRM visível e aviso de conteúdo educativo, como pedem as regras do CFM.

---

## A página, de cima para baixo

<p align="center">
  <img src="docs/v2/img/pagina.webp" alt="A página inteira no celular: topo com a foto do Dr. William e a frase com marca-texto azul; card com o botão verde Quero entrar na Nova Saúde, acima da linha amarela do fim da primeira tela; protocolos Zero Toxina e Desincha e Desinflama; aula gratuita; grupo VIP; marcas VermeFree e Botanika; suporte pelo WhatsApp; rodapé com o Instagram do fundador e o CRM" width="340">
</p>

<p align="center"><sub>A linha amarela marca o fim da primeira tela no navegador do Instagram: o botão principal fica acima dela.</sub></p>

Um funil curto, do clique mais importante para o menos importante. Cada bloco tem um papel; se um bloco novo entra, outro precisa justificar por que fica.

| # | Bloco | Para onde leva | Por que está aqui |
|---|---|---|---|
| 1 | **Topo:** foto do fundador e a frase "Faça parte da comunidade mais saudável do Brasil" | — | Autoridade e promessa no primeiro segundo, em cerca de 360 px |
| 2 | **Entrar na Nova Saúde:** o único botão verde da página | Página de venda da plataforma | É o objetivo nº 1, então nunca disputa atenção |
| — | **Campanha**, só quando houver | Oferta da ação | Ação com prazo pede urgência; sem campanha, o bloco some |
| 3 | **Protocolos do Dr. William** | Zero Toxina: página de venda · Desincha e Desinflama: quiz | Dois produtos de entrada concentram o clique de quem quer comprar |
| 4 | **Aula gratuita** | Página de cadastro da aula | Segunda chance para quem ainda não está pronto |
| 5 | **Grupo VIP** | Página de cadastro do VIP | Mantém por perto quem não comprou |
| 6 | **Marcas parceiras** | Loja de cada marca | Indicações da escola, em cards compactos |
| 7 | **Fale com nosso time** | WhatsApp com mensagem pronta | Para quem já é aluno, que sabe procurar |
| 8 | **Rodapé:** Instagram do fundador, CRM e aviso educativo | Instagram do Dr. William | Fechamento e conformidade com as regras médicas |

---

## Jornada e cadastros

<p align="center">
  <img src="docs/v2/img/jornada.webp" alt="Jornada: da bio da A Nova Saúde saem oito botões. Aula gratuita passa pelo cadastro da aula até a aula gravada; grupo VIP passa pelo cadastro do VIP até o convite no WhatsApp; os protocolos e os demais vão direto ao destino" width="100%">
</p>

- **A bio não guarda dados.** O cadastro da aula e do grupo VIP acontece numa página externa; a página continua estática, rápida e sem formulário.
- **Cada cadastro tem link e UTM próprios**, para comparar qual caminho traz mais contatos.
- **Os protocolos vêm antes da aula.** A página sugere a compra primeiro; aula e grupo VIP ficam para quem ainda não está pronto.

---

## Identidade visual

A página adota a identidade das páginas de venda da A Nova Saúde: quem clica na bio e cai na página de venda não estranha a troca.

<p align="center">
  <img src="docs/v2/img/marca.webp" alt="Identidade: fundo #050611, azul da marca #005EFF, ciano #04B4FC, ação #22FF66 e alerta #F11F1F; Poppins nos títulos com marca-texto azul e Inter nos textos; um único botão verde" width="100%">
</p>

- **Cores:** fundo `#050611` que se abre num degradê azul, azul da marca `#005EFF` no marca-texto, ciano `#04B4FC` em rótulos e setas, verde `#22FF66` **só** no botão principal, vermelho `#F11F1F` **só** na campanha.
- **Tipografia:** Poppins nos títulos e botões, Inter nos textos.
- **Regra do verde:** aparece uma vez por tela. Se dois elementos pedirem verde, um deles está errado.

---

## Decisões principais

Toda escolha tem um motivo escrito. As 16 decisões completas, com o que foi descartado, estão na [documentação da v2](docs/v2/README.md#3-decisões-e-o-porquê).

| Decisão | Por quê |
|---|---|
| Topo compacto, cerca de 360 px | O botão principal aparece sem rolar |
| Verde só no botão principal | Uma cor forte para um clique só |
| Dois protocolos no lugar de uma vitrine de 17 produtos | Poucas opções concentram o clique; muitas diluem a escolha |
| Aula e grupo VIP com cadastro próprio | Gera contatos sem guardar dados na bio, e mede cada caminho |
| Parceiros como indicação, sem cupom | Foco na escola e exclusividade de quem já é aluno |
| Links e UTMs centralizados em `js/links.js` | Um lugar só para trocar links; UTM sem erro de digitação |
| Evoluir o código da v1, não começar do zero | Rastreio, segurança e desempenho já estavam prontos |

---

## Arquitetura

Site estático: sem framework, sem build, sem banco de dados. Cada arquivo tem um trabalho só, então dá para mexer num sem medo de quebrar o outro.

```
ans-links-bio-site-nova/
├── index.html      → estrutura e conteúdo, comentados por bloco
├── css/style.css   → todo o visual (cores e fontes em variáveis)
├── js/links.js     → todos os links, UTMs, suporte e campanha (editar aqui)
├── js/main.js      → aplica links e UTMs e liga a campanha
├── fonts/          → Poppins e Inter em .woff2, guardadas no projeto
├── img/            → imagens em WebP (capas dos protocolos em img/capas/)
├── vercel.json     → cabeçalhos de segurança e cache
├── SEGURANCA.md    → o vercel.json explicado
├── CHANGELOG.md    → o que mudou em cada versão
└── docs/           → documentação da v1 e da v2 (não vai para o site)
```

**Do editor ao ar:** VS Code com Live Server → `git push` → GitHub → Vercel aplica segurança e cache → no ar em cerca de 1 minuto.

---

## Qualidade: performance, acessibilidade e segurança

A página precisa abrir rápido no navegador do Instagram, onde a paciência é curta e a conexão nem sempre ajuda. Cada técnica abaixo foi escolhida por isso e medida.

<p align="center">
  <img src="docs/v2/img/velocidade.webp" alt="Velocidade da v2 no Lighthouse em modo celular: 98 em Performance e 100 em Acessibilidade, Boas práticas e SEO; primeiro conteúdo em 0,9 s, maior conteúdo em 2,3 s, mudança de layout 0, bloqueio 0 ms e peso total de 233 KB, contra cerca de 358 KB na v1; e os cabeçalhos de segurança do vercel.json" width="100%">
</p>

| Medida | v1 | v2 | O que significa |
|---|---|---|---|
| Performance | 99 | **98** | Nota geral de velocidade no celular |
| Acessibilidade · Boas práticas · SEO | 100 · 100 · 100 | **100 · 100 · 100** | Sem nenhum ponto a corrigir |
| Primeiro conteúdo | 0,8 s | **0,9 s** | Quando o texto aparece |
| Maior conteúdo | 2,2 s | **2,3 s** | Quando a foto do topo termina de carregar |
| Mudança de layout | 0 | **0** | Nada "pula" enquanto carrega |
| Bloqueio | 0 ms | **0 ms** | A página responde ao toque na hora |
| Peso total | ~358 KB | **233 KB** | Menos dados para baixar no 4G: sem o carrossel de 17 capas |

<sub>Lighthouse 12 em modo celular, com 4G simulado; na v2, mediana de três medições feitas localmente, antes da publicação. A v2 será medida de novo no ar, com os cabeçalhos da Vercel.</sub>

| Técnica | Onde | Efeito |
|---|---|---|
| Imagens em WebP | `img/` | Página leve para o 4G |
| `fetchpriority="high"` na foto do topo | `index.html` | O navegador baixa primeiro o que aparece primeiro |
| `loading="lazy"` no resto | `index.html` | Imagens abaixo da primeira tela só baixam quando a pessoa rola |
| `width` e `height` em todas as imagens | `index.html` | O espaço fica reservado: nada "pula" enquanto carrega |
| Fontes locais com `preload` | `fonts/` | Texto rápido na fonte certa, sem depender do Google |
| Nenhum script ou estilo dentro do HTML | `index.html` | Permite uma CSP rígida, que bloqueia código injetado |
| Links externos com `noopener noreferrer` | `main.js` | O destino não controla a aba da página |
| Cache por tipo de arquivo | `vercel.json` | Fontes por 1 ano, imagens por 30 dias, CSS e JS por 1 hora |

**Acessibilidade:** link "pular para os links", contorno visível no foco do teclado, texto alternativo nas imagens que informam e respeito a quem pede menos animação no sistema.

**Segurança:** tudo que vem de fora (pixel, analytics, vídeo) precisa ter o domínio liberado na CSP. Senha ou token nunca entra no código. Detalhes em [SEGURANCA.md](SEGURANCA.md).

---

## Como medimos cada clique

Cada botão sai da página com UTM própria, montada pelo código. Ninguém digita parâmetro à mão, então não há erro de digitação nem botão esquecido.

| Parâmetro | Valor |
|---|---|
| `utm_source` | `instagram` |
| `utm_medium` | `bio` |
| `utm_campaign` | `ans-links`, ou o nome da ação quando há campanha ativa |
| `utm_content` | o nome do botão (`plataforma`, `zero-toxina`, `desincha-e-desinflama`, `aula-gratuita`, `grupo-vip`…) |

- **Link que já tem parâmetros:** o código mantém o que existe e só troca as UTMs antigas.
- **WhatsApp:** o `wa.me` não guarda UTM, então o link abre com uma mensagem pronta que identifica quem veio pela bio.
- **Botão sem link:** não vai ao ar quebrado. Ele ganha a etiqueta "link provisório", que denuncia a falta antes de publicar.
- **Visitas:** Vercel Analytics, sem cookies (liga junto com a publicação).

---

## Rodar e manter

**Rodar no seu computador:** não precisa instalar nada além do VS Code.

1. Clonar o repositório e abrir a pasta no VS Code.
2. Instalar a extensão **Live Server** e clicar em **Go Live**. A página abre no navegador e atualiza a cada salvamento.
3. Para ver como no celular: F12 › ícone de celular.
4. Para medir: F12 › **Lighthouse** › Mobile › Analyze.

> No Live Server, os cabeçalhos do `vercel.json` não se aplicam. Eles só valem na Vercel.

**Manter:** cada bloco está marcado no `index.html` com um comentário `<!-- ===== NOME ===== -->`, e o visual fica em `css/style.css`, também dividido por bloco (`/* ---------- NOME ---------- */`).

| Quero… | Como fazer |
|---|---|
| Trocar o link de um botão | No `js/links.js`, trocar só a `url` dele (link limpo, sem UTM). A UTM é montada sozinha |
| Colocar uma campanha no ar | No `js/links.js`, preencher `CAMPANHA` e mudar `ativa: true`. Para tirar: `ativa: false` |
| Adicionar um protocolo | Capa em `img/capas/` em **.webp** (240×353, qualidade 80). No `index.html`, copiar um card da seção PROTOCOLOS e trocar o `data-link`; no `js/links.js`, uma linha nova em `LINKS` com o mesmo nome |
| Trocar a miniatura de um card | Em **.webp**, no triplo do tamanho que aparece: aula e VIP com 192×228 (aparecem com 64×76); parceiros com 174×174 (aparecem com 58×58) |
| Trocar uma imagem que já está no ar | Usar um nome de arquivo novo (ex.: `hero-v2.webp`), porque as imagens ficam 30 dias no cache |
| Adicionar uma ferramenta externa | Liberar o domínio na CSP do `vercel.json` (ver [SEGURANCA.md](SEGURANCA.md)) |

---

## Versões e documentação

O projeto evolui por versões, sempre com o mesmo processo: **documentar → desenhar → codar → medir**. Cada decisão nasce numa sessão de perguntas, é escrita com o porquê, desenhada tela por tela e só então vira código, com um commit por etapa.

| Versão | O que é | Documentação |
|---|---|---|
| **v2** · em desenvolvimento | Redesign: topo mais curto, um botão em destaque, dois protocolos, cadastro para a aula e o VIP, identidade das páginas de venda | [docs/v2](docs/v2/README.md): diagnóstico, 16 decisões, estrutura bloco a bloco, jornada e identidade |
| **v1.0** | A primeira página: plataforma em destaque, aula, VIP, suporte, parceiros e carrossel de produtos | [docs/v1](docs/v1/README.md): o estudo de caso completo · código na marca [`v1.0`](https://github.com/italonevees/ans-links-bio-site-nova/tree/v1.0) |

O que mudou em cada versão, item por item, está no [CHANGELOG](CHANGELOG.md).

---

## Ferramentas, autoria e direitos

| Etapa | Ferramenta |
|---|---|
| Sabatina, desenho e documentação | Claude e Paper |
| Código | Claude Code e VS Code com Live Server |
| Imagens | WebP gerado a partir das fotos originais |
| Versões | Git e GitHub |
| Hospedagem | Vercel |

**Como foi feito:** projeto dirigido por Ítalo Neves para a A Nova Saúde e construído em conjunto com o Claude Code, no desenho, no código e na documentação.

**Autoria:** Ítalo Neves (Patrono), para a A Nova Saúde.

**Direitos de imagem e marcas:** fotos, logos, capas de produtos e marcas parceiras pertencem aos seus donos e estão aqui só para mostrar o projeto. O código pode ser estudado; as imagens não podem ser reutilizadas.
