import { Page, expect } from "@playwright/test";

export class CategoryPage {
  constructor(private page: Page) {}

  async verifyCategoryPage() {
    await expect(this.page).toHaveURL(/mobile|phone|electronics/i);

    await expect(this.page.locator("h1").first()).toBeVisible();
  }
}
