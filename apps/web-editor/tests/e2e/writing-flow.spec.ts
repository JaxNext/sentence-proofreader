import { test, expect } from '@playwright/test';

test.describe('Complete Writing Flow', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should open editor and type text', async ({ page }) => {
    const textarea = page.getByRole('textbox');
    await expect(textarea).toBeVisible();
    
    await textarea.fill('This is a test sentence');
    await expect(textarea).toHaveValue('This is a test sentence');
  });

  test('should display feedback after typing pause', async ({ page }) => {
    const textarea = page.getByRole('textbox');
    await textarea.fill('I goes to the store');
    
    await page.waitForTimeout(1000);
    
    const sidebar = page.getByTestId('sidebar');
    await expect(sidebar).toBeVisible();
  });

  test('should show explanation when clicking feedback', async ({ page }) => {
    const textarea = page.getByRole('textbox');
    await textarea.fill('I goes to the store');
    
    await page.waitForTimeout(1500);
    
    const feedbackItem = page.getByText(/I goes to the store/i).first();
    await feedbackItem.click();
    
    const explanation = page.getByText(/explanation/i);
    await expect(explanation).toBeVisible();
  });

  test('should copy text to clipboard', async ({ page }) => {
    const textarea = page.getByRole('textbox');
    await textarea.fill('Final text to copy');
    
    const copyButton = page.getByRole('button', { name: /copy/i });
    await copyButton.click();
    
    const clipboardText = await page.evaluate(() => navigator.clipboard.readText());
    expect(clipboardText).toBe('Final text to copy');
  });
});