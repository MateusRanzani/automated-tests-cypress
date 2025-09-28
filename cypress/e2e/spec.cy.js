describe("Login", () => {
  it("Success login", () => {
    cy.login("mateusranzani@hotmail.com", "12345");

    cy.location("pathname").should("eq", "/home");
  });

  it("Error login", () => {
    cy.login("mateusranzani@hotmail.com", "123");

    cy.get(".alert > :nth-child(2)").contains("Email e/ou senha inválidos");
  });

  it("Add product to cart", () => {
    cy.login("mateusranzani@hotmail.com", "12345");

    cy.get(
      ':nth-child(1) > .card-body > div > [href="/minhaListaDeProdutos"] > [data-testid="adicionarNaLista"]'
    ).click();

    cy.get("h1").contains("Lista de Compras");

    cy.get('[data-testid="adicionar carrinho"]').click();
    cy.location("pathname").should("eq", "/carrinho");
  });

  it("Clear cart", () => {
    cy.login("mateusranzani@hotmail.com", "12345");

    cy.get(
      ':nth-child(1) > .card-body > div > [href="/minhaListaDeProdutos"] > [data-testid="adicionarNaLista"]'
    ).click();

    cy.get("h1").contains("Lista de Compras");

    cy.get('[data-testid="adicionar carrinho"]').click();
    cy.location("pathname").should("eq", "/carrinho");

    cy.get('[data-testid="lista-de-compras"]').click();

    cy.get('[data-testid="limparLista"]').click();
    cy.get('[data-testid="shopping-cart-empty-message"]').contains(
      "Seu carrinho está vazio"
    );
  });

  it("Search product", () => {
    cy.login("mateusranzani@hotmail.com", "12345");
    cy.get('[data-testid="pesquisar"]').type("logitech");
    cy.get('[data-testid="botaoPesquisar"]').click();

    cy.get(":nth-child(1) > .row > :nth-child(1)");
  });

  it("Logout user", () => {
    cy.login("mateusranzani@hotmail.com", "12345");

    cy.get('[data-testid="logout"]').click();
  });
});
