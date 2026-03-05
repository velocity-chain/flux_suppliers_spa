describe('Navigation Drawer', () => {
  beforeEach(() => {
    cy.login()
  })

  it('should open navigation drawer with hamburger menu', () => {
    cy.visit('/suppliers')
    cy.get('[data-automation-id="nav-drawer-toggle"]').should('be.visible')
    cy.get('[data-automation-id="nav-drawer-toggle"]').click()
    
    // Check that drawer is visible with domain sections
    cy.contains('SUPPLIER DOMAIN').should('be.exist')
    cy.contains('ORGANIZATION DOMAIN').should('be.exist')
    cy.contains('PRODUCT DOMAIN').should('be.exist')
    cy.contains('ALERT DOMAIN').should('be.exist')
    cy.contains('ANALYTICS DOMAIN').should('be.exist')
  })
  it('should have all supplier domain links in drawer', () => {
    cy.visit('/suppliers')
    cy.get('[data-automation-id="nav-drawer-toggle"]').click()
    
    cy.get('[data-automation-id="nav-suppliers-list-link"]').should('be.visible')
    cy.get('[data-automation-id="nav-suppliers-new-link"]').should('be.visible')
  })
  it('should have organization domain link in drawer', () => {
    cy.visit('/suppliers')
    cy.get('[data-automation-id="nav-drawer-toggle"]').click()
    
    cy.get('[data-automation-id="nav-organizations-list-link"]').should('be.visible')
  })
  it('should have product domain link in drawer', () => {
    cy.visit('/suppliers')
    cy.get('[data-automation-id="nav-drawer-toggle"]').click()
    
    cy.get('[data-automation-id="nav-products-list-link"]').should('be.visible')
  })
  it('should have alert domain link in drawer', () => {
    cy.visit('/suppliers')
    cy.get('[data-automation-id="nav-drawer-toggle"]').click()
    
    cy.get('[data-automation-id="nav-alerts-list-link"]').should('be.visible')
  })
  it('should have analytics domain link in drawer', () => {
    cy.visit('/suppliers')
    cy.get('[data-automation-id="nav-drawer-toggle"]').click()
    
    cy.get('[data-automation-id="nav-analyticss-list-link"]').should('be.visible')
  })

  it('should have admin and logout at bottom of drawer', () => {
    // Login with admin role to see admin link
    cy.login(['admin'])
    cy.visit('/suppliers')
    cy.get('[data-automation-id="nav-drawer-toggle"]').click()
    
    // Admin and Logout should be visible in the drawer
    cy.get('[data-automation-id="nav-admin-link"]').should('be.visible')
    cy.get('[data-automation-id="nav-logout-link"]').should('be.visible')
  })

  it('should navigate to different pages from drawer', () => {
    cy.visit('/suppliers')
    cy.get('[data-automation-id="nav-drawer-toggle"]').click()
    
    cy.get('[data-automation-id="nav-s-list-link"]').click()
    cy.url().should('include', '/s')
  })

  it('should close drawer after navigation', () => {
    cy.visit('/suppliers')
    cy.get('[data-automation-id="nav-drawer-toggle"]').click()
    
    cy.get('[data-automation-id="nav-s-list-link"]').click()
    
    // Drawer should close after navigation (temporary drawer)
    cy.wait(500)
    cy.contains('SUPPLIER DOMAIN').should('not.be.visible')
  })
})