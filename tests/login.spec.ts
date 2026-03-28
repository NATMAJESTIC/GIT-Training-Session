import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { users } from '../fixtures/testData';

test.describe('Login flow', () => {
  test('should login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.login(users.validUser.email, users.validUser.password);

    await expect(page).toHaveURL(/dashboard/);
  });
  test('should not login with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
 
    await loginPage.open();
    await loginPage.login(users.invalidUser.email, users.invalidUser.password);
 
    await expect(page).toHaveURL(/auth\/login/);
  });
});
