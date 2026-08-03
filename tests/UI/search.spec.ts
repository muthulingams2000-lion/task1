import { test } from "@playwright/test";
import { HomePage } from "../../pages/HomePage";
import { SearchPage } from "../../pages/SearchPage";
import data from "../../testData/testData.json";
import { ENV } from "../../config/env";
test("Verify Product Search", async ({ page }) => {
  const homePage = new HomePage(page);

  const searchPage = new SearchPage(page);

  await homePage.navigate(ENV.baseUrl);

  await homePage.search(data.searchProduct);

  await searchPage.verifySearchResults(data.searchProduct);

  await page.screenshot({
      path: `screenshots/laptop-search-${Date.now()}.png`,
      fullPage: true
    });
});
