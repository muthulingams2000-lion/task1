import { test } from "@playwright/test";
import { HomePage } from "../../pages/HomePage";
import { ENV } from "../../config/env";

test("Verify Homepage UI", async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.navigate(ENV.baseUrl);

  await homePage.verifyHomePage();

  await page.screenshot({
      path: `screenshots/amazon-homepage-${Date.now()}.png`,
      fullPage: true
    });
});
