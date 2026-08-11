Feature: Booking a product

Scenario: User books a product successfully
    Given the user is on the product page
    When the user selects a product and clicks on "Book Now"
    Then the booking confirmation page should be displayed
    And the user should see a message"Booking successfully"

