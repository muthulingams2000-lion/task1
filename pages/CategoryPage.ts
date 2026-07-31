import { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { CategoryLocators } from '../locators/category.locator';

/**
 * Business operations for category navigation
 * (hamburger / side menu -> category -> sub-category).
 */
export class CategoryPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async openMenu(): Promise<void> {
    await this.click(CategoryLocators.hamburgerMenuButton);
    await this.waitForElement(CategoryLocators.sideNavPanel);
  }

  async clickCategory(categoryName: string): Promise<void> {
    await this.click(CategoryLocators.sideNavCategoryLink(categoryName));
  }

  async clickSubCategory(subCategoryName: string): Promise<void> {
    await this.click(CategoryLocators.subCategoryLink(subCategoryName));
  }

  async isBreadcrumbVisible(): Promise<boolean> {
    return this.isVisible(CategoryLocators.breadcrumb);
  }

  /** Business-level assertion: URL reflects the selected category. */
  async verifyCategoryPage(categoryName: string): Promise<void> {
    await this.assertURLContains(encodeURIComponent(categoryName).replace(/%20/g, '.*'));
  }

  async navigateToCategory(categoryName: string): Promise<void> {
    await this.openMenu();
    await this.clickCategory(categoryName);
  }
}
