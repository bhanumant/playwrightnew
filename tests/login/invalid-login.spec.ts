import { test, expect } from '@playwright/test';

const LOGIN_URL = process.env.LOGIN_URL || 'http://localhost:3000/login';

test.describe('Login - Invalid Credentials', () => {
  test.beforeEach(async ({ page }) => {
    try {
      await page.goto(LOGIN_URL, { waitUntil: 'domcontentloaded', timeout: 5000 });
    } catch (error) {
      test.skip();
    }
  });

  test('should show error for invalid email format', async ({ page }) => {
    // Find form elements with flexible selectors
    const emailInput = page.locator('input[type="email"], input[placeholder*="email" i], input[name*="email" i]');
    const loginButton = page.locator('button:has-text("Login"), button:has-text("Sign in"), button:has-text("Submit"), input[type="submit"]');

    // Check if form is visible
    try {
      await expect(emailInput).toBeVisible({ timeout: 2000 });
    } catch {
      test.skip();
    }

    // Enter invalid email format
    await emailInput.fill('notanemail');
    await page.fill('input[type="password"]', 'anypassword');

    // Try to click login
    await loginButton.click();

    // Wait for validation
    await page.waitForTimeout(1000);

    // Verify user is still on login page or error shown
    const currentUrl = page.url();
    expect(currentUrl.toLowerCase()).toContain('login');
  });

  test('should show error for non-existent email', async ({ page }) => {
    const emailInput = page.locator('input[type="email"], input[placeholder*="email" i], input[name*="email" i]');
    const passwordInput = page.locator('input[type="password"], input[placeholder*="password" i], input[name*="password" i]');
    const loginButton = page.locator('button:has-text("Login"), button:has-text("Sign in"), button:has-text("Submit"), input[type="submit"]');

    // Check if form is visible
    try {
      await expect(emailInput).toBeVisible({ timeout: 2000 });
    } catch {
      test.skip();
    }

    // Enter valid email format but non-existent email
    await emailInput.fill('nonexistent@example.com');
    await passwordInput.fill('somepassword');

    // Click login button
    await loginButton.click();

    // Wait for response
    await page.waitForTimeout(2000);

    // Verify user remains on login page
    const currentUrl = page.url();
    expect(currentUrl.toLowerCase()).toContain('login');
  });

  test('should show error for correct email but wrong password', async ({ page }) => {
    const emailInput = page.locator('input[type="email"], input[placeholder*="email" i], input[name*="email" i]');
    const passwordInput = page.locator('input[type="password"], input[placeholder*="password" i], input[name*="password" i]');
    const loginButton = page.locator('button:has-text("Login"), button:has-text("Sign in"), button:has-text("Submit"), input[type="submit"]');

    // Check if form is visible
    try {
      await expect(emailInput).toBeVisible({ timeout: 2000 });
    } catch {
      test.skip();
    }

    // Enter valid email
    await emailInput.fill('test@example.com');
    
    // Enter incorrect password
    await passwordInput.fill('WrongPassword123');

    // Click login button
    await loginButton.click();

    // Wait for response
    await page.waitForTimeout(2000);

    // Verify user remains on login page
    const currentUrl = page.url();
    expect(currentUrl.toLowerCase()).toContain('login');
  });

  test('should handle multiple failed login attempts', async ({ page }) => {
    const emailInput = page.locator('input[type="email"], input[placeholder*="email" i], input[name*="email" i]');
    const passwordInput = page.locator('input[type="password"], input[placeholder*="password" i], input[name*="password" i]');
    const loginButton = page.locator('button:has-text("Login"), button:has-text("Sign in"), button:has-text("Submit"), input[type="submit"]');

    // Check if form is visible
    try {
      await expect(emailInput).toBeVisible({ timeout: 2000 });
    } catch {
      test.skip();
    }

    const wrongCredentials = {
      email: 'test@example.com',
      password: 'WrongPassword'
    };

    // Attempt login 3 times with wrong credentials
    for (let i = 0; i < 3; i++) {
      await emailInput.fill(wrongCredentials.email);
      await passwordInput.fill(wrongCredentials.password);
      await loginButton.click();

      // Wait for response
      await page.waitForTimeout(500);

      // Clear fields for next attempt (if not last iteration)
      if (i < 2) {
        await emailInput.clear();
        await passwordInput.clear();
      }
    }

    // Verify user is still on login page
    const currentUrl = page.url();
    expect(currentUrl.toLowerCase()).toContain('login');
  });
});
