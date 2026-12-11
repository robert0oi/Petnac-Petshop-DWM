# PetNac — Petshop

Projeto acadêmico de Desenvolvimento Web para Mobile (UNISENAC). Site institucional e
catálogo de um petshop fictício, construído apenas com HTML5, CSS3 e JavaScript puro,
sem frameworks nem bibliotecas externas.

## Como abrir

Não precisa de servidor nem de instalação. Basta abrir o arquivo `index.html` em
qualquer navegador moderno (Chrome, Edge, Firefox ou Safari).

As fontes Inter e Poppins são carregadas do Google Fonts, então, sem internet, o site
usa Arial como alternativa e continua funcionando normalmente.

## Páginas

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Página inicial, com 12 seções |
| `produtos.html` | Catálogo geral, com filtro, busca, ordenação e guia de rações |
| `alimentacao.html` | Rações, petiscos e alimentos úmidos |
| `conforto.html` | Camas, mantas, tocas e itens de clima |
| `brinquedos.html` | Brinquedos, mordedores e itens de passeio |
| `servicos.html` | Banho e tosa, veterinária, preços e agendamento |
| `blog.html` | Dicas, com filtro por categoria, busca e newsletter |
| `galeria-caes.html` | Galeria de fotos de cães |
| `galeria-gatos.html` | Galeria de fotos de gatos |

As nove páginas compartilham o mesmo cabeçalho e o mesmo rodapé, e todas são
alcançáveis a partir da página inicial.

## Estrutura dos arquivos

```
Petnac-Petshop-DWM/
├── index.html              Página inicial
├── produtos.html           Catálogo geral
├── alimentacao.html        \
├── conforto.html            > Catálogos por categoria
├── brinquedos.html         /
├── servicos.html           Serviços e agendamento
├── blog.html               Dicas
├── galeria-caes.html       Galeria de cães
├── galeria-gatos.html      Galeria de gatos
├── README.md               Este arquivo
└── assets/
    ├── css/
    │   ├── base.css              Cores, textos, cabeçalho, botões,
    │   │                         formulários, janelas e rodapé
    │   ├── home.css              Página inicial
    │   ├── paginas-internas.css  Base comum das páginas internas
    │   ├── loja.css              Catálogos por categoria
    │   ├── produtos.css          Catálogo geral
    │   ├── servicos.css          Página de serviços
    │   ├── blog.css              Blog
    │   └── galeria.css           Galerias de fotos
    ├── js/
    │   ├── main.js        Menu responsivo, janelas de contato e newsletter,
    │   │                  mapa sob demanda e data mínima do agendamento
    │   ├── validacao.js   Validação dos formulários
    │   ├── home.js        Carrossel, galeria, curtidas, contadores e avaliações
    │   ├── loja.js        Filtro dos catálogos por categoria
    │   ├── produtos.js    Filtro, busca, ordenação e abas do guia de rações
    │   ├── servicos.js    Máscara de telefone e validação do agendamento
    │   ├── blog.js        Filtro por categoria, busca e leitura expansível
    │   └── galeria.js     Visualizador ampliado, com teclado
    └── img/
        ├── hero-*.jpg       Fundos da seção de abertura
        ├── carousel-*.jpg   Fundos do carrossel de ofertas
        ├── galeria-*.jpg    Fotos das galerias de cães e gatos
        └── produtos/        Fotos dos produtos dos catálogos
```

## Organização do código

O HTML cuida só da estrutura e do conteúdo. Não há nenhum estilo embutido
(`style="..."`), nenhuma tag `<style>` e nenhum evento JavaScript escrito dentro das
tags (`onclick`, `onload`). Toda a aparência está nos arquivos CSS e todo o
comportamento nos arquivos JavaScript, ligados por classes e atributos `data-`.

Cada página carrega `base.css` e, depois, só o CSS da sua própria área. O mesmo vale
para os scripts: `main.js` em todas, e os demais conforme a necessidade de cada página.

O CSS é escrito em *mobile first*: as regras gerais valem para o celular e as media
queries só ampliam o layout em telas maiores. Os pontos de quebra foram escolhidos
pelo conteúdo, não por modelos de aparelho, e estão comentados no topo de cada arquivo.

## Funcionalidades em JavaScript

1. Menu responsivo com submenus que se fecham sozinhos
2. Carrossel de ofertas com setas e indicadores
3. Troca automática dos fundos da seção de abertura
4. Galeria ampliada com navegação por botões e teclado
5. Botão de curtir as fotos, com contagem salva em `localStorage`
6. Contadores animados com `requestAnimationFrame`
7. Filtro e paginação das avaliações
8. Filtro dos catálogos por categoria
9. Busca, filtro e ordenação no catálogo geral, com abas no guia de rações
10. Filtro por categoria, busca e leitura expansível no blog
11. Máscara de telefone e validação do agendamento
12. Validação dos formulários em tempo real
13. Janelas modais com o elemento nativo `<dialog>`
14. Animação de entrada dos cards ao rolar a página (`IntersectionObserver`)
15. Mapa da loja carregado só quando a pessoa clica

## Formulários

O formulário de contato tem 12 elementos (nome, e-mail, telefone, nome do pet, tipo de
pet, canal e horário de retorno, data e horário de atendimento, assunto, mensagem e
botão) e o da newsletter tem 2. Há ainda o formulário de agendamento em `servicos.html`
e a busca do blog.

A validação é feita em JavaScript, com a API de validação do HTML5 (`required`,
`minlength`, `type`, `min`, `step`), mensagens em português e `aria-invalid` nos campos
com erro.

## Acessibilidade

- Link "Pular para o conteúdo" no início de cada página
- Todas as imagens têm texto alternativo descritivo
- Estados dos botões informados por `aria-pressed`, `aria-expanded` e `aria-current`
- Mensagens de erro e de sucesso anunciadas por `role="status"` e `aria-live`
- Animações desligadas para quem configurou `prefers-reduced-motion`
- Navegação completa por teclado, inclusive nas galerias ampliadas

## Otimização

- Imagens redimensionadas e recomprimidas antes de entrar no projeto
- `loading="lazy"` e `decoding="async"` nas imagens fora da primeira tela
- Dimensões e proporções das imagens (`width`, `height` e `aspect-ratio`) controladas no CSS, mantendo o HTML limpo e evitando saltos de layout
- Scripts com `defer`, para não travar a exibição da página
- `preconnect` para o Google Fonts e `display=swap` nas fontes
- CSS dividido por área, para cada página baixar só o que usa
- O mapa só é carregado quando solicitado, economizando dados de quem não usa

## Validação

- HTML: sem erros no validador do W3C (https://validator.w3.org/)
- CSS: sem prefixos de fabricante (`-webkit-`, `-moz-`), para validar em
  https://jigsaw.w3.org/css-validator/

## Créditos das imagens

As fotos dos pets vêm do [Unsplash](https://unsplash.com/license). As fotos dos
produtos são ilustrativas e servem apenas para demonstração acadêmica.

## Observação

Site sem servidor: os formulários não enviam dados de verdade. Ao enviar, o
JavaScript valida os campos e exibe uma mensagem de confirmação simulada.
