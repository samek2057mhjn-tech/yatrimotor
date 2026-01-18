import Logins from "../../Pages/Login"

describe("Login Functionality", () => {
  let loginData;
  const loginPage = new Logins();

  before(() => {
    cy.fixture("loignuser.json").then((data) => {
      loginData = data.validUser;
    });
  });
   it("should successfully open homepage", () => {
    cy.wait(1000)
    loginPage.visit();
    cy.wait(1000)
  });

  it("should login successfully", () => {
    loginPage.loginprocess(loginData.userEmail, loginData.userPassword);
  });

});

