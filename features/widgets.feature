@widgets
Feature: DemoQA widgets

    
    Background:
        Given navigates to homepage
        And selects the "Widgets" tab


    # Task 3.1 Progress Bar Synchronization
    #     Target Application: https://demoqa.com/
    #     Document a Test Case in your format for the Progress Bar widget.
    #     At least 2 verifications should be present in a Test Case.
    #     Automate the created test case.
    #     **Do not use** thread sleep functions or pause test execution, use intelligent conditional waits if needed.
    @progress-bar
    Rule: Progress bar goes from 0% to 100%
        
        Background:
            Given chooses the "Progress Bar" menu item
    
        Scenario: Starts at 0%
            When progress bar starts
            Then progress bar is at 0%
    
        Scenario: Finishes at 100%
            When progress bar finishes
            Then progress bar is at 100%

