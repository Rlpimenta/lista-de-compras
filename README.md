# Gestão doméstica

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

## Despesas e resumo

- Registo de despesas e receitas por mês, com valor, categoria, responsável, vencimento, estado e recorrência.
- Orçamento mensal e gráficos de evolução dos últimos 12 meses e de categorias, com filtro de despesas pagas ou registadas.
- Cópia manual de recorrentes do mês anterior e transferência do total do talão para a categoria Supermercado.
- Categorias personalizáveis com ícones e cores; backup JSON financeiro separado do backup da lista de compras.
- Os dados financeiros começam vazios, são armazenados apenas no navegador e não são sincronizados. Não publiques ficheiros de backup no repositório público.

Ficheiros adicionais: `despesas.html`, `despesas.css` e `despesas.js`.
