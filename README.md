# basic-auth

Testes End-to-End com Cypress

Este projeto utiliza o Cypress para realizar testes end-to-end (E2E) na aplicação.
Abaixo estão as instruções para instalar, configurar e executar os testes.

📦 1. Pré-requisitos

Antes de tudo, é necessário ter instalado:

Node.js (versão 14 ou superior)

NPM (instalado junto com o Node)

Para verificar, use:

node -v
npm -v

🚀 2. Instalando o Cypress

Dentro do diretório do seu projeto, execute:

npm install cypress --save-dev


Após instalar, você pode abrir o Cypress pela primeira vez usando:

npx cypress open


Isso irá:

Criar a pasta cypress/ automaticamente

Criar o arquivo cypress.config.js

Exibir a interface gráfica do Cypress

📁 3. Estrutura de pastas criada

Após rodar o comando acima, sua estrutura será semelhante a:

cypress/
  e2e/
    exemplo.cy.js
cypress.config.js


O arquivo exemplo.cy.js contém testes de exemplo que podem ser apagados.

✍️ 4. Criando seus testes

Crie seus arquivos de teste dentro da pasta:

cypress/e2e/


Exemplo simples de teste:

describe('Página Inicial', () => {
  it('Deve carregar o título da página', () => {
    cy.visit('http://localhost:3000');
    cy.contains('h1', 'Bem-vindo');
  });
});

▶️ 5. Como rodar os testes
✔️ Rodar com interface gráfica:
npx cypress open


A janela do Cypress irá abrir e você poderá selecionar e executar os testes.

✔️ Rodar testes pelo terminal (modo headless):
npx cypress run


Esse modo executa os testes sem abrir a interface e gera relatórios direto no terminal.

🔧 6. Configurações extras (opcional)

Você pode editar o arquivo:

cypress.config.js


Por exemplo, para definir a URL base do seu projeto:

const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
  },
});


Agora, nos testes você pode usar:

cy.visit('/');

🧪 7. Boas práticas

Nomeie bem seus testes

Mantenha cada arquivo testando apenas uma parte da aplicação

Utilize cy.get() com seletores únicos (ex: data-testid)

✅ 8. Conclusão

Seguindo essas instruções, você terá o Cypress totalmente configurado e pronto para criar e executar testes E2E no seu projeto.