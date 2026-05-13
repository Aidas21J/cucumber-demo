@elements
Feature: DemoQA elements

    
    Background:
        Given navigates to homepage
        And selects the "Elements" tab


    # Task 2.2: Automate additional Test
    #     Target Application: https://demoqa.com/
    #     Select the "Elements" tab.
    #     Choose the "Web Tables" menu item.
    #     Add enough elements to create a second page in the pagination.
    #     Navigate to the second page by clicking "Next."
    #     Delete an element on the second page.
    #     Ensure that pagination automatically returns to the first page and that the number of pages is reduced to one.
    @web-table
    Scenario: Web Tables pagination
        Given chooses the "Web Tables" menu item

        When adds enough elements to create second page in the pagination
        And navigates to the second page by clicking "Next"
        And deletes an element on the second page
        Then the user is in page 1 of 1


    # Task 3.2 Dynamic Properties
    #     Target Application: https://demoqa.com/
    #     Document a Test Case in your format for the Dynamic Properties.
    #     At least 2 verifications should be present in a Test Case.
    #     Automate the created test case.
    #     Do not use thread sleep functions or pause test execution, use intelligent conditional waits if needed
    @dynamic-properties
    Scenario Outline: Dynamic properties
        When chooses the "Dynamic Properties" menu item
        Then "Will enable <enableSeconds> seconds" button is disabled
        And "Color Change" button text RGB is <startColor>
        And "Visible After <enableSeconds> Seconds" button is invisible

        When user waits for <enableSeconds> second(s)
        Then "Will enable <enableSeconds> seconds" button is enabled
        And "Color Change" button text RGB is <endColor>
        And "Visible After <enableSeconds> Seconds" button is visible

        Examples:
            | enableSeconds | startColor      | endColor      |
            | 5             | (255, 255, 255) | (220, 53, 69) |





