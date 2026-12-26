# Projeto Fritando Ovo

Site de receitas com ovo. Tem uma página inicial com a lista de receitas, uma página de detalhe da receita e uma página de erro 404. Os dados das receitas ficam no `db.json`, servido pelo `json-server`.

Os prints das telas estão na pasta `docs/`.

## Tecnologias

* **HTML5 e CSS3:** páginas inicial, de receita e de erro (`src/pages/`).
* **TypeScript + Vite:** renderização das receitas no DOM.
* **json-server:** API fake com os dados de `db.json`.

## Como rodar

```bash
npm install
npm run server   # API em http://localhost:3000
npm run dev      # em outro terminal
```
