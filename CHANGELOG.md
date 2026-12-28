# Changelog

O que mudou em cada versão da página de links da A Nova Saúde.
O formato segue o [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/) e as versões seguem o [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [Não publicado] · v2

Redesign da página sobre o mesmo código. O porquê de cada mudança está em [docs/v2](docs/v2/README.md).

### Adicionado
- Bloco **Protocolos do Dr. William**, com o Zero Toxina (página de venda) e o Desincha e Desinflama (quiz).
- Miniaturas na aula gratuita e no grupo VIP; símbolo do WhatsApp no suporte.
- Cadastro próprio para a aula gratuita e para o grupo VIP, cada um com a sua UTM.
- Etiqueta "link provisório" em todo botão que ainda não tem destino.
- Documentação da v2 em `docs/v2/` e este CHANGELOG.

### Alterado
- Identidade das páginas de venda: fundo `#050611` com degradê azul, Poppins nos títulos, Inter nos textos e verde só no botão principal.
- Topo de 560 para cerca de 360 px, para o botão principal aparecer sem rolar.
- Card principal enxuto: título, uma linha e o botão.
- Parceiros em cards compactos, de cerca de 290 para 84 px, com os produtos centralizados na miniatura.
- Suporte desce para o fim da página.
- Página mais leve: de ~358 KB para 233 KB. No Lighthouse em modo celular, 98 em Performance e 100 em Acessibilidade, Boas práticas e SEO.
- README principal passa a apresentar a v2; o estudo de caso da v1 vai para `docs/v1/`.

### Removido
- Carrossel com os 17 produtos: a bio divulga só os dois protocolos de entrada.
- Imagens da v1 que a v2 não usa (capas do carrossel e fotos antigas). Continuam na marca `v1.0`.
- Fontes Playfair Display.

## [1.0] · 2026-12-28

Primeira versão da página, marcada no Git como `v1.0`. O estudo de caso completo está em [docs/v1](docs/v1/README.md).

### Adicionado
- Página estática em HTML, CSS e JavaScript puros, sem framework e sem build.
- Topo com a foto do fundador, card da plataforma com o único botão cheio, aula gratuita, grupo VIP, suporte pelo WhatsApp, marcas parceiras, carrossel de produtos e rodapé com CRM.
- Links e UTMs centralizados em `js/links.js`, com UTM automática em todos os botões.
- Bloco de campanha que liga e desliga no `js/links.js`.
- Cabeçalhos de segurança e cache no `vercel.json`, explicados no `SEGURANCA.md`.
- Imagens em WebP e fontes guardadas no projeto.

[Não publicado]: https://github.com/italonevees/ans-links-bio-site-nova/compare/v1.0...main
[1.0]: https://github.com/italonevees/ans-links-bio-site-nova/tree/v1.0
