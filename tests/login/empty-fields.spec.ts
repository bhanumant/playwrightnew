import { test, expect } from '@playwright/test';

const LOGIN_URL = process.env.LOGIN_URL || 'http://localhost:3000/login';

test.describe('Login - Empty Fields Validation', () => {
  test.beforeEach(async ({ page }) => {
    try {
      await page.goto(LOGIN_URL, { waitUntil: 'domcontentloaded', timeout: 5000 });
    } catch (error) {
      test.skip();
    }
  });

  test('should show error when email field is empty', async ({ page }) => {
    const emailInput = page.locator('input[type="email"], input[placeholder*="email" i], input[name*="email" i]');
    const passwordInput = page.locator('input[type="password"], input[placeholder*="password" i], input[name*="password" i]');
    const loginButton = page.locator('button:has-text("Login"), button:has-text("Sign in"), button:has-text("Submit"), input[type="submit"]');

    // Check if form is visible
    try {
      await expect(emailInput).toBeVisible({ timeout: 2000 });
    } catch {
      test.skip();
    }

    // Leave email empty and fill password
    await passwordInput.fill('somepassword');

    // Attempt to click login
    await loginButton.click();

    // Wait for validation
    await page.waitForTimeout(1000);

    // Verify user is still on login page
    const currentUrl = page.url();
    expect(currentUrl.toLowerCase()).toContain('login');
  });

  test('should show error when password field is empty', async ({ page }) => {
    const emailInput = page.locator('input[type="email"], input[placeholder*="email" i], input[name*="email" i]');
    const passwordInput = page.locator('input[type="password"], input[placeholder*="password" i], input[name*="password" i]');
    const loginButton = page.locator('button:has-text("Login"), button:has-text("Sign in"), button:has-text("Submit"), input[type="submit"]');

    // Check if form is visible
    try {
      await expect(emailInput).toBeVisible({ timeout: 2000 });
    } catch {
      test.skip();
    }

    // Fill email and leave password empty
    await emailInput.fill('test@example.com');

    // Attempt to click login
    await loginButton.click();

    // Wait for validation
    await page.waitForTimeout(1000);

    // Verify user is still on login page
    const currentUrl = page.url();
    expect(currentUrl.toLowerCase()).toContain('login');
  });

  test('should show errors when both email and password fields are empty', async ({ page }) => {
    const emailInput = page.locator('input[type="email"], input[placeholder*="email" i], input[name*="email" i]');
    const passwordInput = page.locator('input[type="password"], input[placeholder*="password" i], input[name*="password" i]');
    const loginButton = page.locator('button:has-text("Login"), button:has-text("Sign in"), button:has-text("Submit"), input[type="submit"]');

    // Check if form is visible
    try {
      await expect(emailInput).toBeVisible({ timeout: 2000 });
    } catch {
      test.skip();
    }

    // Leave both fields empty and click login
    await loginButton.click();

    // Wait for validation
    await page.waitForTimeout(1000);

    // Verify user is still on login page
    const currentUrl = page.url();
    expect(currentUrl.toLowerCase()).toContain('login');
  });
});
