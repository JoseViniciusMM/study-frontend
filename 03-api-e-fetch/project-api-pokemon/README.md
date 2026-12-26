# Projeto API Pokémon

Uma aplicação desenvolvida em TypeScript para consumo de API REST. O projeto integra-se à [PokéAPI](https://pokeapi.co/) para buscar, processar e exibir dados em formato de tabela, gerenciando o estado da aplicação para controle de paginação.

## 🚀 Tecnologias e Ferramentas

* **TypeScript:** Tipagem estática aplicada à estrutura de dados da API (Interface `Pokemon`) para maior segurança e previsibilidade do código.
* **Vite:** Utilizado como *bundler* e servidor local de desenvolvimento, garantindo inicialização rápida e HMR (Hot Module Replacement).
* **Fetch API:** Consumo de serviços assíncronos nativo do navegador, com uso ostensivo de `async/await`.
* **HTML5 / CSS3:** Estruturação da árvore de elementos e estilização da aplicação.

## ⚙️ Principais Funcionalidades

* **Consumo Dinâmico de API REST:** Requisição ao endpoint principal da `pokeapi.co` para extração do mapeamento inicial.
* **Processamento Assíncrono em Lote:** Mapeamento do array de resultados primários e execução de múltiplas requisições simultâneas utilizando `Promise.all` para obter dados detalhados (ID e Sprites) de cada entidade.
* **Controle de Paginação:** Lógica de estado para armazenar as rotas *next* e *previous* retornadas pela API, controlando dinamicamente os eventos de clique e a propriedade `disabled` dos botões de navegação.
* **Manipulação de DOM e Renderização:** Construção e injeção de *template strings* HTML diretamente na tabela (elemento `HTMLTableSectionElement`), atualizando o documento de forma dinâmica a cada requisição.

## 📁 Estrutura de Diretórios

O versionamento segue o escopo padrão de um projeto Vite configurado para TypeScript:

```text
project-api-pokemon/
├── public/
├── src/
│   ├── assets/
│   ├── main.ts          # Script contendo toda a lógica de consumo, paginação e DOM
│   └── style.css
├── .gitignore
├── index.html           # Arquivo raiz de entrada
├── package-lock.json
├── package.json
└── README.md