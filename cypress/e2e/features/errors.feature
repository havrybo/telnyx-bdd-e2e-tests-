Feature: Error pages

@TC-G-13
  Scenario: Invalid product URL returns a not-found page
    Given The user opens an invalid product URL
    Then A not-found message should be visible
    And A link back to the home page should be available
