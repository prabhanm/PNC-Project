import { test, expect } from '@playwright/test';

const data = JSON.parse(process.env.TEST_DATA || '{}');
const testID = JSON.parse(process.env.TEST_IDs || '{}');

test.describe('Example Tests', () => {
  test.beforeEach(async ({ page }) => {
    // You can set up any preconditions here if needed
    //console.log('Running before each test');
  });

  test.afterEach(async ({ page }) => {
    // You can clean up after each test here if needed
    //console.log('Running after each test');
  });

  testID['SME1']?.forEach((testCaseId: string) => {
    
  test('has title for '+testCaseId, async ({ page }) => {
    await page.goto('https://playwright.dev/');
    console.log('Test case ID is:', testCaseId);
    //console.log('Test data under file:', data['Final summary'][testCaseId]);

  // Expect a title "to contain" a substring.
  //await expect(page).toHaveTitle(/Playwright/);
});
});
});
