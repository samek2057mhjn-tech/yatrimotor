import Customer from "../../Pages/customeroverview"
import login from "../../Pages/Login";

describe("Customer Overview", () => {
let loginData;
const Cus = new Customer();
const log = new login();
 before(() => {
    cy.fixture("loignuser.json").then((data) => {
      loginData = data.validUser;
    });
  });

it("should successfully go customer", () => {
    log.visit()
    log.loginprocess(loginData.userEmail, loginData.userPassword)
    Cus.Overview()
    Cus.Customerlist()
    Cus.fetchFirstRow()
  });


});