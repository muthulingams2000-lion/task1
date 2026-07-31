import { TestInfo, Page } from '@playwright/test';

/**
 * Wrapper around Playwright's built-in reporting/attachment APIs.
 *
 * Failure screenshots/video/trace are already handled automatically by
 * `screenshot: 'only-on-failure'`, `video: 'retain-on-failure'`, and
 * `trace: 'on-first-retry'` in playwright.config.ts — Playwright attaches
 * those to the HTML report with zero extra code, and nothing is ever
 * saved to a separate screenshots folder. This class is for *additional*
 * custom reporting: manual screenshots at key steps, structured JSON
 * (e.g. API request/response bodies), and free-text log notes.
 */
export class Reporter {
  /** Attaches a screenshot of the current page state to the HTML report, tagged with a label. */
  static async attachScreenshot(page: Page, testInfo: TestInfo, label: string): Promise<void> {
    const screenshot = await page.screenshot();
    await testInfo.attach(label, { body: screenshot, contentType: 'image/png' });
  }

  /** Attaches an already-captured screenshot buffer to the HTML report. */
  static async attachBuffer(testInfo: TestInfo, label: string, buffer: Buffer): Promise<void> {
    await testInfo.attach(label, { body: buffer, contentType: 'image/png' });
  }

  /** Attaches arbitrary JSON (e.g. API response body) to the HTML report for easier debugging. */
  static async attachJson(testInfo: TestInfo, label: string, data: unknown): Promise<void> {
    await testInfo.attach(label, {
      body: JSON.stringify(data, null, 2),
      contentType: 'application/json',
    });
  }

  /** Attaches a plain-text log note/step description to the HTML report. */
  static async logStep(testInfo: TestInfo, message: string): Promise<void> {
    await testInfo.attach('log', {
      body: `[${new Date().toISOString()}] ${message}`,
      contentType: 'text/plain',
    });
  }
}
