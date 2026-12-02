Feature: End To End testing on placing the order

        @regression
        Scenario: place order
                Given Valid user credentials "pavankumartr.91@gmail.com" and "Tunga@6456"
                When when user clicks on add to cart based on the required "ZARA COAT 3" product product should be added to cart
                Then verify the item is the "ZARA COAT 3" in cart page
                When user enters the valid user address
                Then verify the order is successfull "ZARA COAT 3"
                Then verify the order in my orders "pavankumartr.91@gmail.com"



        @Test
        Scenario: place order
                Given Valid user credentials "pavankumartr.91@gmail.com" and "Tunga@6456"
                When when user clicks on add to cart based on the required "ZARA COAT 3" product product should be added to cart
                Then verify the item is the "ZARA COAT 3" in cart page
                When user enters the valid user address
                Then verify the order is successfull "ZARA COAT 3"
                Then verify the order in my orders "pavankumartr.91@gmail.com"

        @Parameterized
        Scenario Outline: Test Ecommerce Application with parameterized data
                Given Valid user credentials "<userName>" and "<password>"
                When when user clicks on add to cart based on the required "<reqProduct>" product product should be added to cart
                Then verify the item is the "<reqProduct>" in cart page
                When User enters valid user details "<creditCardNumber>" "<date>" "<month>" "<cvv>" "<coupon>" "<nameOnCard>" "<country>" "<countryCode>"
                Then verify the order is successfull "<reqProduct>"
                Then verify the order in my orders "<userName>"

                Examples:
                        | userName                  | password   | reqProduct  | date | month | creditCardNumber | coupon             | cvv | nameOnCard | country | countryCode |
                        | pavankumartr.91@gmail.com | Tunga@6456 | ZARA COAT 3 | 01   | 08    | 4543993192921234 | rahulshettyacademy | 366 | RebelHood  | India   | Ind         |