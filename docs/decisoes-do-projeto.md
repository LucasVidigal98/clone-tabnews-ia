# Decisões do projeto clone-tabnews-ia

O clone-tabnews-ia é um projeto de estudo de desenvolvimento com IA. A página
inicial exibe um aviso de construção. O projeto usa Next.js com App Router e
TypeScript e define um hook para formatar e verificar os arquivos preparados
para commit.
[Descrição do projeto](../README.md) · [Scripts e dependências](../package.json)

Este registro cobre as seis conversas anteriores do Codex disponíveis neste
Codespace, de 10 de novembro a 1º de dezembro de 2026. As datas seguem o fuso de
Brasília.

## Base do projeto e guia de contribuição

Em 10 de novembro, o pedido foi iniciar o repositório com o mínimo de código,
seguindo as convenções modernas do Next.js. A versão solicitada foi a
`16.6.2`. Na ocasião, o registro npm retornou 404 para essa versão e foi
adotado o Next.js `16.4.6`, que segue fixado no projeto junto com React e
React DOM `19.3.1`. A base usa App Router em `app/`, TypeScript em modo
estrito, ESLint e scripts de desenvolvimento, build e produção.
[Dependências](../package.json) · [TypeScript](../tsconfig.json) · Commit
`d408ddb`.

Na mesma conversa, foi solicitado um guia conciso de contribuição em
`AGENTS.md`, condicionado à ausência de um arquivo na raiz. Depois, o usuário
pediu que o guia mantivesse as orientações duradouras. Ele define a organização
das rotas e do código compartilhado, convenções de nomes e componentes,
validações antes da entrega, testes focados em comportamentos não triviais,
práticas de commits e pull requests e cuidados com segredos e entradas
externas. Os comandos de ESLint e Prettier foram acrescentados a pedido em
1º de dezembro. [Guia de contribuição](../AGENTS.md) · Commits `075664b` e
`ec154bd`.

## Página inicial em construção

Em 10 de novembro, o pedido foi substituir a home por uma tela “Em construção”,
com a frase “Construindo o Tabnews-ia.” e uma animação de confetes ao abrir a
página. A implementação usa `react-confetti`, layout responsivo, metadados
para a tela de construção e idioma `pt-BR`. Durante a validação, o verificador
do Next.js falhou na leitura da saída de `tsc --showConfig`. A configuração
`experimental.useTypeScriptCli: false` fez o build usar a API do TypeScript.
[Página](../app/page.tsx) · [Layout](../app/layout.tsx) ·
[Configuração do Next.js](../next.config.ts) · Commit `2bd1eca`.

## Chrome e Chrome DevTools MCP no Codespace

Em 10 de novembro, o pedido foi instalar o Google Chrome e configurar o Chrome
DevTools MCP no escopo do usuário. O Chrome foi instalado em
`~/.local/opt/google-chrome`, com as bibliotecas do sistema necessárias
resolvidas no espaço do usuário. O servidor MCP foi registrado em
`~/.codex/config.toml` para executar em modo headless, com perfil isolado e
acesso a arquivos limitado a `/workspaces/clone-tabnews-ia`. A sessão registrou
o Chrome `157.0.8103.50` e validou a conexão com o MCP, a listagem das
ferramentas e a abertura de uma página no navegador.

## Desempenho da página inicial

Em 15 de novembro, o usuário pediu uma revisão de desempenho da home. A rota
`/` passou a usar um Server Component e continuou pré-renderizada. O código
cliente ficou concentrado na camada de confetes. O `react-confetti` é
carregado dinamicamente no navegador e a animação inicia quando ele fica
ocioso, com um temporizador como alternativa. O efeito respeita
`prefers-reduced-motion`. A revisão reduziu a contagem de partículas de 220
para 140 e agrupou as atualizações de tamanho com `requestAnimationFrame`.
[Página](../app/page.tsx) · [Camada de confetes](../app/confetti-layer.tsx) ·
Commit `d0781c3`.

A revisão passou por lint, checagem de tipos e build de produção. O usuário
pediu o commit e o envio da melhoria e, em seguida, o mesmo para a skill
Vercel React Best Practices e seu lockfile. As duas mudanças foram enviadas
para `main` em commits separados.
[Diretrizes de desempenho](../.agents/skills/vercel-react-best-practices/SKILL.md)
· [Lockfile de skills](../skills-lock.json) · Commits `d0781c3` e `3c4b6f3`.

## ESLint e Prettier

Em 1º de dezembro, o usuário pediu a configuração do ESLint segundo a
documentação oficial do Next.js e reservou eventuais correções para outra
etapa. O projeto manteve a Flat Config com regras de Core Web Vitals e
TypeScript. `npm run lint` verifica o projeto e `npm run lint:fix` aplica
correções automáticas. A primeira verificação passou sem apontar erros.
[Configuração do ESLint](../eslint.config.mjs) ·
[Scripts](../package.json) · Commit `ec154bd`.

Depois, o usuário pediu configurar o Prettier e formatar os arquivos. O
projeto adotou Prettier `3.10.1`, largura de linha de 80 caracteres, aspas
duplas, ponto e vírgula e vírgulas finais onde a sintaxe permite. O
`.prettierignore` exclui dependências, arquivos gerados e diretórios de
ferramentas como `.agents/` e `.codex/`. `npm run format` aplica a
formatação e `npm run format:check` verifica o estilo. A entrega passou por
formatação, lint e build de produção.
[Configuração do Prettier](../.prettierrc.json) ·
[Exclusões](../.prettierignore) · Commit `ec154bd`.

## Hook de pré-commit e testes

Em 1º de dezembro, o pedido foi configurar o pré-commit com Husky e
lint-staged conforme a documentação das versões instaladas e testar, em um
clone temporário, commits que deveriam passar e falhar. Foram instalados
Husky `9.1.7` e lint-staged `17.6.3`. O script `prepare` configura o Husky
e o hook chama `npx lint-staged` para processar os arquivos preparados para
commit. Em JavaScript, JSX, TypeScript e TSX, o hook roda `prettier --write`
seguido de `eslint --fix`. Em JSON, CSS e Markdown, roda
`prettier --write`.
[Hook](../.husky/pre-commit) · [Configuração](../package.json) · Commit
`e3a063a`.

| Cenário testado com `git commit`         | Resultado                                               |
| ---------------------------------------- | ------------------------------------------------------- |
| TSX válido com formatação fora do padrão | Prettier corrigiu, ESLint passou e o commit foi aceito. |
| Sintaxe inválida                         | Prettier retornou erro e bloqueou o commit.             |
| Uso explícito de `any` em TypeScript     | ESLint retornou erro e bloqueou o commit.               |

O clone temporário permitiu a ativação do hook porque o `.git/config` do
workspace estava somente para leitura durante a implementação. A entrega
também passou em `npm run format:check`, `npm run lint` e `npm run build`.
Naquela instalação, o npm reportou oito vulnerabilidades já presentes nas
dependências.
