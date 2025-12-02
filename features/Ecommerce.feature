Feature: Ecommerce Validations

    @regression
    Scenario: Placing the order
    Given Login to Ecommerce website with "user@playwright.com" and "John@1234"
    When Add "ZARA COAT 3" to cart
    Then Verify "ZARA COAT 3" is displayed in the cart
    When Enter valid details and place the order
    Then Verify the order is diplayed in order history