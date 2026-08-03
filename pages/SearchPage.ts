import { Page, expect } from "@playwright/test";

export class SearchPage {
  constructor(private page: Page) {}

  async verifySearchResults(product: string) {
    await expect(this.page).toHaveURL(/s\?.*k=/);

    await expect(this.page.locator("span.a-color-state")).toContainText(
      product,
    );

    await expect(
      this.page

        .locator('[data-component-type="s-search-result"]')

        .first(),
    ).toBeVisible();
  }
}
