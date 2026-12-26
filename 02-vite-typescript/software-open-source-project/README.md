# Projeto Software Open Source Cards

Uma aplicação front-end baseada no *bundler* Vite, desenvolvida para demonstrar a renderização dinâmica de dados estruturados utilizando TypeScript e manipulação direta do Document Object Model (DOM).

## 🚀 Tecnologias e Ferramentas

* **TypeScript:** Utilizado para garantir segurança de tipo em tempo de desenvolvimento, definindo a estrutura de dados esperada para a geração dos componentes.
* **Vite:** Ferramenta de *build* empregada para orquestrar o ambiente de desenvolvimento local, oferecendo carregamento rápido de módulos ECMAScript e transpilação eficiente do TypeScript.
* **HTML5 / CSS3:** Marcação estrutural do nó raiz e aplicação de regras de estilo via classe e propriedades inline computadas dinamicamente.

## ⚙️ Principais Características Técnicas

* **Tipagem Estática e Estrutura de Dados:** Implementação da interface `Card` para padronizar e tipar estritamente o array de objetos `listaDeCards`, assegurando que propriedades como `titulo`, `tecnologias` e `cor` sigam os contratos definidos.
* **Injeção Dinâmica via DOM:** Utilização de `document.querySelector` para captura do nó contêiner (`#cards`) e injeção do HTML parseado em tempo de execução através da propriedade `innerHTML`.
* **Mapeamento de Matrizes Aninhadas:** Uso ostensivo de `Array.prototype.map()` acoplado a *template strings*. O script realiza um mapeamento primário para os dados principais do objeto e um mapeamento secundário interno para extrair e iterar o array de *strings* da chave `tecnologias`, concatenando os nós resultantes com o método `.join('')`.

## 📁 Estrutura de Diretórios

O versionamento do projeto adota a estrutura padrão de módulos gerados pelo Vite:

```text
SOFTWARE-OPEN-SOURCE-PROJECT/
├── public/
├── src/
│   ├── estilo.css
│   ├── main.ts              # Script principal com a lógica de tipagem e injeção no DOM
│   └── typescript.svg
├── .gitignore
├── index.html               # Arquivo raiz e ponto de entrada contendo a div #cards
├── package-lock.json
├── package.json
├── tsconfig.json            # Configurações e regras do compilador TypeScript
└── README.md