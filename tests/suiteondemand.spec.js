import { test, expect } from '@playwright/test';
import { paternoPage } from '../pages/objectPage';

test.beforeEach(async ({ page }) => {

  const mackoy = new paternoPage(page);
  await mackoy.gotoLoginPage();
  await mackoy.login('will', 'will');

  // await page.goto('https://demo.suiteondemand.com/index.php?module=Users&action=Login');
  // await page.getByRole('textbox', { name: 'Username' }).click();
  // await page.getByRole('textbox', { name: 'Username' }).fill('will');
  // await page.getByRole('textbox', { name: 'Password' }).click();
  // await page.getByRole('textbox', { name: 'Password' }).fill('will');
  // await page.getByRole('button', { name: 'Log In' }).click();
});

test('contacts', async ({ page }) => {

  const mackoy = new paternoPage(page);
  await mackoy.createContact('Mark Lowell', 'Paterno', '09816198195');
  // await page.getByRole('link', { name: 'Marketing' }).click();
  // await page.getByRole('link', { name: 'Contacts' }).click();
  // await page.getByRole('link', { name: ' Create Contact' }).click();
  // await page.locator('#salutation').selectOption('Mr.');
  // await page.locator('#first_name').click();
  // await page.locator('#first_name').fill('Mark Lowell');
  // await page.locator('#last_name').click();
  // await page.locator('#last_name').fill('Paterno');
  // await page.locator('#phone_mobile').click();
  // await page.locator('#phone_mobile').fill('09816198195');
  // await page.getByRole('button', { name: 'Save' }).nth(1).click();
});

test('logout', async ({ page }) => {
  const mackoy = new paternoPage(page);
  await mackoy.logout();
  // const userButton = page.getByRole('button', { name: /will/i }); // more flexible match
  // await expect(userButton).toBeVisible(); // wait until it's visible
  // await userButton.click();
  // await page.getByRole('menuitem', { name: 'Logout' }).click();
});

