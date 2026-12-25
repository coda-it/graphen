describe("switch", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("should be focusable, named and togglable", () => {
    cy.get("#switch .gc-switch__input[aria-label=Off]")
      .should("have.attr", "role", "switch")
      .focus()
      .should("have.focus")
      .and("not.be.checked");
    cy.get("#switch .gc-switch").first().click();
    cy.get("#switch .gc-switch__input[aria-label=Off]").should("be.checked");
  });

  it("should not toggle when disabled", () => {
    cy.get("#switch .gc-switch__input[aria-label=Disabled]").should(
      "be.disabled"
    );
  });
});
