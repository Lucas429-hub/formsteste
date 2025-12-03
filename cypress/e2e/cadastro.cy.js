describe("Testes do Sistema de Cadastro", () => {

  beforeEach(() => {
    cy.visit("http://127.0.0.1:8080"); 
  });

  // -----------------------------------------------------
  // Teste 1 — Carregamento Inicial
  // -----------------------------------------------------
  it("teste1 Deve carregar todos os elementos principais da página", () => {
    cy.get("#nome").should("be.visible");
    cy.get("#email").should("be.visible");
    cy.get("#usuario").should("be.visible");
    cy.get("#senha").should("be.visible");
    cy.get("#confirmaSenha").should("be.visible");
    cy.get("#btnCadastrar").should("be.visible");
    cy.get("#btnLimpar").should("be.visible");
  });


  // -----------------------------------------------------
  // Teste 2 — Validação dos campos obrigatórios
  // -----------------------------------------------------
  it("teste 2 Deve mostrar erro ao tentar cadastrar com campos vazios", () => {
    cy.get("#btnCadastrar").click();
    cy.contains ('Erro: Por favor, preencha todos os campos.')
  });


  // -----------------------------------------------------
  // Teste 3 — Cadastro Bem-Sucedido
  // -----------------------------------------------------
  it("teste 3 Deve cadastrar corretamente e exibir na lista", () => {
    cy.get("#nome").type("João Silva");
    cy.get("#email").type("joao@gmail.com");
    cy.get("#usuario").type("joao123");
    cy.get("#senha").type("12345678");
    cy.get("#confirmaSenha").type("12345678");

    cy.get("#btnCadastrar").click();

    cy.get("#mensagem")
      .should("be.visible")
      .and("contain", "Cadastro realizado com sucesso!");

    cy.get("#listaCadastros li").should("have.length", 1);
    cy.get("#listaCadastros li").first().should("contain", "João Silva - joao@gmail.com");
  });


  // -----------------------------------------------------
  // Teste 4 — Evitar cadastros duplicados
  // -----------------------------------------------------
  it("teste 4 Não deve permitir cadastrar o mesmo nome e e-mail duas vezes", () => {

    // Primeiro cadastro
    cy.get("#nome").type("Maria");
    cy.get("#email").type("maria@gmail.com");
    cy.get("#usuario").type("mariaUser");
    cy.get("#senha").type("12345678");
    cy.get("#confirmaSenha").type("12345678");
    cy.get("#btnCadastrar").click();

    // Segundo cadastro duplicado
    cy.get("#nome").type("Maria");
    cy.get("#email").type("maria@gmail.com");
    cy.get("#usuario").type("mariaUser2");
    cy.get("#senha").type("12345678");
    cy.get("#confirmaSenha").type("12345678");
    cy.get("#btnCadastrar").click();

    cy.get("#mensagem")
      .should("be.visible")
      .and("contain", "Erro: Este cadastro já existe.");

    cy.get("#listaCadastros li").should("have.length", 1);
  });


  // -----------------------------------------------------
  // Teste 5 — Limpar lista de cadastros
  // -----------------------------------------------------
  it("teste 5 Deve limpar a lista ao clicar no botão Limpar Lista", () => {

    // Criar cadastro
    cy.get("#nome").type("Pedro");
    cy.get("#email").type("pedro@gmail.com");
    cy.get("#usuario").type("pedro123");
    cy.get("#senha").type("12345678");
    cy.get("#confirmaSenha").type("12345678");
    cy.get("#btnCadastrar").click();

    cy.get("#listaCadastros li").should("have.length", 1);

    // Limpar lista
    cy.get("#btnLimpar").click();

    cy.get("#listaCadastros li").should("have.length", 0);
  });

});