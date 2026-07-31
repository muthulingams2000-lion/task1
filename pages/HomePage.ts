import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { HomeLocators } from '../locators/home.locator';

/**
 * Business operations available on the Amazon home page.
 * No locator strings appear here — everything comes from HomeLocators.
 */
export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async searchProduct(productName: string): Promise<void> {
    await this.fill(HomeLocators.searchBox, productName);
    await this.click(HomeLocators.searchButton);
  }

  async openHamburgerMenu(): Promise<void> {
    await this.click(HomeLocators.navHamburgerMenu);
  }

  async isLogoVisible(): Promise<boolean> {
    return this.isVisible(HomeLocators.amazonLogo);
  }

  async isSearchBoxVisible(): Promise<boolean> {
    return this.isVisible(HomeLocators.searchBox);
  }

  async isCartIconVisible(): Promise<boolean> {
    return this.isVisible(HomeLocators.cartIcon);
  }

  async verifyHomePageLoaded(): Promise<void> {
    await this.assertVisible(HomeLocators.amazonLogo);
    await this.assertVisible(HomeLocators.searchBox);
  }
}
