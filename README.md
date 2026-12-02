# Portfólio de Maria Alice Rocha de Alcantara

Portfólio do meu 1º período de Ciência da Computação na **CESAR School**, feito com **HTML, CSS e JavaScript puros**.

Ele conta a história de quem está começando na computação: experimentando áreas diferentes (jogos, programação, design, hardware e web), aprendendo a desenvolver projetos e descobrindo que tipo de profissional quer ser.

🔗 **Site publicado:**
[Portifólio] (https://alicerocha07.github.io/portfolio/index.html)

🎮 **Meu jogo no Bitsy:** [UNRELEASED (remember)](https://maria-alice-rocha.itch.io/unreleased-remember), no itch.io

## Páginas

| Página | O que tem |
| --- | --- |
| `index.html` | Apresentação com mapa em pixel art das áreas, sobre mim, interesses profissionais, projetos em destaque, o que me inspira e contato |
| `projetos.html` | Artefato do Projeto 1 (Segurança no Transporte Público), SentinelaLog e exercícios em Python, Arduino, experimentos web e UNRELEASED (remember) no Bitsy |
| `trajetoria.html` | Tecnologias e ferramentas, experiências (REC'n'Play 2026, ILAC) e formação, com os certificados do REC'n'Play e da ILAC |
| `estudos.html` | Lista de links de estudo com busca e filtro por categoria |

## Critérios da atividade

- **Layout com Flexbox e Grid:** o cabeçalho, os filtros e o rodapé usam Flexbox. A abertura (apresentação + mapa), as áreas de interesse, os projetos, as tecnologias e a lista de estudos usam CSS Grid. O layout se adapta ao celular.
- **Tags semânticas:** `header`, `nav`, `main`, `section`, `article`, `aside`, `figure`/`figcaption`, `address`, `dl`, `table` (com `caption` e `th`), `details`/`summary`, `output`, `time`, `form`/`fieldset`/`legend` e `footer`.
- **Navegação:** quatro páginas ligadas pelo mesmo menu, com a página atual marcada por `aria-current="page"`.
- **Recursos em JavaScript** (`js/script.js`):
  1. Tema claro/escuro, lembrado pelo navegador (`localStorage`);
  2. Menu para celular;
  3. Filtro de projetos por área, que também funciona pelo link (`projetos.html?area=jogos`);
  4. Simulador de PWM no projeto com Arduino;
  5. Busca e filtro na lista de links de estudo;
  6. Ano atual no rodapé.
- **Marcação válida:** as páginas seguem o HTML5 e são conferidas no [W3C Markup Validation Service](https://validator.w3.org/).
- **Acessibilidade:** link para pular para o conteúdo, textos alternativos nas imagens, foco visível no teclado, `aria-label`, `aria-expanded`, `aria-pressed` e respeito à preferência de reduzir animações.

## Estrutura

```
portfolio/
├── index.html
├── projetos.html
├── trajetoria.html
├── estudos.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── img/          mapa, ícones e ilustrações em pixel art (SVG)
└── README.md
```

## Como executar

Não precisa instalar nada:

1. Clone o repositório: `git clone https://github.com/alicerocha07/portfolio`
2. Abra o `index.html` no navegador.

## Tecnologias

- HTML5
- CSS3 (Flexbox, Grid, variáveis CSS e media queries)
- JavaScript, sem bibliotecas

## Créditos

- Cores: paleta [Sweetie 16](https://lospec.com/palette-list/sweetie-16), de GrafxKid.
- Fontes: [Sora](https://fonts.google.com/specimen/Sora) e [Atkinson Hyperlegible](https://fonts.google.com/specimen/Atkinson+Hyperlegible), do Google Fonts.

## Autora

**Maria Alice Rocha de Alcantara**, estudante de Ciência da Computação na CESAR School.
[GitHub](https://github.com/alicerocha07) · [LinkedIn](https://www.linkedin.com/in/maria-alice-rocha-de-alcantara-058291428)
