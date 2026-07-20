Feature: Pricing page

Background: open pricing
    Given The user opens the "pricing" page

@TC-G-07
  Scenario: Jump to category opens the Messaging pricing page
    When The user clicks the 'Messaging API' entry under 'Jump to category'
    Then The browser should navigate to 'pricing/messaging' page
    And The Messaging pricing table should be visible

