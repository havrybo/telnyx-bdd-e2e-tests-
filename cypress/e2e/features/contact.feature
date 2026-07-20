Feature: Contact page

Background: open contact page
    Given The user opens the "contactUs" page

@TC-G-10
  Scenario: Contact page exposes sales email and phone numbers
    Then The sales email 'sales@telnyx.com' should be visible
    And At least one contact phone number should be listed

@TC-G-11
  Scenario: Contact form is protected by reCAPTCHA
    Then The reCAPTCHA notice should be visible
    And The 'Privacy Policy' link should be present
    And The 'Terms of Service' link should be present
