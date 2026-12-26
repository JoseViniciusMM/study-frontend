# Projeto Clone - Site IFRO

Este projeto é uma reprodução front-end da estrutura principal da página do Instituto Federal de Rondônia (IFRO). O foco do desenvolvimento está na marcação semântica e na organização estrutural dos elementos do documento, separando a lógica de apresentação através de folhas de estilo.

## 🚀 Tecnologias e Ferramentas

* **HTML5:** Utilizado para a estruturação do esqueleto da aplicação, aplicando tags semânticas (`<header>`, `<nav>`, `<footer>`, `<ul>`, `<li>`) para melhor organização do DOM e suporte a ferramentas de leitura.
* **CSS3:** (Via `src/style.css`) Empregado para o controle de layout, posicionamento de elementos (como o uso de classes `.flex-row` e containers) e formatação geral da página.

## ⚙️ Principais Características Técnicas

* **Barra de Acessibilidade Padrão Gov:** Implementação de um bloco superior focado em navegação por âncoras internas (saltos para conteúdo, menu, busca e rodapé).
* **Estruturação de Cabeçalho em Camadas:** Divisão do `<header>` em seções distintas para acomodar links de utilidade, identificação principal (logos e tipografia institucional) e redes sociais.
* **Navegação Centralizada:** Construção de uma barra de navegação principal (`<nav>`) baseada em listas não ordenadas, pronta para receber regras de estilização horizontal.
* **Rodapé Modulado:** Organização estrutural do `<footer>` em blocos de listas (Serviços, Redes Sociais, RSS, Sobre o site), facilitando a futura aplicação de layouts em grid ou flexbox.

## 📁 Estrutura de Diretórios

A arquitetura do projeto segue um modelo estático básico, com separação clara entre a raiz do documento e seus recursos físicos:

```text
CLONE-IFRO/
├── src/
│   ├── Assets/      # Diretório para armazenamento de imagens/ícones (fb.png, etc.)
│   └── style.css    # Regras de estilização do projeto
├── index.html       # Estrutura principal de marcação
└── README.md