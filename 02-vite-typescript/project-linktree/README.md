# Projeto Linktree

Uma aplicação desenvolvida para atuar como um agregador de links centralizado. O projeto foca na estruturação semântica do código, utilizando HTML5, CSS3 e TypeScript, gerenciado via NPM.

## 🚀 Tecnologias e Ferramentas

* **HTML5:** Marcação semântica (com uso de tags como `<main>`, `<header>`, `<nav>`, e `<footer>`) para estruturação hierárquica adequada do documento.
* **CSS3:** Importado via `style.css` para controle de propriedades de layout, display e dimensionamento dos elementos.
* **TypeScript:** Arquivo `main.ts` integrado para lógica e manipulação dinâmica do DOM.
* **Node Package Manager (NPM):** Utilização do `package.json` para mapeamento de dependências locais e execução de scripts de desenvolvimento.

## ⚙️ Principais Características Técnicas

* **Organização de Assets:** Separação estrita de recursos estáticos, com subdiretórios específicos para renderização de ícones de redes sociais (`/icons`) e imagens de perfil/QR Code (`/img`).
* **Estrutura de Navegação:** Agrupamento de links estruturados dentro do escopo `<nav>`, utilizando classes padronizadas (ex: `.button`) para reaproveitamento de código no CSS.
* **Protocolo de Comunicação Direta:** Implementação de âncora com o URI scheme `mailto:` no botão de e-mail, acionando diretamente o cliente de e-mail padrão em nível de sistema operacional.

## 📁 Estrutura de Diretórios

O projeto segue um padrão de organização modular, isolando o código-fonte e estáticos no diretório `src`:

```text
project-linktree/
├── src/
│   ├── assets/
│   │   ├── icons/
│   │   │   ├── blog.png
│   │   │   ├── email.png
│   │   │   ├── gitHub.png
│   │   │   ├── gitLab.png
│   │   │   ├── instagram.png
│   │   │   └── linkedin.png
│   │   └── img/
│   │       ├── fotoPerfil.png
│   │       └── qrCode.png
│   ├── main.ts          # Ponto de entrada do script TypeScript
│   └── style.css        # Folha de estilos
├── .gitignore
├── index.html           # Documento principal de estruturação HTML
├── package-lock.json
├── package.json
└── README.md