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
    Scenario: Web Tables pagination
        Given chooses the "Web Tables" menu item

        When adds enough elements to create second page in the pagination
        And navigates to the second page by clicking "Next"
        And deletes an element on the second page
        Then the user is in page 1 of 1
    
