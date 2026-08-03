import { test } from "@playwright/test";
import { HomePage } from "../../pages/HomePage";
import { CategoryPage } from "../../pages/CategoryPage";
import data from "../../testData/testData.json";
import { ENV } from "../../config/env";

test("Verify Category Navigation", async ({ page }) => {
  const homePage = new HomePage(page);

  const categoryPage = new CategoryPage(page);

  await homePage.navigate(ENV.baseUrl);

  await homePage.clickCategory(data.category);

  await categoryPage.verifyCategoryPage();
  await page.screenshot({
      path: `screenshots/mobile-categorypage-${Date.now()}.png`,
      fullPage: true
    });
});
