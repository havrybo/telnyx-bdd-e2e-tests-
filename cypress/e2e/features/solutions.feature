Feature: Solutions pages

@TC-G-08
  Scenario: Healthcare solution page shows relevant hero and demo CTA
    Given The user opens the "solutionsHealthcare" page
    Then The hero heading 'Intelligent AI Agents for healthcare' should be visible
    And The 'Schedule a demo' button should be visible
