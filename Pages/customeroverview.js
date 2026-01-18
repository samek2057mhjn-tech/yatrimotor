class customer{

    get customerclick(){
        return cy.get("div.flex.flex-row")
    }
    Overview(){
        this.customerclick.contains("Customers").click()
        cy.wait(3000)
       
        cy.get('div.rounded-xl.border').each(($card) => {
    
        const label = $card.find('.text-black2.text-h3').text().trim();
        const value = $card.find('.text-h1.text-black').text().trim();

         cy.log(`${label}: ${value}`);
        });
    }
    Customerlist(){
        cy.get(".whitespace-nowrap").contains("Customer Lists").click()
    }
    fetchFirstRow() {
  
    cy.get('table.min-w-full')
    .find('thead th')
    .then(($headers) => {
    const columnNames = $headers.toArray().map(h => h.innerText.trim());

      cy.get('table.min-w-full')
        .find('tbody tr')
        .first()
        .find('td')
        .each(($cell, index) => {
          const colName = columnNames[index] || `Column ${index}`;
          cy.log(`${colName}: ${$cell.text().trim()}`);
        });
    });
}

}
export default customer