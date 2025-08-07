import { test, expect } from '@playwright/test';

test.describe('Activity Ranking – City-Based Weather Forecast', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
  });

  test('should show suggestions when typing valid city', async ({ page }) => {
    await page.fill('input[placeholder="Search city"]', 'Lon');
    await page.waitForSelector('.autocomplete-suggestion');
    const suggestionText = await page.textContent('.autocomplete-suggestion');
    expect(suggestionText).toContain('London');
  });

  test('should display ranked activities when city selected', async ({ page }) => {
    await page.fill('input', 'London');
    await page.click('.autocomplete-suggestion:has-text("London")');
    await page.waitForSelector('.activity-result');
    const activityResults = await page.locator('.activity-result').count();
    expect(activityResults).toBe(7);
  });

  test('should handle invalid city', async ({ page }) => {
    await page.fill('input', 'Atlantis');
    await page.press('input', 'Enter');
    await expect(page.locator('.error-message')).toContainText('City not found');
  });
});
