<p align="center">
  <img src="docs/readme/capa.webp" alt="Página de links da A Nova Saúde, com o Dr. William Araujo, fundador" width="100%">
</p>

<h1 align="center">A Nova Saúde · Página de links</h1>

<p align="center">
  Uma página de links feita à mão em HTML, CSS e JavaScript puros, que transforma o clique na bio do Instagram num caminho organizado.<br>
  Esta é a documentação de <strong>como</strong> e <strong>por que</strong> ela foi construída.
</p>

> **Versão atual: v2.** Este estudo de caso conta a construção da v1 (marcada como `v1.0`). O que mudou na v2 está na [documentação da v2](docs/v2/README.md). As seções [Arquitetura](#arquitetura) e [Rodar e manter](#rodar-e-manter) já descrevem o código de hoje.

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-semântico-0D4A8A?style=flat-square&logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-puro-1A6CB5?style=flat-square&logo=css3&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-vanilla-04B4FC?style=flat-square&logo=javascript&logoColor=white">
  <img alt="Vercel" src="https://img.shields.io/badge/Vercel-deploy-002A40?style=flat-square&logo=vercel&logoColor=white">
  <img alt="Lighthouse" src="https://img.shields.io/badge/Lighthouse-99%20·%20100%20·%20100%20·%20100-22D07A?style=flat-square&logo=lighthouse&logoColor=white">
</p>

---

## Índice

1. [Em resumo](#em-resumo)
2. [O desafio](#o-desafio)
3. [Como pensamos](#como-pensamos)
4. [O que a pessoa vê, de cima para baixo](#o-que-a-pessoa-vê-de-cima-para-baixo)
5. [Identidade visual](#identidade-visual)
6. [Decisões de projeto e o porquê](#decisões-de-projeto-e-o-porquê)
7. [Arquitetura](#arquitetura)
8. [Qualidade: performance, acessibilidade e segurança](#qualidade-performance-acessibilidade-e-segurança)
9. [Como medimos cada clique](#como-medimos-cada-clique)
10. [Rodar e manter](#rodar-e-manter)
11. [Versão 2](#versão-2-o-redesign)
12. [Ferramentas, autoria e direitos](#ferramentas-autoria-e-direitos)

---

## Em resumo

A página abre no link da bio do Instagram da A Nova Saúde, escola de saúde fundada pelo Dr. William Araujo. São um arquivo HTML, uma folha de estilo e dois arquivos de JavaScript, sem framework e sem etapa de build.

| Medida (v1) | Resultado |
|---|---|
| Lighthouse no celular | **99** Performance · **100** Acessibilidade · **100** Boas práticas · **100** SEO |
| Peso total | ~358 KB (era ~622 KB antes das imagens em WebP) |
| Texto na tela | 0,8 s, com fontes guardadas no projeto |
| Mudança de layout | 0: nada "pula" enquanto carrega |
| Segurança | CSP rígida, HSTS, proteção contra iframe, nenhum script embutido no HTML |
| Rastreio | UTM automática em todos os botões |

**Stack:** HTML5 semântico · CSS3 puro · JavaScript sem bibliotecas · Vercel.

---

## O desafio

O link da bio é a única porta clicável de um perfil no Instagram. Quando cai num lugar genérico, quem chegou não sabe o que fazer e vai embora.

O objetivo foi fazer cada visitante encontrar o próximo passo certo em segundos, numa página com a cara da marca, rápida no 4G e fácil de manter por quem não é programador.

**Restrições que guiaram o projeto:**

- **Abrir rápido no navegador do Instagram**, onde a paciência é curta e a conexão nem sempre ajuda.
- **Um único objetivo principal**, sem virar uma lista de botões iguais.
- **Manutenção simples:** trocar um link ou ligar uma campanha mexendo num arquivo só.
- **Publicidade médica:** sem promessa de cura, CRM visível e aviso de conteúdo educativo, como pedem as regras do CFM.

---

## Como pensamos

Quem clica na bio chega em momentos diferentes. A página foi desenhada para dois públicos: quem ainda não é aluno (o principal) e quem já é. Cada um encontra o seu caminho sem precisar procurar, e nenhum clique fica sem próximo passo.

```mermaid
flowchart TD
    IG["Instagram · link da bio"] --> P["Página de links · uma tela só"]
    P --> N["Ainda não é aluno<br/><i>público principal</i>"]
    P --> A["Já é aluno<br/><i>público secundário</i>"]
    N --> N1["Plataforma<br/>objetivo nº 1: virar aluno"]
    N --> N2["Campanha ativa<br/>ação do momento, com prazo"]
    N --> N3["Aula gratuita<br/>segunda chance"]
    N --> N4["Grupo VIP<br/>fica por perto"]
    A --> A1["Fale com nosso time<br/>suporte no WhatsApp"]
    A --> A2["Marcas parceiras<br/>indicações da escola"]
    A --> A3["Instagram do fundador<br/>reforça a autoridade"]

    classDef destaque fill:#04B4FC,stroke:#04B4FC,color:#002A40
    classDef caixa fill:#0D4A8A,stroke:#1A6CB5,color:#FFFFFF
    class N1 destaque
    class IG,P,N,A,N2,N3,N4,A1,A2,A3 caixa
```

O caminho de quem ainda não é aluno vem primeiro na página e tem o único destaque forte. Quem já é aluno sabe o que procura e encontra logo abaixo.

---

## O que a pessoa vê, de cima para baixo

Um funil curto, do clique mais importante para o menos importante. Cada bloco tem um papel; se um bloco novo entra, outro precisa justificar por que fica.

<p align="center">
  <img src="docs/readme/telas.webp" alt="Três telas da página no celular: topo e plataforma; aula gratuita, grupo VIP e suporte; parceiros e carrossel de produtos" width="100%">
</p>

| # | Bloco | Por que está aqui |
|---|---|---|
| 1 | **Topo:** foto do fundador que se apaga no azul da marca, com a frase "Faça parte da comunidade mais saudável do Brasil" | Autoridade e promessa no primeiro segundo |
| 2 | **Plataforma:** o card mais forte, com o único botão cheio da página | É o objetivo nº 1, então nunca disputa atenção |
| 3 | **Campanha ativa**, só quando houver | Ação com prazo pede urgência; sem campanha, o bloco some |
| 4 | **Aula gratuita** | Segunda chance para quem ainda não está pronto para comprar |
| 5 | **Grupo VIP** | Mantém por perto quem não comprou e avisa das próximas ações |
| 6 | **Fale com nosso time** | Caminho direto para quem já é aluno ou tem dúvida |
| 7 | **Marcas parceiras** | Indicações da escola, depois dos caminhos da própria marca |
| 8 | **Carrossel de produtos** | Mostra a variedade de conteúdos sem alongar a página |
| 9 | **Rodapé:** Instagram do fundador, CRM e aviso educativo | Fechamento e conformidade com as regras médicas |

---

## Identidade visual

A página conversa com o lugar de onde vem o clique: as artes do perfil da A Nova Saúde no Instagram.

<p align="center">
  <img src="docs/readme/marca.webp" alt="Paleta de cores, tipografia e hierarquia dos botões da página" width="100%">
</p>

- **Cores:** azul-escuro `#0D4A8A` no fundo, azul médio `#1A6CB5` nos cards, ciano `#04B4FC` só nos destaques, marinho `#002A40` para texto sobre claro.
- **Tipografia:** Playfair Display nos títulos (negrito e itálico) e Inter no corpo, botões e rótulos.
- **Hierarquia dos botões:** um único botão cheio, depois borda ciano, depois contorno. Os parceiros usam as próprias cores.

---

## Decisões de projeto e o porquê

Toda escolha da página tem um motivo escrito. Se um motivo deixa de valer, a decisão é revista.

| Área | Decisão | Por quê |
|---|---|---|
| Estratégia | Estrutura curta, um papel por bloco | Página de links perde força quando vira lista |
| Estratégia | Plataforma acima de tudo, com um único botão cheio | Hierarquia clara: o objetivo nº 1 nunca disputa atenção |
| Estratégia | Aula gratuita e grupo VIP como segunda e terceira chance | Captura e retém quem ainda não está pronto para comprar |
| Estratégia | Parceiros como indicação, sem cupom | Mantém o foco na escola e preserva a exclusividade de quem já é aluno |
| Estratégia | Bloco de campanha que liga e desliga | A bio vira vitrine de cada ação sem redesenhar a página |
| Marca | Identidade das artes do Instagram | A página conversa com o lugar de onde vem o clique |
| Marca | Topo com a foto do fundador apagando no azul | Autoridade com acabamento premium logo no primeiro segundo |
| Código | Links e UTMs centralizados em `js/links.js` | Um lugar só para trocar links; UTM sem erro de digitação |
| Código | Dados em `links.js`, lógica em `main.js` | Trocar um link não arrisca quebrar a lógica |
| Código | HTML, CSS e JS separados, nada embutido | Código organizado e base para uma CSP rígida |
| Infra | Site estático na Vercel | Rápido, sem custo de servidor, publicado a cada push |
| Performance | Imagens WebP, fontes locais, carregamento priorizado | Abre rápido no 4G: menos gente desiste antes de clicar |
| Segurança | Cabeçalhos de segurança no `vercel.json` | Bloqueia código injetado, força HTTPS, impede a página de ser embutida |
| Compartilhamento | Open Graph com imagem própria | O link enviado no WhatsApp vira um cartão com a cara da marca |

---

## Arquitetura

Site estático: sem framework, sem build, sem banco de dados. Cada arquivo tem um trabalho só, então dá para mexer num sem medo de quebrar o outro.

<p align="center">
  <img src="docs/readme/arquitetura.webp" alt="Arquitetura: links.js e main.js alimentam o index.html, que recebe o visual de style.css e fonts; e o caminho VS Code, git push, GitHub, Vercel, no ar" width="100%">
</p>

```
ans-links-bio-site/
├── index.html      → estrutura e conteúdo
├── css/style.css   → todo o visual
├── js/links.js     → todos os links, UTMs e a campanha (editar aqui)
├── js/main.js      → aplica links e UTMs, liga a campanha
├── fonts/          → fontes .woff2
├── img/            → imagens em WebP (capas dos produtos em img/capas/)
├── vercel.json     → cabeçalhos de segurança e cache
└── docs/           → documentação da v1 e da v2 (não vai para o site)
```

**Do editor ao ar:** VS Code com Live Server → `git push` → GitHub → Vercel aplica segurança e cache → no ar em cerca de 1 minuto.

---

## Qualidade: performance, acessibilidade e segurança

A nota 99 no celular não veio de uma ferramenta mágica: veio de oito escolhas pequenas, cada uma medida.

<p align="center">
  <img src="docs/readme/qualidade.webp" alt="Notas do Lighthouse: 99 em Performance e 100 em Acessibilidade, Boas práticas e SEO; métricas e cabeçalhos de segurança" width="100%">
</p>

| Técnica | Onde | Efeito |
|---|---|---|
| Imagens em WebP | `img/` | Página de ~622 KB para ~358 KB |
| `fetchpriority="high"` na foto do topo | `index.html` | O navegador baixa primeiro o que aparece primeiro |
| `loading="lazy"` no resto | `index.html` | Imagens abaixo da primeira tela só baixam quando a pessoa rola |
| `width` e `height` em todas as imagens | `index.html` | O espaço fica reservado: mudança de layout zero |
| Fontes locais com `preload` | `fonts/` | Texto em 0,8 s, sem depender do Google |
| Nenhum script ou estilo dentro do HTML | `index.html` | Permite uma CSP rígida, que bloqueia código injetado |
| Links externos com `noopener noreferrer` | `main.js` | O destino não controla a aba da página |
| Cache por tipo de arquivo | `vercel.json` | Fontes por 1 ano, imagens por 30 dias, CSS e JS por 1 hora |

**Acessibilidade:** link "pular para os links", contorno visível no foco do teclado, texto alternativo em todas as imagens e respeito a quem pede menos animação no sistema.

**Regra de ouro da segurança:** tudo que vem de fora (pixel, analytics, vídeo) precisa ter o domínio liberado na CSP. O que a página usa é público por natureza, então senha ou token nunca entra no código. Detalhes em [SEGURANCA.md](SEGURANCA.md).

---

## Como medimos cada clique

Cada botão sai da página com UTM própria, montada pelo código. Ninguém digita parâmetro à mão, então não há erro de digitação nem botão esquecido.

| Parâmetro | Valor |
|---|---|
| `utm_source` | `instagram` |
| `utm_medium` | `bio` |
| `utm_campaign` | `ans-links`, ou o nome da ação quando há campanha ativa |
| `utm_content` | o nome do botão (`plataforma`, `aula-gratuita`, `grupo-vip`…) |

- **Link que já tem parâmetros:** o código mantém o que existe e só troca as UTMs antigas.
- **WhatsApp:** o `wa.me` não guarda UTM, então o link abre com uma mensagem pronta que identifica quem veio pela bio.
- **Botão sem link:** não vai ao ar quebrado. Ele ganha uma etiqueta visível que denuncia o erro antes de publicar.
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
| Trocar uma imagem | Usar um nome de arquivo novo (ex.: `hero-v2.webp`), porque as imagens ficam 30 dias no cache |
| Adicionar uma ferramenta externa | Liberar o domínio na CSP do `vercel.json` (ver [SEGURANCA.md](SEGURANCA.md)) |

---

## Versão 2: o redesign

A versão 2 redesenha a mesma página sobre o mesmo código, com o processo de sempre: **documentar → desenhar → codar → medir**.

<p align="center"><a href="docs/v2/README.md"><img src="docs/v2/img/capa.webp" alt="Versão 2: a mesma página, mais direta" width="100%"></a></p>

**→ [Documentação completa da v2](docs/v2/README.md):** diagnóstico, decisões com o porquê, estrutura bloco a bloco, jornada com os cadastros, identidade nova e a prévia da página inteira.

- **Topo mais curto**, para o botão principal aparecer sem rolar.
- **Card principal enxuto:** título, uma linha e o botão.
- **Dois protocolos de entrada logo abaixo**, Zero Toxina e Desincha e Desinflama, no lugar do carrossel de produtos.
- **Aula gratuita e grupo VIP com cadastro próprio e miniatura**, para medir qual caminho traz mais contatos.
- **Parceiros em cards compactos** e suporte com o símbolo do WhatsApp, deixando a página mais curta.
- **Identidade das páginas de venda:** fundo preto, azul da marca, Poppins e um único botão verde.

Cada mudança nasce numa sessão de perguntas que testa a ideia antes do desenho, é desenhada tela por tela e só então vira código, com um commit por etapa. As notas do Lighthouse da v2 serão medidas quando ela for ao ar.

---

## Ferramentas, autoria e direitos

| Etapa | Ferramenta |
|---|---|
| Sabatina, desenho e documentação | Claude e Paper |
| Código | VS Code com Live Server |
| Imagens | Python + Pillow para converter em WebP |
| Versões | Git e GitHub |
| Hospedagem | Vercel |

**Autoria:** projeto feito por Patrono e Ítalo para a A Nova Saúde.

**Direitos de imagem e marcas:** fotos, logos, capas de produtos e marcas parceiras pertencem aos seus donos e estão aqui só para mostrar o projeto. O código pode ser estudado; as imagens não podem ser reutilizadas.
