describe("select", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("should be styled like Input", () => {
    cy.get("#select .gc-select__field")
      .first()
      .should("have.css", "appearance", "none")
      .and("have.css", "height", "44px");
    cy.get("#select .gc-select--medium .gc-select__field").should(
      "have.css",
      "height",
      "40px"
    );
    cy.get("#select .gc-select__icon svg")
      .first()
      .should("have.css", "width", "16px");
  });

  it("should link its label and hint and change its value", () => {
    cy.get("#select")
      .contains("label", "Status")
      .invoke("attr", "for")
      .then((fieldId) => {
        cy.get(`[id="${fieldId}"]`)
          .should("have.value", "published")
          .and("have.attr", "aria-describedby", `${fieldId}-hint`)
          .select("Draft")
          .should("have.value", "draft");
      });
  });
});
