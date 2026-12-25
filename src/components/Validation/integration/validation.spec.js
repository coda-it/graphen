describe("validation", () => {
  it("should show its message without hover and link it to the field", () => {
    cy.visit("/");
    cy.contains("#validation .gc-validation__message", "Email is required")
      .should("be.visible")
      .invoke("attr", "id")
      .then((messageId) => {
        cy.get("#validation")
          .contains("label", "Email")
          .invoke("attr", "for")
          .then((fieldId) => {
            cy.get(`[id="${fieldId}"]`)
              .should("have.attr", "aria-invalid", "true")
              .and("have.attr", "aria-describedby", messageId);
          });
      });
  });
});
