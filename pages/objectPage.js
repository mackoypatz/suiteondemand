// objectPage.js
import { expect } from '@playwright/test';

export class paternoPage {
  constructor(page) {
    this.page = page;

    // Login
    this.username_textbox = page.getByRole('textbox', { name: 'Username' });
    this.password_textbox = page.getByRole('textbox', { name: 'Password' });
    this.login_button = page.getByRole('button', { name: 'Log In' });

    // Contacts
    this.link_marketing = page.getByRole('link', { name: 'Marketing' });
    this.link_contacts = page.getByRole('link', { name: 'Contacts' });
    this.link_create_contact = page.getByRole('link', { name: ' Create Contact' });
    this.select_salutation = page.locator('#salutation');
    this.input_first_name = page.locator('#first_name');
    this.input_last_name = page.locator('#last_name');
    this.input_mobile = page.locator('#phone_mobile');
    this.save_button = page.getByRole('button', { name: 'Save' }).nth(1);

    // Logout
    this.user_menu_button = page.getByRole('button', { name: /will/i });
    this.logout_button = page.getByRole('menuitem', { name: 'Logout' });
  }

                async gotoLoginPage() {
                    await this.page.goto('https://demo.suiteondemand.com/index.php?module=Users&action=Login');
                }

                async login(username, password) {
                    await this.username_textbox.fill(username);
                    await this.password_textbox.fill(password);
                    await this.login_button.click();
                }

                async createContact(firstName, lastName, mobile) {
                    await this.link_marketing.click();
                    await this.link_contacts.click();
                    await this.link_create_contact.click();
                    await this.select_salutation.selectOption('Mr.');
                    await this.input_first_name.fill(firstName);
                    await this.input_last_name.fill(lastName);
                    await this.input_mobile.fill(mobile);
                    await this.save_button.click();
                }

                async logout() {
                    await expect(this.user_menu_button).toBeVisible();
                    await this.user_menu_button.click();
                    await this.logout_button.click();
                }
                }
