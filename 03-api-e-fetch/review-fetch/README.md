# Projeto Review Fetch

Uma aplicação desenvolvida em TypeScript sobre o *bundler* Vite, focada na revisão e prática de consumo de APIs RESTful, tipagem de estruturas de dados complexas e programação assíncrona.

## 🚀 Tecnologias e Ferramentas

* **TypeScript:** Utilizado para a definição de interfaces rigorosas (`ProductsResponse`, `Produtos`, `Post`) que mapeiam a estrutura dos payloads JSON recebidos, garantindo segurança estática durante o desenvolvimento.
* **Fetch API:** Consumo nativo de endpoints externos (`dummyjson.com` e histórico de `jsonplaceholder.typicode.com`) utilizando a sintaxe moderna de `async/await`. 
* **Vite:** Ferramenta de *build* e servidor de desenvolvimento local, otimizando o carregamento de módulos e a transpilação do código TS.

## ⚙️ Principais Características Técnicas

* **Mapeamento de Objetos Complexos:** Modelagem de dados aninhados através de interfaces TypeScript (como os objetos `dimensions` e `meta` dentro de `Produtos`), assegurando a integridade dos dados transitados.
* **Programação Assíncrona e Tratamento de Erros:** Implementação de requisições HTTP assíncronas com validação rigorosa de status de resposta (`response.ok`), lançando exceções (`throw new Error`) no fluxo de execução caso a comunicação com o serviço falhe.
* **Gerenciamento de Estado em Memória:** Demonstração de diferentes abordagens de armazenamento de estado no lado do cliente, utilizando tanto a injeção de dados em arrays via *spread operator* (`products.push(...)`) quanto a atribuição direta de objetos completos.

## 📁 Estrutura de Diretórios

O versionamento segue a arquitetura padrão de um projeto Vite configurado para TypeScript:

```text
REVIEW-FETCH/
├── public/
├── src/
│   ├── assets/
│   ├── counter.ts       # Script secundário/estado
│   ├── main.ts          # Lógica principal de tipagem, consumo de API e log de dados
│   └── style.css        
├── .gitignore
├── db.json              # Estrutura local para possível mock de banco de dados (ex: json-server)
├── index.html           # Arquivo raiz e ponto de entrada da aplicação
├── package-lock.json
├── package.json
├── tsconfig.json        # Regras e configurações do compilador TypeScript
└── README.md