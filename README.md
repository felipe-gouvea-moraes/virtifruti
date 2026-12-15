# Virtifruti
Projeto de aprendizado de construção full stack

# Versões

## 0.4.2 15/12/2026
- Refatorei os ativos base da web, os separando por pastas.
- Dei início á area do gerente, começando pela página do gerenciamento de funcionários.

## 0.4.1 14/12/2026
- Refatorei o processamento de dados do servidor de realizar login, separando os serviços http, camada de dados, controller, repository, dentre outros.
- Criei o test.ts, me permitindo testar funcões específicas dentro do projeto sem ter que dar início ao servidor.

## 0.4 13/12/2026
- implementei o TypeScript na página de login, a deixando reativa.
- Fiz um campo de erro que aparece quando o servidor retorna 401.
- Fiz o POST na parte do cliente (Logar).
- Fiz o processamento do POST de logar (ainda de forma all in one no arquivo index.ts), que valida se o usuário está no banco de dados.
- Para a implementação do Post, também criei o shared (contratos) e o .env.

## 0.3.1 12/12/2026
- Finalizei a extrutura e estilização do site.

## 0.3 11/12/2026
- Avancei a produção da página de login, montando sua extrutura e chegando na metade da estilização

## 0.2 09/12/2026
- Incluí o rest http e o debuger do bun.
- Implementei a validação de rotas da API do bun.
- Iniciei o banco de dados, junto com o entendimento do Hash BCrypt e ULID para Ids

## 0.1 07/12/2026
- Criei o projeto bun, fazendo o servidor HTTP  bun e python.
- Também comecei a estruturação web.