Feature: Our Network page

Background: open our network page
    Given The user opens the "ourNetwork" page

@TC-G-15
  Scenario: Our Network page loads and describes global coverage
    Then The network heading 'Our private, global network' should be visible
    And Global coverage content should be visible
