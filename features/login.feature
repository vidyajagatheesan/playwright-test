Feature: Login application

@successful
Scenario: Testing successful login with valid credentials
  Given the user is on the login page
  When the user is on the login page
  And clicks on the login button
  Then the user should be redirected to the dashboard page

  @UnSuccessful
  Scenario Outline: Testing unsuccessful login
   Given the user is on the login pages
   When the user enters "<email>" and "<password>"
   And clicks on the login-buttons
   Then an error message should be displayed

   Examples:
    | email                  | password   |
    | invalidUser1@gmail.com | wrongpass1 |
    | invalidUser2@gmail.com | wrongpass2 |
    | invalidUser3@gmail.com | wrongpass3 |


