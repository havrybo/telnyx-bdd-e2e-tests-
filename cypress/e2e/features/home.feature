Feature: Home page

Background: open home
    Given The user opens the "home" page

@TC-G-01
  Scenario: Home page loads with correct hero and title
    Then The browser tab title should mention 'Telnyx'
    And The main hero heading should read 'Infrastructure for real-time agents'


@TC-G-02
  Scenario: Talk to an expert CTA navigates to contact
    When The user clicks the 'Talk to an expert' button in the hero
    Then The browser should navigate to the contact-us page
    And The contact page heading 'Talk to an expert' should be visible

