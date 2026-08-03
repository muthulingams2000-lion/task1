import { Page, expect } from "@playwright/test";

export class HomePage {
  constructor(private page: Page) {}

  private logo = "#nav-logo";
  private searchBox = "#twotabsearchtextbox";
  private searchButton = "#nav-search-submit-button";
  private cart = "#nav-cart";

  async navigate(url: string) {
    await this.page.goto(url);
  }

  async verifyHomePage() {
    await expect(this.page).toHaveURL(/amazon\.in/);
    await expect(this.page.locator(this.logo)).toBeVisible();
    await expect(this.page.locator(this.searchBox)).toBeVisible();
    await expect(this.page.locator(this.searchButton)).toBeVisible();
    await expect(this.page.locator(this.cart)).toBeVisible();
  }

  async search(product: string) {
    await this.page
      .locator(this.searchBox)
      .fill(product);
    await this.page
      .locator(this.searchButton)
      .click();
  }

  async clickCategory(category: string) {
    await this.page
      .getByRole("link", { name: category })
      .click();
  }
}
