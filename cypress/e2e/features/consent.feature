Feature: Cookie consent banner

@TC-G-16
  Scenario: Rejecting non-essential cookies dismisses the banner
    Given The user opens the "home" page
    When The user rejects non-essential cookies
    Then The consent banner should not be visible
