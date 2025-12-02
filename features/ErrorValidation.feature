Feature: Ecommerce Validations

    @Validations
    Scenario: Placing the order
    Given Login to Ecommerce2 website with "rahulshettyacademy" and "arning"
    Then Verify Error message is displayed.

    Examples:
        | Username            | Password |
        | rahulshettyacademy  | arning   |
        | rahulshett          | arning1   |