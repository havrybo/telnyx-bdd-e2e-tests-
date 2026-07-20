Feature: Top navigation menu

Background: open home page
    Given The user opens the "home" page

@TC-G-03
  Scenario: Products dropdown reveals product links
    When The user opens the 'Products' dropdown in the top navigation
    Then It should contain 'Voice AI' link
    And It should contain 'SMS API' link
    And It should contain 'View all products' link

@TC-G-04
  Scenario: View all products navigates to products page
    When The user opens the 'Products' dropdown in the top navigation
    And The user clicks 'View all products'
    Then The browser should navigate to 'products' page
    And A grid of products should be displayed

@TC-G-05
  Scenario: Pricing dropdown reveals View all pricing link
    When The user opens the 'Pricing' dropdown in the top navigation
    Then It should contain 'View all pricing' link

@TC-G-06
  Scenario: View all pricing navigates to the Pricing page
    When The user opens the 'Pricing' dropdown in the top navigation
    And The user clicks 'View all pricing'
    Then The browser should navigate to 'pricing' page
    And The 'PAY AS YOU GO' section should be visible
    And The 'VOLUME-BASED PRICING' section should be visible

@TC-G-14
  Scenario: Log in link points to the customer portal
    Then The 'Log in' header link should point to the customer portal
