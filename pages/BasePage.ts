import { Page, Locator, expect, TestInfo } from '@playwright/test';
import { ENV } from '../config/env';

/**
 * BasePage centralizes every low-level Playwright interaction that page
 * objects need. Concrete page objects extend this class and call these
 * methods with locators imported from the `locators/` folder — they never
 * touch `page.*` directly. Benefits:
 *  - one place to control timeouts (pulled from ENV, not hardcoded)
 *  - one place to add logging/retries later
 *  - page objects read as business language, not raw Playwright calls
 */
export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // ---------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------

  async goto(path = ''): Promise<void> {
    const url = path.startsWith('http') ? path : `${ENV.BASE_URL}${path}`;
    await this.page.goto(url, { timeout: ENV.NAVIGATION_TIMEOUT });
  }

  /** Waits for the page to reach a given load state. Defaults to 'load'. */
  async waitForPageLoad(state: 'load' | 'domcontentloaded' | 'networkidle' = 'load'): Promise<void> {
    await this.page.waitForLoadState(state, { timeout: ENV.NAVIGATION_TIMEOUT });
  }

  // ---------------------------------------------------------------------
  // Core interactions
  // ---------------------------------------------------------------------

  async click(selector: string | Locator): Promise<void> {
    await this.resolve(selector).click({ timeout: ENV.ACTION_TIMEOUT });
  }

  async fill(selector: string | Locator, value: string): Promise<void> {
    await this.resolve(selector).fill(value, { timeout: ENV.ACTION_TIMEOUT });
  }

  async hover(selector: string | Locator): Promise<void> {
    await this.resolve(selector).hover({ timeout: ENV.ACTION_TIMEOUT });
  }

  async scrollIntoView(selector: string | Locator): Promise<void> {
    await this.resolve(selector).scrollIntoViewIfNeeded({ timeout: ENV.ACTION_TIMEOUT });
  }

  async selectDropdown(selector: string | Locator, value: string): Promise<void> {
    await this.resolve(selector).selectOption(value, { timeout: ENV.ACTION_TIMEOUT });
  }

  async uploadFile(selector: string | Locator, filePath: string | string[]): Promise<void> {
    await this.resolve(selector).setInputFiles(filePath, { timeout: ENV.ACTION_TIMEOUT });
  }

  async pressKey(selector: string | Locator, key: string): Promise<void> {
    await this.resolve(selector).press(key, { timeout: ENV.ACTION_TIMEOUT });
  }

  // ---------------------------------------------------------------------
  // Reads / waits
  // ---------------------------------------------------------------------

  async getText(selector: string | Locator): Promise<string> {
    return (await this.resolve(selector).textContent())?.trim() ?? '';
  }

  async isVisible(selector: string | Locator): Promise<boolean> {
    return this.resolve(selector).isVisible();
  }

  async getCount(selector: string | Locator): Promise<number> {
    return this.resolve(selector).count();
  }

  async waitForElement(selector: string | Locator): Promise<void> {
    await this.resolve(selector).waitFor({ state: 'visible', timeout: ENV.ACTION_TIMEOUT });
  }

  // ---------------------------------------------------------------------
  // Screenshots
  // ---------------------------------------------------------------------

  /**
   * Captures a screenshot as an in-memory buffer (no file is written to
   * disk). Automatic failure screenshots are already handled by
   * `screenshot: 'only-on-failure'` in playwright.config.ts; this method
   * is for optional, ad-hoc captures at key steps. Pass the returned
   * buffer to `utils/reporter.ts` to attach it to the HTML report, e.g.:
   *   const buf = await homePage.takeScreenshot();
   *   await Reporter.attachBuffer(testInfo, 'after-search', buf);
   */
  async takeScreenshot(): Promise<Buffer> {
    return this.page.screenshot();
  }

  /** Convenience overload that captures and immediately attaches to the HTML report. */
  async takeScreenshotAndAttach(testInfo: TestInfo, label: string): Promise<void> {
    const buffer = await this.takeScreenshot();
    await testInfo.attach(label, { body: buffer, contentType: 'image/png' });
  }

  // ---------------------------------------------------------------------
  // Assertions (used sparingly in page objects; most assertions belong in specs)
  // ---------------------------------------------------------------------

  async assertVisible(selector: string | Locator): Promise<void> {
    await expect(this.resolve(selector)).toBeVisible({ timeout: ENV.ACTION_TIMEOUT });
  }

  async assertContainsText(selector: string | Locator, expected: string): Promise<void> {
    await expect(this.resolve(selector)).toContainText(expected, { timeout: ENV.ACTION_TIMEOUT });
  }

  async assertURLContains(expected: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(expected, 'i'), { timeout: ENV.ACTION_TIMEOUT });
  }

  async assertTitleContains(expected: string): Promise<void> {
    await expect(this.page).toHaveTitle(new RegExp(expected, 'i'), { timeout: ENV.ACTION_TIMEOUT });
  }

  /** Allows every method above to accept either a raw selector string or a pre-built Locator. */
  private resolve(selector: string | Locator): Locator {
    return typeof selector === 'string' ? this.page.locator(selector) : selector;
  }
}
