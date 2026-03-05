describe('Supplier Domain', () => {
  beforeEach(() => {
    cy.login()
  })

  it('should display suppliers list page', () => {
    cy.visit('/suppliers')
    cy.get('h1').contains('Suppliers').should('be.visible')
    cy.get('[data-automation-id="supplier-list-new-button"]').should('be.visible')
  })

  it('should navigate to new supplier page', () => {
    cy.visit('/suppliers')
    cy.get('[data-automation-id="supplier-list-new-button"]').click()
    cy.url().should('include', '/suppliers/new')
    cy.get('h1').contains('New Supplier').should('be.visible')
  })

  it('should create a new supplier', () => {
    cy.visit('/suppliers/new')
    
    const timestamp = Date.now()
    const itemName = `test-supplier-${timestamp}`
    
    // Use automation IDs for reliable element selection
    cy.get('[data-automation-id="supplier-new-name-input"]').type(itemName)
    cy.get('[data-automation-id="supplier-new-description-input"]').type('Test description for Cypress')
    cy.get('[data-automation-id="supplier-new-submit-button"]').click()
    
    // Should redirect to edit page after creation
    cy.url().should('include', '/suppliers/')
    cy.url().should('not.include', '/suppliers/new')
    
    // Verify the supplier name is displayed on edit page
    cy.get('[data-automation-id="supplier-edit-name-input"]').find('input').should('have.value', itemName)
  })

  it('should update a supplier', () => {
    // First create a supplier
    cy.visit('/suppliers/new')
    const timestamp = Date.now()
    const itemName = `test-supplier-update-${timestamp}`
    const updatedName = `updated-supplier-${timestamp}`
    
    cy.get('[data-automation-id="supplier-new-name-input"]').type(itemName)
    cy.get('[data-automation-id="supplier-new-description-input"]').type('Original description')
    cy.get('[data-automation-id="supplier-new-submit-button"]').click()
    
    // Wait for redirect to edit page
    cy.url().should('include', '/suppliers/')
    
    // Update the name field (auto-save on blur)
    cy.get('[data-automation-id="supplier-edit-name-input"]').find('input').clear().type(updatedName)
    cy.get('[data-automation-id="supplier-edit-name-input"]').find('input').blur()
    
    // Wait for save to complete
    cy.wait(1000)
    
    // Verify the update was saved
    cy.get('[data-automation-id="supplier-edit-name-input"]').find('input').should('have.value', updatedName)
    
    // Update description
    cy.get('[data-automation-id="supplier-edit-description-input"]').find('textarea').clear().type('Updated description')
    cy.get('[data-automation-id="supplier-edit-description-input"]').find('textarea').blur()
    cy.wait(1000)
    
    // Update status
    cy.get('[data-automation-id="supplier-edit-status-select"]').click()
    cy.get('.v-list-item').contains('archived').click()
    cy.wait(1000)
    
    // Navigate back to list and verify the supplier appears with updated name
    cy.get('[data-automation-id="supplier-edit-back-button"]').click()
    cy.url().should('include', '/suppliers')
    
    // Search for the updated supplier
    cy.get('[data-automation-id="supplier-list-search"]').find('input').type(updatedName)
    // Wait for debounce (300ms) plus API call
    cy.wait(800)
    
    // Verify the supplier appears in the search results
    cy.get('table').should('contain', updatedName)
    
    // Clear search and verify all suppliers are shown again
    cy.get('[data-automation-id="supplier-list-search"]').find('input').clear()
    cy.wait(800)
    cy.get('table').should('exist')
  })

  it('should search for suppliers', () => {
    // First create a supplier with a unique name
    cy.visit('/suppliers/new')
    const timestamp = Date.now()
    const itemName = `search-test-${timestamp}`
    
    cy.get('[data-automation-id="supplier-new-name-input"]').type(itemName)
    cy.get('[data-automation-id="supplier-new-description-input"]').type('Search test description')
    cy.get('[data-automation-id="supplier-new-submit-button"]').click()
    cy.url().should('include', '/suppliers/')
    
    // Navigate to list page
    cy.visit('/suppliers')
    
    // Wait for initial load
    cy.get('table').should('exist')
    
    // Search for the supplier
    cy.get('[data-automation-id="supplier-list-search"]').find('input').type(itemName)
    // Wait for debounce (300ms) plus API call
    cy.wait(800)
    
    // Verify the search results contain the supplier
    cy.get('table tbody').should('contain', itemName)
    
    // Clear search and verify all suppliers are shown again
    cy.get('[data-automation-id="supplier-list-search"]').find('input').clear()
    cy.wait(800)
    cy.get('table').should('exist')
  })
})
