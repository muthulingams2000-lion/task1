import { Page, expect } from "@playwright/test";

export class SearchPage {
  constructor(private page: Page) {}
  private text= "span.a-color-state";
  private searchResults = '[data-component-type="s-search-result"]';
  async verifySearchResults(product: string) {
    await expect(this.page).toHaveURL(/s\?.*k=/);

    await expect(this.page.locator(this.text)).toContainText(
      product,
    );

    await expect(
      this.page.locator(this.searchResults).first(), 
    ).toBeVisible();
  }
}
