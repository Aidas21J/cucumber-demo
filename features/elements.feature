# language: lt
Savybė: DemoQA elements
    
    Kontekstas:
        Duota navigates to homepage
        Ir selects the "Elements" tab

    # Task 2.2: Automate additional Test
    #     Target Application: https://demoqa.com/
    #     Select the "Elements" tab.
    #     Choose the "Web Tables" menu item.
    #     Add enough elements to create a second page in the pagination.
    #     Navigate to the second page by clicking "Next."
    #     Delete an element on the second page.
    #     Ensure that pagination automatically returns to the first page and that the number of pages is reduced to one.
    Scenarijus: Web Tables pagination
        Duota chooses the "Web Tables" menu item

        Kai adds enough elements to create second page in the pagination
        Ir navigates to the second page by clicking "Next"
        Ir deletes an element on the second page
        Tada the user is in page 1 of 1
    
