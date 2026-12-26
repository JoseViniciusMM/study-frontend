# Projeto Tables CSS

Um projeto front-end estático dedicado à implementação e estruturação semântica de dados em formato tabular, empregando HTML5 nativo e estilização via CSS externo.

## 🚀 Tecnologias Utilizadas

* **HTML5:** Marcação estrita para construção da estrutura de dados relacionais.
* **CSS3:** (Via `estilo.css`) Separação da camada de apresentação para formatação e controle das propriedades de renderização da tabela.

## ⚙️ Principais Características Técnicas

* **Estruturação Semântica Tabular:** Utilização hierárquica das tags `<table>`, `<tr>` (linhas), `<th>` (cabeçalhos) e `<td>` (células de dados) para a construção rigorosa do grid de informações.
* **Integração de Protocolos URI:** Implementação do esquema `mailto:` nos nós de âncora (`<a>`), permitindo a delegação da ação de envio de mensagens diretamente ao cliente de e-mail padrão do sistema operacional do usuário.
* **Arquitetura Desacoplada:** Isolamento prático entre a marcação estrutural do documento (`index.html`) e as regras de renderização visual (`estilo.css`), garantindo a separação de responsabilidades (Separation of Concerns).

## 📁 Estrutura de Diretórios

A arquitetura do projeto segue um modelo estático básico, isolando os arquivos-fonte no diretório `src`:

```text
TABLES-CSS/
├── src/
│   ├── Assets/          # Diretório reservado para recursos estáticos complementares (imagens, fontes)
│   ├── estilo.css       # Folha de estilo externa acoplada ao documento
│   └── index.html       # Arquivo raiz e documento principal de marcação estrutural
└── README.md