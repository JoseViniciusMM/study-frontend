# Projeto Avaliativo - Formulário de Cadastro

Aplicação front-end focada na estruturação e processamento de dados de formulário. O projeto é construído sobre o *bundler* Vite, utilizando marcação estrita no HTML5 e TypeScript para a lógica do lado do cliente.

## 🚀 Tecnologias e Ferramentas

* **HTML5:** Estruturação semântica de formulários para coleta de dados.
* **CSS3:** Injeção de regras de estilo via `src/style.css` para controle da árvore de renderização.
* **TypeScript:** Transpilação de código estritamente tipado (através do `tsconfig.json`) para os scripts `main.ts` e `counter.ts`.
* **Vite:** Ferramenta de *build* e servidor de desenvolvimento local, otimizando o carregamento de módulos ES nativos (`<script type="module">`).

## ⚙️ Principais Características Técnicas

* **Coleta e Tipagem de Entradas:** Uso de inputs específicos (`type="text"`, `type="date"`, `type="number"`, `type="radio"`, `type="checkbox"`) para garantir a captura correta dos tipos de dados primitivos via DOM.
* **Validação Nativa (Client-Side):** Implementação de atributos de restrição nativos do HTML5, como `required` e `min="0"`, bloqueando a submissão de payloads incompletos ou inválidos antes do processamento via script.
* **Arquitetura Baseada em Módulos:** O arquivo de entrada `index.html` consome o TypeScript diretamente como módulo, delegando ao Vite a responsabilidade de transpilação e empacotamento durante o tempo de execução e build.
* **Integração de Estado:** Estrutura preparada para manipulação de eventos e estados (como indicado pela presença do `counter.ts` e `main.ts`) a partir das interações no nó do formulário.

## 📁 Estrutura de Diretórios

A organização segue a convenção do Vite para projetos *Vanilla TypeScript*:

```text
projeto-avaliativo/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── typescript.svg
│   │   └── vite.svg
│   ├── counter.ts       # Script para lógica auxiliar/estado
│   ├── main.ts          # Script principal injetado no DOM
│   └── style.css        # Folha de estilos base
├── .gitignore
├── index.html           # Ponto de montagem da aplicação
├── package-lock.json
├── package.json         # Gerenciamento de dependências e scripts do Vite
├── tsconfig.json        # Regras e configurações do compilador TypeScript
└── README.md