Feature: Responsive header

@TC-G-12
  Scenario: Mobile header exposes a hamburger drawer
    Given The viewport is set to mobile
    And The user opens the "home" page
    When The user taps the 'Open menu' button
    Then The mobile navigation drawer should open
