# 🍔 Point Burger — Cardápio de Hamburgueria Artesanal Online

Aplicação web front-end para cardápio digital e pedidos de hamburgueria artesanal (**Point Burger**), desenvolvida com **HTML5**, **CSS3**, **JavaScript**, **Swiper.js** e **Toastify JS**.

![alt text](<point burger-comprimida.webp>)

---

## 📋 Sobre o Projeto

O **Point Burger** apresenta uma vitrine interativa de lanches artesanais, combos e bebidas com foco em apresentação visual, navegação por carrosséis e ações para adicionar itens ao carrinho.

### Principais seções e recursos

- **Cabeçalho e funcionamento:** marca **Point Burger**, endereço (`Av. Modelo, 000 – Bairro Central`) e horário de atendimento (`terça a domingo, das 18h às 22h`).
- **Seção Hero:** chamada principal com destaque visual, área preparada para mídia/vídeo de fundo (`#hero-video-container`) e imagem (`./assets/img/imagem-hero.png`), além de botão de navegação direta para `#menu`.
- **Carrossel de lanches e combos (`.swiper-lanches`):** cards com imagem, nome, descrição, preço e botão **Adicionar ao carrinho** (`data-name` e `data-price`), incluindo X-Burger Clássico, X-Burger Gigante, X-Burger Explosivo, X-Bacon Supremo, X-Salada Especial, combos variados, Double Cheddar, X-Frango Crispy e Veggie Burger.
- **Carrossel de bebidas (`.swiper-bebidas`):** cards com refrigerantes em lata, sucos, chá gelado e água mineral com botão **Adicionar ao carrinho**.
- **Bibliotecas e fontes externas:** **Swiper.js (v11)** para os carrosséis, **Toastify JS** para notificações e fontes `Bebas Neue` e `Roboto` via **Google Fonts**.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** — estrutura semântica das páginas e marcação dos cards do cardápio.
- **CSS3** — estilos modulares organizados por responsabilidade (`geral.css`, `header.css`, `hero.css`, `section.css`, `footer.css`, `responsive.css`, `animacoes.css`).
- **JavaScript** — manipulação do DOM, interatividade do cardápio e lógica da aplicação (`script.js`).
- **Swiper.js** — carrosséis de lanches e bebidas.
- **Toastify JS** — notificações visuais na tela.

---

## 🗂️ Estrutura de Arquivos e Diretórios

```text
├── README.md
├── icone carrinho.webp
├── index.html
├── script.js
├── assets/
│   └── img/
│       ├── bebidas/
│       │   ├── agua-mineral.webp
│       │   ├── cha-gelado.webp
│       │   ├── coca-cola-comprimida.webp
│       │   ├── Cola zero render-comprimida.webp
│       │   ├── Copo com suco de maracuja.webp
│       │   ├── guarana-zero.webp
│       │   ├── Guaraná Antarctica-comprimida.webp
│       │   ├── maracuja-comprimida.webp
│       │   ├── suco-hortela.webp
│       │   ├── suco-laranja.webp
│       │   └── uva.webp
│       ├── icone-logo/
│       │   ├── icone carrinho.webp
│       │   └── logo.webp
│       └── lanches/
│           ├── burger-explosao.webp
│           ├── combo-bacon.webp
│           ├── combo-economico.webp
│           ├── supremo.webp
│           └── x-frango.webp
├── css/
│   ├── animacoes.css
│   ├── footer.css
│   ├── geral.css
│   ├── header.css
│   ├── hero.css
│   ├── responsive.css
│   └── section.css
└── .kombai/
    └── footer.css
```
