# Alura React com Tailwind CSS

Repositório de estudos e projeto prático do curso **React com Tailwind CSS: estilizando componentes**, da Alura. O projeto principal é o Alura Newsletter, uma aplicação construída com React, Vite e Tailwind CSS, com formulário de identificação, listagem de artigos e alternância entre temas claro e escuro.

## Propósito

Registrar o aprendizado sobre estilização de componentes React com classes utilitárias do Tailwind CSS, aplicando layouts responsivos, personalização de cores e tipografia, estados de interação e modo escuro.

## Aprendizados

- uso do Vite para desenvolvimento local, atualização da interface durante a edição e geração da versão de produção;
- integração do Tailwind CSS ao Vite com o plugin `@tailwindcss/vite`;
- composição de classes utilitárias diretamente nos componentes React;
- aplicação de espaçamentos, dimensões, cores, bordas, sombras e tipografia;
- compreensão de unidades relativas como `rem` e sua relação com o tamanho da fonte do elemento raiz;
- organização de layouts com Flexbox e Grid;
- abordagem mobile-first e uso de breakpoints como `sm` e `lg`;
- estilização de estados com variantes como `hover:`, `focus:`, `focus-visible:` e `active:`;
- personalização de cores e fonte com `@theme`;
- configuração do modo escuro com `@custom-variant` e classes `dark:`;
- reutilização de estilos e composição de variantes de botões por meio de props;
- gerenciamento de estado com hooks React e persistência do tema e dos dados de identificação no `localStorage`.

## Organização dos exemplos

| Arquivo ou diretório | Conceito principal |
| --- | --- |
| `alura-newsletter/vite.config.js` | configuração do Vite com os plugins de React e Tailwind CSS |
| `alura-newsletter/src/index.css` | importação do Tailwind, paleta personalizada, fonte Montserrat e variante de modo escuro |
| `alura-newsletter/src/App.jsx` | composição da aplicação, alternância de tema e persistência dos dados no `localStorage` |
| `alura-newsletter/src/components/Header/Header.jsx` | cabeçalho com saudação, controle de tema e botão de saída |
| `alura-newsletter/src/components/ToggleTheme/ToggleTheme.jsx` | alternância dos ícones de sol e lua com Heroicons |
| `alura-newsletter/src/components/Button/Button.jsx` | botão reutilizável com variantes, transições e estados de interação |
| `alura-newsletter/src/components/Form/Form.jsx` | formulário de nome e e-mail com campos controlados |
| `alura-newsletter/src/components/Form/InputForm.jsx` | campo reutilizável com associação entre label e input e estilos de foco e validação |
| `alura-newsletter/src/components/ArticleList/ArticleList.jsx` | listagem de artigos em Grid com uma ou duas colunas conforme o breakpoint |
| `alura-newsletter/src/components/ArticleList/ElementList/ElementList.jsx` | cartão de artigo com título, tags e parágrafos |
| `alura-newsletter/src/components/ArticleList/ElementList/TagList.jsx` | distribuição das tags conforme o espaço disponível, usando `ResizeObserver` |
| `alura-newsletter/src/components/ArticleList/ElementList/Tag.jsx` | estilização das tags com cores, tipografia e efeitos de hover |
| `alura-newsletter/data/articles.json` | dados locais usados na listagem de artigos |

## Como executar

Com o Node.js e o npm instalados, entre no diretório da aplicação a partir da raiz do repositório e instale as dependências:

```bash
cd alura-newsletter
npm install
```

Inicie o servidor de desenvolvimento do Vite:

```bash
npm run dev
```

Abra o endereço informado no terminal. Preencha o nome e o e-mail para visualizar os artigos. Os dados de identificação e a preferência de tema ficam salvos no navegador; os artigos são carregados de um arquivo JSON local.

Para gerar a versão de produção:

```bash
npm run build
```

Para visualizar localmente a versão gerada:

```bash
npm run preview
```

Para executar a análise estática com Oxlint:

```bash
npm run lint
```
