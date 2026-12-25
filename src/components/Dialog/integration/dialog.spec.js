describe("dialog", () => {
  beforeEach(() => {
    cy.visit("/");
    cy.get("#dialog").contains("button", "Open dialog").focus().click();
  });

  it("should expose its title and take focus", () => {
    cy.get("[role=dialog]")
      .should("have.attr", "aria-modal", "true")
      .and("have.focus")
      .invoke("attr", "aria-labelledby")
      .then((titleId) => {
        cy.get(`[id="${titleId}"]`).should("have.text", "Publish changes?");
      });
  });

  it("should close on Escape and give focus back", () => {
    cy.get("body").type("{esc}");
    cy.get("[role=dialog]").should("not.exist");
    cy.get("#dialog").contains("button", "Open dialog").should("have.focus");
  });

  it("should close with the close button", () => {
    cy.get(".gc-dialog__close").click();
    cy.get("[role=dialog]").should("not.exist");
  });

  it("should keep focus inside", () => {
    cy.get(".gc-dialog__footer button").last().focus();
    cy.get(".gc-dialog__footer button")
      .last()
      .trigger("keydown", { key: "Tab" });
    cy.get(".gc-dialog__close").should("have.focus");
    cy.get(".gc-dialog__close").trigger("keydown", {
      key: "Tab",
      shiftKey: true,
    });
    cy.get(".gc-dialog__footer button").last().should("have.focus");
  });

  it("should fit a phone viewport", () => {
    cy.viewport(375, 667);
    cy.get("[role=dialog]").then(($dialog) => {
      const { left, right } = $dialog[0].getBoundingClientRect();

      expect(left).to.be.at.least(0);
      expect(right).to.be.at.most(375);
    });
  });
});
