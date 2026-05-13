const { Given, When, Then, Before, After } = require("@cucumber/cucumber");
const { chromium } = require("playwright");
const { expect } = require("@playwright/test");

let browser, context, page;

Given("navigates to homepage", async () => {
  await context.clearCookies();
  await page.goto("https://demoqa.com");
});

Given("selects the {string} tab", async (tabName) => {
  await page.getByRole('link', { name: tabName, exact: true }).click();
});

Given("chooses the {string} menu item", async (linkName) => {
  await page.getByRole('link', { name: linkName, exact: true }).click();
  await page.getByRole('heading', { name: linkName }).waitFor({ timeout: 10 * 1000 });
});


// ---------------------------------------------------------------------------------------------------------------------
// Web Tables ----------------------------------------------------------------------------------------------------------
// ---------------------------------------------------------------------------------------------------------------------


When("adds enough elements to create second page in the pagination", { timeout: 60 * 1000 }, async () => {
  const addRecord = async () => {
    await page.getByRole('button', { name: 'Add' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).fill('Steve');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Unemployed');
    await page.getByRole('textbox', { name: 'name@example.com' }).fill('steve.unemployed@cucumber.com');
    await page.getByRole('textbox', { name: 'Age' }).fill('42');
    await page.getByRole('textbox', { name: 'Salary' }).fill('1');
    await page.getByRole('textbox', { name: 'Department' }).fill('idk');
    await page.getByRole('button', { name: 'Submit' }).click();
  }

  while (await page.getByText('Page 1 of 1').isVisible()) {
    await addRecord();
  }

  await page.getByText('Page 1 of 2').waitFor({ timeout: 10 * 1000 });
});

When("navigates to the second page by clicking {string}", async (buttonName) => {
  await page.getByRole('button', { name: buttonName }).click();
  await page.getByText('Page 2 of 2').waitFor({ timeout: 10 * 1000 });
});

When("deletes an element on the second page", { timeout: 15000 }, async () => {
  await page.getByTitle('Delete').first().evaluate(el => el.click());
});

Then("the user is in page {int} of {int}", { timeout: 10000 }, async (currentPageNumber, pageCount) => {
  await expect(page.getByText(`Page ${currentPageNumber} of ${pageCount}`)).toBeVisible();
});


// ---------------------------------------------------------------------------------------------------------------------
// Dynamic properties --------------------------------------------------------------------------------------------------
// ---------------------------------------------------------------------------------------------------------------------


Then('{string} button is {word}', async function (buttonName, state) {
  const button = page.getByRole('button', { name: buttonName });
  
  switch(state) {
    case 'enabled':
      await expect(button).toBeEnabled();
      break;
    case 'disabled':
      await expect(button).toBeDisabled();
      break;
    case 'visible':
      await expect(button).toBeVisible();
      break;
    case 'invisible':
      await expect(button).not.toBeVisible();
      break;
    default:
      expect.fail(`Unxpected button state: ${state}`);
  }
});

Then("{string} button text RGB is \\({int}, {int}, {int}\\)", async (buttonName, r, g, b) => {
  const button = page.getByRole('button', { name: buttonName });
  await expect(button).toHaveCSS('color', `rgb(${r}, ${g}, ${b})`);
});

When('user waits for {int} second\\(s\\)', { timeout: 24 * 60 * 60 * 1000 }, async function (seconds) {
  // Small extra time to wait to make tests less flaky
  const epsilon = 1000;

  await page.waitForTimeout(seconds * 1000 + epsilon);
});


// ---------------------------------------------------------------------------------------------------------------------
// Progress Bar --------------------------------------------------------------------------------------------------------
// ---------------------------------------------------------------------------------------------------------------------


When("progress bar starts", async () => {
  await page.getByRole('heading', { name: 'Progress Bar' }).waitFor({ timeout: 10 * 1000 });
});

Then("progress bar is at {int}%", async (percentage) => {
  const actualValue = await page.getByRole('progressbar').getAttribute('aria-valuenow');
  expect(parseInt(actualValue)).toBe(percentage);
});

When("progress bar finishes", { timeout: 60 * 1000 }, async () => {
  await page.getByRole('button', { name: 'Start' }).click();
  await page.getByRole('button', { name: 'Reset' }).waitFor({ timeout: 60 * 1000 });
});


// ---------------------------------------------------------------------------------------------------------------------
// Hooks ---------------------------------------------------------------------------------------------------------------
// ---------------------------------------------------------------------------------------------------------------------


Before(async () => {
  browser = await chromium.launch({ headless: false });
  context = await browser.newContext();
  page = await context.newPage();
});

After(async () => {
  await browser.close();
});
