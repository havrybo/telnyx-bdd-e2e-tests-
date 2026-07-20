Feature: Footer

Background: open home page
    Given The user opens the "home" page

@TC-G-09
  Scenario: Footer contains grouped resource links
    Then The footer should contain the 'Careers' link
    And The footer should contain the 'Privacy Policy' link
    And The footer should contain the 'Trust Center' link
