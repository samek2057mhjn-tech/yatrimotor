class login{
    get emailid(){
        return cy.get('#new-email');
    }
    get password(){
        return cy.get("#new-password")
    }
    get loginbutton(){
        return cy.get("button[type='submit']");}

    
    visit(baseUrl = Cypress.config("baseUrl")) {
    cy.visit(baseUrl);
    return this;
   }
    loginprocess(email,password){
        this.visit()
        this.emailid.type(email),
        this.password.type(password),
        this.loginbutton.click()
    }


}
export default login;