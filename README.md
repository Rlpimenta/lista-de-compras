# Lista de compras

Aplicação web responsiva para gerir compras domésticas, criada em HTML, CSS e JavaScript.

## Utilização

Abre `index.html` num navegador ou utiliza o GitHub Pages configurado para a raiz da branch `main`.

## Funcionalidades

- Lista de produtos com categorias, quantidades e estados (por comprar, em casa e opcional).
- Filtros por estabelecimento, ocasião e categoria.
- Supermercados personalizados com seleção de cor.
- Edição de produtos, pesquisa, exportação e importação em JSON.
- Registo opcional do valor total do talão, sem preços individuais.
- Armazenamento local no navegador (localStorage).

A aplicação funciona sem servidor nem dependências externas. As alterações realizadas no navegador não são sincronizadas entre dispositivos. O repositório público contém a lista inicial; os dados locais que alterares e o total do talão não são enviados automaticamente para o GitHub.

## Estrutura

- `index.html` — estrutura e controlos.
- `style.css` — estilos e adaptação ao telemóvel.
- `script.js` — dados iniciais e lógica da aplicação.

Para transferir alterações de um navegador para outro, usa a exportação e importação JSON.
